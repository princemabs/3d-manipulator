export type GeometryType = 
  | 'box' 
  | 'sphere' 
  | 'cylinder' 
  | 'torus' 
  | 'cone' 
  | 'dodecahedron'
  | 'human_mannequin';

export interface MaterialProperties {
  color: string;
  roughness: number;
  metalness: number;
  wireframe: boolean;
  opacity: number;
  transparent: boolean;
  emissive: string;
  emissiveIntensity: number;
  transmission: number;
  clearcoat: number;
}

export interface SceneObject {
  id: string;
  name: string;
  type: GeometryType;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  material: MaterialProperties;
  visible: boolean;
  locked: boolean;
  gltfUrl?: string; // For imported GLTF/GLB models
}

export type TransformMode = 'translate' | 'rotate' | 'scale';
export type TransformSpace = 'world' | 'local';

export type EnvironmentPreset = 
  | 'studio'
  | 'city'
  | 'sunset'
  | 'night'
  | 'apartment'
  | 'dawn'
  | 'forest'
  | 'lobby'
  | 'park';

export interface SceneSettings {
  gridVisible: boolean;
  shadowsVisible: boolean;
  envPreset: EnvironmentPreset;
  bgColor: string;
  ambientIntensity: number;
  dirLightIntensity: number;
  dirLightPosition: [number, number, number];
}

// ================= HUMAN MODEL SPECIFIC TYPES =================

export type HumanJointId =
  | 'head'
  | 'neck'
  | 'spine'
  | 'hips'
  | 'leftShoulder'
  | 'leftElbow'
  | 'leftWrist'
  | 'rightShoulder'
  | 'rightElbow'
  | 'rightWrist'
  | 'leftHip'
  | 'leftKnee'
  | 'leftAnkle'
  | 'rightHip'
  | 'rightKnee'
  | 'rightAnkle';

export type JointRotations = Record<HumanJointId, [number, number, number]>;

export interface HumanBodyParams {
  height: number;
  shoulderWidth: number;
  armLength: number;
  legLength: number;
  torsoWidth: number;
  headScale: number;
  chestSize: number;
  skinColor: string;
  roughness: number;
  metalness: number;
}

export type PosePresetId = 'tpose' | 'standing' | 'sitting' | 'running' | 'hero';
