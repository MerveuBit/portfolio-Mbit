import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import * as THREE from "three";

import { CITY_HDR, DRACO_PATH } from "../assetPaths";

// Loads the model inside the Canvas so that loading suspends within the
// R3F tree (caught by the Suspense below) instead of unmounting the Canvas.
const TechIconModel = ({ model }) => {
  const scene = useGLTF(model.modelPath, DRACO_PATH);

  useEffect(() => {
    scene.scene.traverse((child) => {
      if (child.isMesh) {
        // 💡 Cas spécifique : modèle Three.js → blanc
        if (model.modelPath.includes("three.js") && child.name === "Object_5") {
          child.material = new THREE.MeshStandardMaterial({ color: "white" });
        }

        // 💡 Cas spécifique : PHP Elephant → bleu PHP
        if (model.modelPath.includes("elephpant")) {
          child.material.color.set("#8892BF"); // Couleur officielle du logo PHP
        }
      }
    });
  }, [scene, model.modelPath]);

  return (
    <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
      <group scale={model.scale} rotation={model.rotation}>
        <primitive object={scene.scene} />
      </group>
    </Float>
  );
};

const TechIconCardExperience = ({ model }) => (
  <Canvas dpr={[1, 1.5]}>
    <ambientLight intensity={0.3} />
    <directionalLight position={[5, 5, 5]} intensity={1} />
    <spotLight position={[10, 15, 10]} angle={0.3} penumbra={1} intensity={2} />

    <Suspense fallback={null}>
      <Environment files={CITY_HDR} />
      <TechIconModel model={model} />
    </Suspense>

    <OrbitControls enableZoom={false} />
  </Canvas>
);

export default TechIconCardExperience;
