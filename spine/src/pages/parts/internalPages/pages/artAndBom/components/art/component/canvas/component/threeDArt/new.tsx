import { useEffect, useRef, useState } from "react";
import {
  Engine,
  Scene,
  ArcRotateCamera,
  Vector3,
  DirectionalLight,
  HemisphericLight,
  SceneLoader,
  StandardMaterial,
  AnimationGroup,
  Mesh,
  Color4,
  Color3,
  Material,
  ActionManager,
  ExecuteCodeAction,
  TransformNode,
  AbstractMesh,
} from "@babylonjs/core";
import "@babylonjs/loaders";
import { Matrix } from "@babylonjs/core/Maths/math.vector";

// UI Components
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";
import { toggleHighlightPart } from "@/redux/slice/state/parts/partsSlice";

// Icons
import { Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

type CameraState = {
  alpha: number;
  beta: number;
  radius: number;
  target: Vector3;
};

const ThreeDArt = ({ glbUrl }: any) => {
  const { highlightParts } = useSelector((state: RootState) => state.parts);
  const dispatch = useDispatch();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // const modelCenterRef = useRef<Vector3>(Vector3.Zero());
  const [animationGroups, setAnimationGroups] = useState<AnimationGroup[]>([]);
  const [allAnimating, setAllAnimating] = useState(false);
  const [selectedView, setSelectedView] = useState("assembled");
  const [isLoading, setIsLoading] = useState(true);
  const [sceneLoaded, setSceneLoaded] = useState(false);
  const partsRef = useRef<Mesh[]>([]);
  const cameraRef = useRef<ArcRotateCamera | null>(null);
  const sceneRef = useRef<Scene | null>(null);
  const originalMaterialsRef = useRef<(Material | null)[]>([]);
  const originalPositionsRef = useRef<Vector3[]>([]);
  const originalScalingRef = useRef<Vector3[]>([]); // Store original scaling
  const glbRootRef = useRef<Mesh | TransformNode | null>(null);
  const cameraStateRef = useRef<CameraState | null>(null);

  const initialGlbState = useRef<{
    position: Vector3;
    rotation: Vector3;
    scaling: Vector3;
  } | null>(null);

  // Store default camera state for consistent reset
  const defaultCameraState = useRef({
    alpha: 0, // Side view
    beta: Math.PI / 3,
    radius: 8,
  });

  const [tooltipData, setTooltipData] = useState<{
    name: string;
    screenX: number;
    screenY: number;
  } | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new Engine(canvasRef.current, true, {
      preserveDrawingBuffer: true,
      stencil: true,
    });
    const scene = new Scene(engine);
    sceneRef.current = scene;

    scene.clearColor = new Color4(0.945, 0.969, 1.0, 1.0);

    // Disable default skybox/ground
    scene.createDefaultEnvironment({
      createSkybox: false,
      createGround: false,
    });

    // Enhanced camera setup for better touch/pinch support
    const camera = new ArcRotateCamera(
      "camera",
      defaultCameraState.current.alpha, // Use default state
      defaultCameraState.current.beta,
      defaultCameraState.current.radius,
      Vector3.Zero(),
      scene
    );

    // Enhanced settings for touch support
    camera.wheelPrecision = 50;
    camera.pinchPrecision = 100; // More sensitive pinch zoom
    camera.panningSensibility = 1000;
    camera.panningInertia = 0.8;
    camera.panningDistanceLimit = 100;
    camera.pinchToPanMaxDistance = 20;
    camera.minZ = 0.01; // Prevent clipping when zoomed in
    camera.lowerRadiusLimit = 0.5;
    camera.upperRadiusLimit = 100;
    camera.useAutoRotationBehavior = false;

    camera.attachControl(canvasRef.current, true);
    cameraRef.current = camera;

    // Light setup
    new HemisphericLight("light", new Vector3(1, 1, 0), scene);
    const ambientLight = new HemisphericLight(
      "ambientLight",
      new Vector3(0, 1, 0),
      scene
    );
    ambientLight.intensity = 0.8;

    const dirLight = new DirectionalLight(
      "dirLight",
      new Vector3(-1, -2, -1),
      scene
    );
    dirLight.position = new Vector3(20, 40, 20);
    dirLight.intensity = 0.6;

    // Brighter directional light
    const light = new DirectionalLight("light", new Vector3(-1, -2, -1), scene);
    light.position = new Vector3(20, 40, 20);
    light.intensity = 2;

    setIsLoading(true);
    setSceneLoaded(false);

    // hlRef.current = new HighlightLayer('hl', scene);

    // Load the GLB model - Modified to work with URL instead of public folder
    if (glbUrl) {
      SceneLoader.ImportMeshAsync("", glbUrl, "", scene)
        .then((result) => {
          const parts = result.meshes.filter(
            (mesh): mesh is Mesh =>
              mesh instanceof Mesh && mesh.name !== "__root__"
          );
          partsRef.current = parts;

          // Center and fit model to camera view
          if (result.meshes.length > 0) {
            // Store original states BEFORE you modify glbRoot
            // originalPositionsRef.current = parts.map((mesh) =>
            //  mesh.position.clone()
            // );
            // originalMaterialsRef.current = parts.map((mesh) => mesh.material);
            // originalScalingRef.current = parts.map((mesh) =>
            //  mesh.scaling.clone()
            // );
            // GLB always has a root (__root__), use that
            const glbRoot =
              result.meshes.find((m) => m.name === "__root__") ||
              result.meshes[0];
            // ✅ Store GLB root reference & original state
            // glbRootRef.current = glbRoot;
            // initialGlbState.current = {
            //  position: glbRoot.position.clone(),
            //  rotation: glbRoot.rotation.clone(),
            //  scaling: glbRoot.scaling.clone(),
            // };
            glbRoot.computeWorldMatrix(true);

            // 1) Compute bounding box of entire hierarchy
            const { min, max } = glbRoot.getHierarchyBoundingVectors();
            const size = max.subtract(min);
            const center = min.add(size.scale(0.5));
            const maxDimension = Math.max(size.x, size.y, size.z);

            // 2) Center the model
            glbRoot.position.subtractInPlace(center);

            // 3) Scale uniformly if needed
            const targetSize = 4;
            let scaleFactor = 1;
            if (maxDimension < 1 || maxDimension > 20) {
              scaleFactor = targetSize / maxDimension;
              console.log("📏 Scaling model by factor:", scaleFactor);
            }
            glbRoot.scaling.scaleInPlace(scaleFactor);

            // 4) Recompute bounding box after scaling
            glbRoot.computeWorldMatrix(true);

            // ✅ ⬇️ Store original part states *AFTER* final transforms
            originalPositionsRef.current = parts.map((mesh) =>
              mesh.position.clone()
            );
            originalScalingRef.current = parts.map((mesh) =>
              mesh.scaling.clone()
            );
            originalMaterialsRef.current = parts.map((mesh) => mesh.material);
            glbRootRef.current = glbRoot;

            initialGlbState.current = {
              position: glbRoot.position.clone(),
              rotation: glbRoot.rotation.clone(),
              scaling: glbRoot.scaling.clone(),
            };

            const { min: fMin, max: fMax } =
              glbRoot.getHierarchyBoundingVectors();
            const fSize = fMax.subtract(fMin);
            const fCenter = fMin.add(fSize.scale(0.5));
            const boundingRadius = fSize.length() * 0.5;

            // 5) Setup camera to fit model
            const cameraDistance = Math.max(boundingRadius * 3, 2);
            defaultCameraState.current = {
              alpha: -Math.PI / 2,
              beta: Math.PI / 2.2,
              radius: cameraDistance,
            };

            if (cameraRef.current) {
              const camera = cameraRef.current;
              camera.setTarget(fCenter);
              camera.radius = cameraDistance;
              camera.lowerRadiusLimit = Math.max(boundingRadius * 0.05, 0.01);
              camera.upperRadiusLimit = boundingRadius * 50;
              camera.minZ = 0.01;
              camera.pinchPrecision = 100;
              camera.wheelPrecision = 50;

              cameraStateRef.current = {
                alpha: camera.alpha,
                beta: camera.beta,
                radius: camera.radius,
                target: camera.target.clone(),
              };
            }

            // ✅ Animations
            if (result.animationGroups.length > 0) {
              result.animationGroups.forEach((group) => group.stop()); // don’t autoplay
              setAnimationGroups(result.animationGroups);
            }
          }

          // Store original states for proper reset functionality
          // originalPositionsRef.current = parts.map((mesh) =>
          //  mesh.position.clone()
          // );
          // originalMaterialsRef.current = parts.map((mesh) => mesh.material);
          // originalScalingRef.current = parts.map((mesh) =>
          //  mesh.scaling.clone()
          // ); // Store original scaling

          setupMeshClickHandlers(parts, scene);

          const groups = result.animationGroups;
          setAnimationGroups(groups);

          groups.forEach((group) => {
            // initialStates[group.name] = false;
            group.stop();
          });

          setIsLoading(false);
          setSceneLoaded(true);
          console.log("Scene loaded successfully - model centered and scaled");
        })
        .catch((error) => {
          console.error("Error loading 3D model:", error);
          setIsLoading(false);
          setSceneLoaded(false);
        });
    }

    engine.runRenderLoop(() => scene.render());
    window.addEventListener("resize", () => engine.resize());

    return () => {
      engine.dispose();
      setSceneLoaded(false);
    };
  }, [glbUrl]);

  const setupMeshClickHandlers = (meshes: Mesh[], scene: Scene) => {
    meshes.forEach((mesh, index) => {
      mesh.isPickable = true;

      if (!mesh.actionManager) {
        mesh.actionManager = new ActionManager(scene);
      }

      // Use OnPickUpTrigger for better touch support
      mesh.actionManager.registerAction(
        new ExecuteCodeAction(ActionManager.OnPickUpTrigger, () => {
          handleMeshClick(index);
        })
      );

      mesh.actionManager.registerAction(
        new ExecuteCodeAction(ActionManager.OnPointerOverTrigger, () => {
          document.body.style.cursor = "pointer";
        })
      );

      mesh.actionManager.registerAction(
        new ExecuteCodeAction(ActionManager.OnPointerOutTrigger, () => {
          document.body.style.cursor = "default";
        })
      );
    });
  };

  const handleMeshClick = (meshIndex: number) => {
    const partNumber = meshIndex + 1;
    dispatch(toggleHighlightPart(partNumber));
  };

  useEffect(() => {
    if (!sceneLoaded) return;
    console.log("Applying highlights to 3D model:", highlightParts);
    if (highlightParts.length > 0) {
      const indices = highlightParts.map((callout) => callout - 1);
      handleHighlightMesh(indices);

      sceneRef.current?.onBeforeRenderObservable.add(() => {
        const scene = sceneRef.current;
        const camera = cameraRef.current;
        const engine = scene?.getEngine();

        if (tooltipData && scene && camera && engine) {
          const targetMesh = scene.getMeshByName(tooltipData.name);
          if (targetMesh) {
            const center =
              targetMesh.getBoundingInfo().boundingSphere.centerWorld;
            const screenPos = Vector3.Project(
              center,
              Matrix.Identity(),
              scene.getTransformMatrix(),
              camera.viewport.toGlobal(
                engine.getRenderWidth(),
                engine.getRenderHeight()
              )
            );

            setTooltipData((prev) =>
              prev
                ? {
                    ...prev,
                    screenX: screenPos.x,
                    screenY: screenPos.y,
                  }
                : null
            );
          }
        }
      });
    } else {
      handleResetHighlighting();
      setTooltipData(null); // Clear tooltip when no highlights
    }
  }, [highlightParts, sceneLoaded]);

  const handleResetHighlighting = () => {
    if (!sceneLoaded || partsRef.current.length === 0) return;
    partsRef.current.forEach((mesh, i) => {
      mesh.material = originalMaterialsRef.current[i] || null;
      // Reset to original scaling instead of 1,1,1
      mesh.scaling = originalScalingRef.current[i] || new Vector3(1, 1, 1);
    });
  };

  const handleViewChange = (value: string) => {
    setSelectedView(value);
    // const parts = partsRef.current;
    if (value === "disassemble") {
      handleToggleAllAnimations();
      // parts.forEach((part, index) => {
      //   part.position = new Vector3(index * 1.5, 0, 0);
      // });
    } else if (value === "assembled") {
      // parts.forEach((part, index) => {
      //   if (originalPositionsRef.current[index]) {
      //     part.position = originalPositionsRef.current[index].clone();
      //   } else {
      //     part.position = Vector3.Zero();
      //   }
      // });

      animationGroups.forEach((group) => {
        group.reset(); // Resets the animation to the beginning
      });
      setAllAnimating(false);
    }
  };

  const handleZoom = (direction: "in" | "out") => {
    if (cameraRef.current) {
      const delta = direction === "in" ? -1 : 1;
      cameraRef.current.radius += delta;
      if (cameraRef.current.radius < 0.5) cameraRef.current.radius = 0.5;
      if (cameraRef.current.radius > 20) cameraRef.current.radius = 20;
    }
  };

  const handleToggleAllAnimations = () => {
    if (allAnimating) {
      animationGroups.forEach((group) => group.stop());
      setAllAnimating(false);
    } else {
      animationGroups.forEach((group) => {
        group.reset();
        group.start(false);
        group.onAnimationGroupEndObservable.addOnce(() => {
          setAllAnimating(false); // Auto-reset animation state
        });
      });
      setAllAnimating(true);
    }
  };

  const handleHighlightMesh = (indices: number[]) => {
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    if (!scene || !sceneLoaded || !camera) return;

    const parts = partsRef.current;
    const invalidIndices = indices.filter(
      (index) => index < 0 || index >= parts.length
    );
    if (invalidIndices.length > 0) {
      console.warn(
        `Mesh indices ${invalidIndices.join(", ")} are out of bounds.`
      );
      return;
    }

    handleResetHighlighting();

    let targetBoundingCenter: Vector3 | null = null;
    let targetBoundingRadius = 0;

    indices.forEach((index, i) => {
      if (index >= 0 && index < parts.length) {
        const targetMesh = parts[index];
        const highlightMaterial = new StandardMaterial(
          `highlightMat_${index}`,
          scene
        );

        const engine = scene?.getEngine();

        // Calculate screen position of the mesh center
        const divcenter =
          targetMesh.getBoundingInfo().boundingSphere.centerWorld;
        const screenPos = Vector3.Project(
          divcenter,
          Matrix.Identity(),
          scene.getTransformMatrix(),
          camera.viewport.toGlobal(
            engine.getRenderWidth(),
            engine.getRenderHeight()
          )
        );

        setTooltipData({
          name: targetMesh.name.split(".")[0],
          screenX: screenPos.x,
          screenY: screenPos.y,
        });
        highlightMaterial.diffuseColor = new Color3(1, 0, 0);
        targetMesh.material = highlightMaterial;

        // Scale relative to original scaling, not absolute 1.2
        const originalScale =
          originalScalingRef.current[index] || new Vector3(1, 1, 1);
        targetMesh.scaling = originalScale.scale(1.2);

        // Calculate combined bounding sphere for zoom
        const boundingInfo = targetMesh.getBoundingInfo();
        const center = boundingInfo.boundingSphere.centerWorld;
        const radius = boundingInfo.boundingSphere.radiusWorld;

        if (i === 0) {
          targetBoundingCenter = center.clone();
          targetBoundingRadius = radius;
        } else {
          // Merge centers and radii for multiple meshes (basic approximation)
          if (targetBoundingCenter) {
            targetBoundingCenter = targetBoundingCenter.add(center).scale(0.5);
            targetBoundingRadius = Math.max(targetBoundingRadius, radius);
          }
        }
      }
    });
    // Apply camera focus and zoom
    if (targetBoundingCenter && camera) {
      // Step 1: Set camera target to the mesh center
      camera.setTarget(targetBoundingCenter);

      // Step 2: Set a consistent viewing angle (e.g., front/top-left view)
      camera.alpha = Math.PI / 4; // horizontal rotation (45°)
      camera.beta = Math.PI / 3; // vertical angle (60° from top)

      // Step 3: Adjust zoom based on mesh size
      const desiredRadius = targetBoundingRadius * 2.5;
      camera.radius = Math.min(Math.max(desiredRadius, 0.05), 50);
    }
  };

  const handleReset = () => {
    if (!glbRootRef.current) return;

    const root = glbRootRef.current;

    // Stop all animations and reset them
    animationGroups.forEach((group) => {
      group.stop();
      group.reset(); // reset animated state to original
    });
    setAllAnimating(false);

    // Reset root transform
    if (initialGlbState.current) {
      root.position = initialGlbState.current.position.clone();
      root.rotation = initialGlbState.current.rotation.clone();
      root.scaling = initialGlbState.current.scaling.clone();
    }

    //Reset all parts to original positions and scale
    const parts = partsRef.current as AbstractMesh[];
    parts.forEach((part, index) => {
      const originalPos = originalPositionsRef.current[index];
      const originalScale = originalScalingRef.current[index];
      const originalMat = originalMaterialsRef.current[index];

      if (originalPos) part.position = originalPos.clone();
      part.scaling = originalScale ? originalScale.clone() : Vector3.One();
      part.material = originalMat ?? null;
    });

    // Reset camera
    if (cameraRef.current) {
      const camera = cameraRef.current;
      const { min, max } = root.getHierarchyBoundingVectors();
      const center = min.add(max.subtract(min).scale(0.5));
      camera.setTarget(center);
      camera.alpha = defaultCameraState.current.alpha;
      camera.beta = defaultCameraState.current.beta;

      const boundingRadius = max.subtract(min).length() * 0.5;
      camera.radius = Math.max(boundingRadius * 3, 2);
      camera.lowerRadiusLimit = Math.max(boundingRadius * 0.05, 0.01);
      camera.upperRadiusLimit = boundingRadius * 50;
    }

    setSelectedView("assembled");
    document.body.style.cursor = "default";
  };

  return (
    <div className="w-full h-full relative">
      {tooltipData && (
        <div
          style={{
            position: "absolute",
            top: tooltipData.screenY - 10, // slightly above the mesh
            left: tooltipData.screenX,
            transform: "translate(-50%, -100%)",
            background: "rgba(0, 0, 0, 0.75)",
            color: "white",
            padding: "6px 10px",
            borderRadius: "4px",
            pointerEvents: "none",
            // zIndex: 100
          }}
        >
          {tooltipData.name != "Object"
            ? tooltipData.name != "NONE"
              ? tooltipData.name
              : ""
            : ""}
        </div>
      )}

      <div className="absolute top-4 right-4 md:top-2 md:right-2 z-8">
        <Select value={selectedView} onValueChange={handleViewChange}>
          <SelectTrigger className="w-32 bg-white py-0">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="assembled">Assembled</SelectItem>
              <SelectItem value="disassemble">Disassemble</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      {isLoading && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 "></div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full bg-transparent cursor-default"
        style={{ touchAction: "none" }} // Enable touch support
      />

      <div className="absolute bottom-4 right-4 md:bottom-2 md:right-2 z-10 flex gap-3 bg-white p-2 rounded-2xl shadow-md">
        <Tooltip>
          <TooltipTrigger>
            <ZoomIn
              onClick={() => handleZoom("in")}
              size={20}
              className="cursor-pointer hover:text-primary"
            />
          </TooltipTrigger>
          <TooltipContent>
            <p>Zoom In</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger>
            <RotateCcw
              onClick={handleReset}
              size={20}
              className="cursor-pointer hover:text-primary"
            />
          </TooltipTrigger>
          <TooltipContent>
            <p>Reset</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger>
            <ZoomOut
              onClick={() => handleZoom("out")}
              size={20}
              className="cursor-pointer hover:text-primary"
            />
          </TooltipTrigger>
          <TooltipContent>
            <p>Zoom Out</p>
          </TooltipContent>
        </Tooltip>

        {allAnimating ? (
          <Tooltip>
            <TooltipTrigger>
              <Pause
                size={20}
                onClick={handleToggleAllAnimations}
                className="cursor-pointer hover:text-primary"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>Pause</p>
            </TooltipContent>
          </Tooltip>
        ) : (
          <Tooltip>
            <TooltipTrigger>
              <Play
                size={20}
                onClick={handleToggleAllAnimations}
                className="cursor-pointer hover:text-primary"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p>Play</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  );
};

export default ThreeDArt;
