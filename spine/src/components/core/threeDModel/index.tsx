import { Suspense, useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

type ThreeDModelProps = {
  glbUrl: string;
  handleClick?: () => void;
};

const Model = ({ glbUrl }: { glbUrl: string }) => {
  const { scene } = useGLTF(glbUrl);
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (!child.geometry.attributes.uv2 && child.geometry.attributes.uv) {
          child.geometry.setAttribute(
            "uv2",
            child.geometry.attributes.uv.clone()
          );
        }
      }
    });

    // Optional: center the scene
    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    box.getCenter(center);
    scene.position.sub(center); // center the model
  }, [scene]);

  return <primitive ref={groupRef} object={scene} />;
};

const ThreeDModel = ({ glbUrl, handleClick }: ThreeDModelProps) => (
  <div className="w-full h-full">
    <Suspense
      fallback={<div className="text-gray-400">Loading 3D model...</div>}
    >
      <Canvas
        camera={{ position: [5, 0, 0], fov: 45 }}
        className="cursor-grab active:cursor-grabbing"
        onClick={handleClick}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Model glbUrl={glbUrl} />
        <OrbitControls />
      </Canvas>
    </Suspense>
  </div>
);

export default ThreeDModel;
