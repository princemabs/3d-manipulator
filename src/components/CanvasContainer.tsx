import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { useSceneStore } from '../store/useSceneStore';
import { ManipulableObject } from './ManipulableObject';
import * as THREE from 'three';

export const CanvasContainer: React.FC = () => {
  const objects = useSceneStore((state) => state.objects);
  const settings = useSceneStore((state) => state.settings);
  const selectObject = useSceneStore((state) => state.selectObject);
  const isDraggingGizmo = useSceneStore((state) => state.isDraggingGizmo);

  return (
    <div className="w-full h-full relative canvas-bg">
      <Canvas
        shadows
        onPointerMissed={() => selectObject(null)}
        camera={{ position: [0, 1.8, 4], fov: 50 }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      >
        <color attach="background" args={[settings.bgColor]} />

        <ambientLight intensity={settings.ambientIntensity} />
        <directionalLight
          position={settings.dirLightPosition}
          intensity={settings.dirLightIntensity}
          castShadow={settings.shadowsVisible}
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
          shadow-bias={-0.0001}
        />

        <Environment preset={settings.envPreset} background={false} />

        {settings.shadowsVisible && (
          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.65}
            scale={20}
            blur={1.5}
            far={10}
            resolution={1024}
            color="#000000"
          />
        )}

        {settings.gridVisible && (
          <gridHelper
            args={[20, 20, '#6366f1', '#334155']}
            position={[0, 0, 0]}
          />
        )}

        {objects.map((obj) => (
          <ManipulableObject key={obj.id} object={obj} />
        ))}

        <OrbitControls
          makeDefault
          target={[0, 1.0, 0]}
          enabled={!isDraggingGizmo}
          enableDamping
          dampingFactor={0.05}
          minDistance={0.5}
          maxDistance={30}
        />
      </Canvas>
    </div>
  );
};
