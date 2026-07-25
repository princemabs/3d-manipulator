import React, { Suspense } from 'react';
import { useGLTF } from '@react-three/drei';
import type { SceneObject } from '../types/scene';
import { useSceneStore } from '../store/useSceneStore';

interface LoadedHumanModelProps {
  object: SceneObject;
}

const GLTFModelContent: React.FC<{ url: string; object: SceneObject }> = ({ url, object }) => {
  const { scene } = useGLTF(url);
  const selectObject = useSceneStore((state) => state.selectObject);

  return (
    <primitive
      object={scene.clone()}
      position={object.position}
      rotation={object.rotation}
      scale={object.scale}
      onClick={(e: any) => {
        e.stopPropagation();
        selectObject(object.id);
      }}
    />
  );
};

export const LoadedHumanModel: React.FC<LoadedHumanModelProps> = ({ object }) => {
  if (!object.gltfUrl || !object.visible) return null;

  return (
    <Suspense
      fallback={
        <mesh position={object.position}>
          <boxGeometry args={[0.5, 1.8, 0.5]} />
          <meshBasicMaterial color="#6366f1" wireframe />
        </mesh>
      }
    >
      <GLTFModelContent url={object.gltfUrl} object={object} />
    </Suspense>
  );
};
