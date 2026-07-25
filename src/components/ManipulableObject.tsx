import React, { useRef, useEffect } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import { TransformControls } from '@react-three/drei';
import * as THREE from 'three';
import type { SceneObject, GeometryType } from '../types/scene';
import { useSceneStore } from '../store/useSceneStore';
import { HumanMannequin } from './HumanMannequin';
import { LoadedHumanModel } from './LoadedHumanModel';

interface ManipulableObjectProps {
  object: SceneObject;
}

export const ManipulableObject: React.FC<ManipulableObjectProps> = ({ object }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const transformRef = useRef<any>(null);

  const selectedId = useSceneStore((state) => state.selectedId);
  const selectObject = useSceneStore((state) => state.selectObject);
  const transformMode = useSceneStore((state) => state.transformMode);
  const transformSpace = useSceneStore((state) => state.transformSpace);
  const snapEnabled = useSceneStore((state) => state.snapEnabled);
  const snapTranslation = useSceneStore((state) => state.snapTranslation);
  const snapRotation = useSceneStore((state) => state.snapRotation);
  const snapScale = useSceneStore((state) => state.snapScale);
  const updateObjectTransform = useSceneStore((state) => state.updateObjectTransform);
  const setIsDraggingGizmo = useSceneStore((state) => state.setIsDraggingGizmo);

  const isSelected = selectedId === object.id;

  useEffect(() => {
    const controls = transformRef.current;
    if (!controls) return;

    const handleDragging = (e: any) => {
      setIsDraggingGizmo(e?.value ?? false);
    };

    controls.addEventListener('dragging-changed', handleDragging);
    return () => {
      controls.removeEventListener('dragging-changed', handleDragging);
    };
  }, [isSelected, setIsDraggingGizmo]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!object.locked) {
      selectObject(object.id);
    }
  };

  const renderGeometry = (type: GeometryType) => {
    switch (type) {
      case 'box':
        return <boxGeometry args={[1, 1, 1]} />;
      case 'sphere':
        return <sphereGeometry args={[0.75, 64, 64]} />;
      case 'cylinder':
        return <cylinderGeometry args={[0.6, 0.6, 1.5, 32]} />;
      case 'torus':
        return <torusGeometry args={[0.6, 0.25, 32, 64]} />;
      case 'cone':
        return <coneGeometry args={[0.7, 1.4, 32]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[0.8, 0]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  if (!object.visible) return null;

  const objectContent = (
    <group
      ref={groupRef}
      position={object.position}
      rotation={object.rotation}
      scale={object.scale}
      onClick={handleClick}
    >
      {object.type === 'human_mannequin' ? (
        object.gltfUrl ? <LoadedHumanModel object={object} /> : <HumanMannequin object={object} />
      ) : (
        <mesh castShadow receiveShadow>
          {renderGeometry(object.type)}
          <meshPhysicalMaterial
            color={object.material.color}
            roughness={object.material.roughness}
            metalness={object.material.metalness}
            wireframe={object.material.wireframe}
            transparent={object.material.transparent || object.material.transmission > 0}
            opacity={object.material.opacity}
            emissive={object.material.emissive}
            emissiveIntensity={object.material.emissiveIntensity}
            transmission={object.material.transmission}
            clearcoat={object.material.clearcoat}
            ior={1.5}
            thickness={0.5}
          />
        </mesh>
      )}

      {isSelected && object.type !== 'human_mannequin' && (
        <mesh position={[0, 0, 0]}>
          {renderGeometry(object.type)}
          <meshBasicMaterial color="#818cf8" wireframe transparent opacity={0.35} />
        </mesh>
      )}
    </group>
  );

  if (isSelected && !object.locked) {
    return (
      <TransformControls
        ref={transformRef}
        object={groupRef}
        mode={transformMode}
        space={transformSpace}
        translationSnap={snapEnabled ? snapTranslation : undefined}
        rotationSnap={snapEnabled ? snapRotation : undefined}
        scaleSnap={snapEnabled ? snapScale : undefined}
        onChange={() => {
          if (groupRef.current) {
            const g = groupRef.current;
            updateObjectTransform(
              object.id,
              [g.position.x, g.position.y, g.position.z],
              [g.rotation.x, g.rotation.y, g.rotation.z],
              [g.scale.x, g.scale.y, g.scale.z]
            );
          }
        }}
      >
        {objectContent}
      </TransformControls>
    );
  }

  return objectContent;
};
