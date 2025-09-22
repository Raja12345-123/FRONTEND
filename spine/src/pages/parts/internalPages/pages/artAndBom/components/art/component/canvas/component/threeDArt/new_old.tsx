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
} from "@babylonjs/core";
import "@babylonjs/loaders";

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

const ThreeDArt = ({ glbUrl }: any) => {
  const { highlightParts } = useSelector((state: RootState) => state.parts);
  const dispatch = useDispatch();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modelCenterRef = useRef<Vector3>(Vector3.Zero());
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

  // Store default camera state for consistent reset
  const defaultCameraState = useRef({
    alpha: 0, // Side view
    beta: Math.PI / 3,
    radius: 8,
  });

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
          if (parts.length > 0) {
            // Calculate bounding box
            let min = parts[0]
              .getBoundingInfo()
              .boundingBox.minimumWorld.clone();
            let max = parts[0]
              .getBoundingInfo()
              .boundingBox.maximumWorld.clone();

            parts.forEach((mesh) => {
              const boundingBox = mesh.getBoundingInfo().boundingBox;
              min = Vector3.Minimize(min, boundingBox.minimumWorld);
              max = Vector3.Maximize(max, boundingBox.maximumWorld);
            });

            const size = max.subtract(min);
            const center = min.add(size.scale(0.5));
            const maxDimension = Math.max(size.x, size.y, size.z);
            modelCenterRef.current = center;

            // Normalize model size if too small or too large
            const targetSize = 4; // ideal model radius in view
            // const targetSize = 15; // ideal model radius in view
            let scaleFactor = 1;
            if (maxDimension < 1 || maxDimension > 20) {
              scaleFactor = targetSize / maxDimension;
              console.log("📏 Scaling model by factor:", scaleFactor);
            }

            // Apply scaling and center position
            parts.forEach((mesh) => {
              // mesh.position.subtractInPlace(center);
              mesh.position = mesh.position
                .subtract(center)
                .add(new Vector3(-0.5, 0, 0)); // shift left

              mesh.scaling.scaleInPlace(scaleFactor); // 🔁 New
            });

            // Set camera defaults
            const cameraDistance = Math.max(targetSize * 2.2, 5);

            defaultCameraState.current = {
              alpha: -Math.PI / 2,
              beta: Math.PI / 3,
              radius: cameraDistance,
            };

            if (cameraRef.current) {
              const camera = cameraRef.current;
              camera.setTarget(center);
              camera.alpha = defaultCameraState.current.alpha;
              camera.beta = defaultCameraState.current.beta;
              camera.radius = defaultCameraState.current.radius;

              camera.lowerRadiusLimit = cameraDistance * 0.3;
              camera.upperRadiusLimit = cameraDistance * 3;
            }
          }

          // Store original states for proper reset functionality
          originalPositionsRef.current = parts.map((mesh) =>
            mesh.position.clone()
          );
          originalMaterialsRef.current = parts.map((mesh) => mesh.material);
          originalScalingRef.current = parts.map((mesh) =>
            mesh.scaling.clone()
          ); // Store original scaling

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
    } else {
      handleResetHighlighting();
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
    const parts = partsRef.current;
    if (value === "disassemble") {
      parts.forEach((part, index) => {
        part.position = new Vector3(index * 1.5, 0, 0);
      });
    } else if (value === "assembled") {
      parts.forEach((part, index) => {
        if (originalPositionsRef.current[index]) {
          part.position = originalPositionsRef.current[index].clone();
        } else {
          part.position = Vector3.Zero();
        }
      });
    }
  };

  const handleZoom = (direction: "in" | "out") => {
    if (cameraRef.current) {
      const delta = direction === "in" ? -1 : 1;
      cameraRef.current.radius += delta;
      if (cameraRef.current.radius < 2) cameraRef.current.radius = 2;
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
    if (!scene || !sceneLoaded) return;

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

    indices.forEach((index) => {
      if (index >= 0 && index < parts.length) {
        const targetMesh = parts[index];
        const highlightMaterial = new StandardMaterial(
          `highlightMat_${index}`,
          scene
        );
        highlightMaterial.diffuseColor = new Color3(1, 0, 0);
        targetMesh.material = highlightMaterial;
        // Scale relative to original scaling, not absolute 1.2
        const originalScale =
          originalScalingRef.current[index] || new Vector3(1, 1, 1);
        targetMesh.scaling = originalScale.scale(1.2);
      }
    });
  };

  const handleReset = () => {
    const parts = partsRef.current;
    const center = modelCenterRef.current;

    // Reset all mesh properties to centralized state
    parts.forEach((part, index) => {
      const originalPos = originalPositionsRef.current[index];
      const originalScale = originalScalingRef.current[index];
      const originalMat = originalMaterialsRef.current[index];

      // Reapply centralized position like in useEffect
      if (originalPos) {
        part.position = originalPos
          .subtract(center)
          .add(new Vector3(-0.5, 0, 0));
      } else {
        part.position = Vector3.Zero();
      }

      part.scaling = originalScale
        ? originalScale.clone()
        : new Vector3(1, 1, 1);
      part.material = originalMat || null;
    });

    // Reset camera to same centralized view
    if (cameraRef.current) {
      const camera = cameraRef.current;

      camera.setTarget(center); // ✅ Look at the correct center
      camera.alpha = defaultCameraState.current.alpha;
      camera.beta = defaultCameraState.current.beta;
      camera.radius = defaultCameraState.current.radius;
    }

    // Reset animations and UI state
    animationGroups.forEach((group) => group.stop());

    setAllAnimating(false);
    setSelectedView("assembled");
    document.body.style.cursor = "default";
  };

  return (
    <div className="w-full h-full relative">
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
