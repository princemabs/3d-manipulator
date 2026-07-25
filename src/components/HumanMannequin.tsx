import React from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import type { SceneObject, HumanJointId } from '../types/scene';
import { useSceneStore } from '../store/useSceneStore';

interface HumanMannequinProps {
  object: SceneObject;
}

export const HumanMannequin: React.FC<HumanMannequinProps> = ({ object }) => {
  const humanParams = useSceneStore((state) => state.humanBodyParams);
  const jointRotations = useSceneStore((state) => state.jointRotations);
  const selectedJointId = useSceneStore((state) => state.selectedJointId);
  const selectJoint = useSceneStore((state) => state.selectJoint);

  const selectedId = useSceneStore((state) => state.selectedId);
  const selectObject = useSceneStore((state) => state.selectObject);

  const isModelSelected = selectedId === object.id;

  const handleObjectClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    selectObject(object.id);
  };

  const handleJointClick = (e: ThreeEvent<MouseEvent>, jointId: HumanJointId) => {
    e.stopPropagation();
    selectObject(object.id);
    selectJoint(jointId);
  };

  // Base Scalings derived from HumanBodyParams
  const hScale = humanParams.height;
  const sWidth = humanParams.shoulderWidth;
  const aLength = humanParams.armLength;
  const lLength = humanParams.legLength;
  const tWidth = humanParams.torsoWidth;
  const headSize = humanParams.headScale;
  const chest = humanParams.chestSize;

  // Material properties
  const skinMaterialProps = {
    color: humanParams.skinColor,
    roughness: humanParams.roughness,
    metalness: humanParams.metalness,
    clearcoat: 0.1,
  };

  // Joint Marker Renderer Helper
  const JointMarker = ({ id, position }: { id: HumanJointId; position?: [number, number, number] }) => {
    const isJointSelected = isModelSelected && selectedJointId === id;
    return (
      <mesh
        position={position || [0, 0, 0]}
        onClick={(e) => handleJointClick(e, id)}
      >
        <sphereGeometry args={[0.08 * (isJointSelected ? 1.4 : 1), 16, 16]} />
        <meshStandardMaterial
          color={isJointSelected ? '#818cf8' : '#38bdf8'}
          emissive={isJointSelected ? '#6366f1' : '#0284c7'}
          emissiveIntensity={isJointSelected ? 0.8 : 0.2}
          wireframe={!isJointSelected}
        />
      </mesh>
    );
  };

  if (!object.visible) return null;

  return (
    <group
      position={object.position}
      rotation={object.rotation}
      scale={object.scale}
      onClick={handleObjectClick}
    >
      {/* Root Hips Base */}
      <group position={[0, 0.9 * hScale * lLength, 0]} rotation={jointRotations.hips}>
        {/* Hips / Pelvis Mesh */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <boxGeometry args={[0.34 * tWidth, 0.18, 0.24]} />
          <meshPhysicalMaterial {...skinMaterialProps} />
        </mesh>
        <JointMarker id="hips" />

        {/* ---------------- SPINE & TORSO ---------------- */}
        <group position={[0, 0.09, 0]} rotation={jointRotations.spine}>
          {/* Lower Spine / Abdomen */}
          <mesh castShadow receiveShadow position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.15 * tWidth, 0.16 * tWidth, 0.32, 24]} />
            <meshPhysicalMaterial {...skinMaterialProps} />
          </mesh>

          {/* Upper Chest */}
          <mesh castShadow receiveShadow position={[0, 0.44, 0]}>
            <boxGeometry args={[0.36 * sWidth * chest, 0.32, 0.26 * chest]} />
            <meshPhysicalMaterial {...skinMaterialProps} />
          </mesh>
          <JointMarker id="spine" position={[0, 0.44, 0]} />

          {/* ---------------- NECK & HEAD ---------------- */}
          <group position={[0, 0.6, 0]} rotation={jointRotations.neck}>
            <mesh castShadow receiveShadow position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.07, 0.08, 0.16, 16]} />
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>
            <JointMarker id="neck" />

            <group position={[0, 0.16, 0]} rotation={jointRotations.head}>
              {/* Head Skull */}
              <mesh castShadow receiveShadow position={[0, 0.16 * headSize, 0]}>
                <sphereGeometry args={[0.16 * headSize, 32, 32]} />
                <meshPhysicalMaterial {...skinMaterialProps} />
              </mesh>
              {/* Nose detail */}
              <mesh castShadow receiveShadow position={[0, 0.14 * headSize, 0.15 * headSize]}>
                <boxGeometry args={[0.04 * headSize, 0.06 * headSize, 0.05 * headSize]} />
                <meshPhysicalMaterial {...skinMaterialProps} />
              </mesh>
              <JointMarker id="head" position={[0, 0.16 * headSize, 0]} />
            </group>
          </group>

          {/* ---------------- LEFT ARM ---------------- */}
          <group position={[0.22 * sWidth * chest, 0.52, 0]} rotation={jointRotations.leftShoulder}>
            <JointMarker id="leftShoulder" />
            {/* Left Upper Arm */}
            <mesh castShadow receiveShadow position={[0.16 * aLength, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <cylinderGeometry args={[0.06, 0.07, 0.32 * aLength, 16]} />
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>

            {/* Left Elbow */}
            <group position={[0.32 * aLength, 0, 0]} rotation={jointRotations.leftElbow}>
              <JointMarker id="leftElbow" />
              {/* Left Forearm */}
              <mesh castShadow receiveShadow position={[0.15 * aLength, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
                <cylinderGeometry args={[0.05, 0.06, 0.3 * aLength, 16]} />
                <meshPhysicalMaterial {...skinMaterialProps} />
              </mesh>

              {/* Left Wrist & Hand */}
              <group position={[0.3 * aLength, 0, 0]} rotation={jointRotations.leftWrist}>
                <JointMarker id="leftWrist" />
                <mesh castShadow receiveShadow position={[0.07, 0, 0]}>
                  <boxGeometry args={[0.12, 0.04, 0.09]} />
                  <meshPhysicalMaterial {...skinMaterialProps} />
                </mesh>
              </group>
            </group>
          </group>

          {/* ---------------- RIGHT ARM ---------------- */}
          <group position={[-0.22 * sWidth * chest, 0.52, 0]} rotation={jointRotations.rightShoulder}>
            <JointMarker id="rightShoulder" />
            {/* Right Upper Arm */}
            <mesh castShadow receiveShadow position={[-0.16 * aLength, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.06, 0.07, 0.32 * aLength, 16]} />
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>

            {/* Right Elbow */}
            <group position={[-0.32 * aLength, 0, 0]} rotation={jointRotations.rightElbow}>
              <JointMarker id="rightElbow" />
              {/* Right Forearm */}
              <mesh castShadow receiveShadow position={[-0.15 * aLength, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.05, 0.06, 0.3 * aLength, 16]} />
                <meshPhysicalMaterial {...skinMaterialProps} />
              </mesh>

              {/* Right Wrist & Hand */}
              <group position={[-0.3 * aLength, 0, 0]} rotation={jointRotations.rightWrist}>
                <JointMarker id="rightWrist" />
                <mesh castShadow receiveShadow position={[-0.07, 0, 0]}>
                  <boxGeometry args={[0.12, 0.04, 0.09]} />
                  <meshPhysicalMaterial {...skinMaterialProps} />
                </mesh>
              </group>
            </group>
          </group>
        </group>

        {/* ---------------- LEFT LEG ---------------- */}
        <group position={[0.12 * tWidth, -0.09, 0]} rotation={jointRotations.leftHip}>
          <JointMarker id="leftHip" />
          {/* Left Thigh */}
          <mesh castShadow receiveShadow position={[0, -0.22 * lLength, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.44 * lLength, 20]} />
            <meshPhysicalMaterial {...skinMaterialProps} />
          </mesh>

          {/* Left Knee */}
          <group position={[0, -0.44 * lLength, 0]} rotation={jointRotations.leftKnee}>
            <JointMarker id="leftKnee" />
            {/* Left Calf / Shin */}
            <mesh castShadow receiveShadow position={[0, -0.2 * lLength, 0]}>
              <cylinderGeometry args={[0.055, 0.07, 0.4 * lLength, 20]} />
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>

            {/* Left Ankle & Foot */}
            <group position={[0, -0.4 * lLength, 0]} rotation={jointRotations.leftAnkle}>
              <JointMarker id="leftAnkle" />
              <mesh castShadow receiveShadow position={[0, -0.04, 0.08]}>
                <boxGeometry args={[0.1, 0.08, 0.22]} />
                <meshPhysicalMaterial {...skinMaterialProps} />
              </mesh>
            </group>
          </group>
        </group>

        {/* ---------------- RIGHT LEG ---------------- */}
        <group position={[-0.12 * tWidth, -0.09, 0]} rotation={jointRotations.rightHip}>
          <JointMarker id="rightHip" />
          {/* Right Thigh */}
          <mesh castShadow receiveShadow position={[0, -0.22 * lLength, 0]}>
            <cylinderGeometry args={[0.07, 0.09, 0.44 * lLength, 20]} />
            <meshPhysicalMaterial {...skinMaterialProps} />
          </mesh>

          {/* Right Knee */}
          <group position={[0, -0.44 * lLength, 0]} rotation={jointRotations.rightKnee}>
            <JointMarker id="rightKnee" />
            {/* Right Calf / Shin */}
            <mesh castShadow receiveShadow position={[0, -0.2 * lLength, 0]}>
              <cylinderGeometry args={[0.055, 0.07, 0.4 * lLength, 20]} />
              <meshPhysicalMaterial {...skinMaterialProps} />
            </mesh>

            {/* Right Ankle & Foot */}
            <group position={[0, -0.4 * lLength, 0]} rotation={jointRotations.rightAnkle}>
              <JointMarker id="rightAnkle" />
              <mesh castShadow receiveShadow position={[0, -0.04, 0.08]}>
                <boxGeometry args={[0.1, 0.08, 0.22]} />
                <meshPhysicalMaterial {...skinMaterialProps} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};
