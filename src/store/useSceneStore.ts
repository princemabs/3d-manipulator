import { create } from 'zustand';
import type { 
  SceneObject, 
  GeometryType, 
  MaterialProperties, 
  TransformMode, 
  TransformSpace, 
  SceneSettings,
  HumanBodyParams,
  HumanJointId,
  JointRotations,
  PosePresetId
} from '../types/scene';

interface SceneState {
  objects: SceneObject[];
  selectedId: string | null;
  transformMode: TransformMode;
  transformSpace: TransformSpace;
  snapEnabled: boolean;
  snapTranslation: number;
  snapRotation: number;
  snapScale: number;
  settings: SceneSettings;
  isDraggingGizmo: boolean;
  
  // Human Model State
  humanBodyParams: HumanBodyParams;
  jointRotations: JointRotations;
  selectedJointId: HumanJointId | null;
  activeHumanModelId: string | null;
  
  // Scene Actions
  setIsDraggingGizmo: (dragging: boolean) => void;
  addObject: (type: GeometryType) => void;
  removeObject: (id: string) => void;
  duplicateObject: (id: string) => void;
  selectObject: (id: string | null) => void;
  updateObjectTransform: (
    id: string, 
    position?: [number, number, number], 
    rotation?: [number, number, number], 
    scale?: [number, number, number]
  ) => void;
  updateObjectMaterial: (id: string, materialUpdates: Partial<MaterialProperties>) => void;
  updateObjectName: (id: string, name: string) => void;
  toggleObjectVisibility: (id: string) => void;
  toggleObjectLock: (id: string) => void;
  setTransformMode: (mode: TransformMode) => void;
  setTransformSpace: (space: TransformSpace) => void;
  setSnapEnabled: (enabled: boolean) => void;
  updateSceneSettings: (settingsUpdates: Partial<SceneSettings>) => void;
  resetScene: () => void;
  exportScene: () => string;
  importScene: (jsonStr: string) => boolean;

  // Human Model Actions
  updateHumanBodyParams: (updates: Partial<HumanBodyParams>) => void;
  updateJointRotation: (jointId: HumanJointId, rotation: [number, number, number]) => void;
  selectJoint: (jointId: HumanJointId | null) => void;
  applyPosePreset: (preset: PosePresetId) => void;
  resetHumanModel: () => void;
  addHumanMannequin: () => void;
  addCustomHumanGLTF: (url: string, name: string) => void;
}

const defaultMaterial: MaterialProperties = {
  color: '#6366f1',
  roughness: 0.2,
  metalness: 0.3,
  wireframe: false,
  opacity: 1,
  transparent: false,
  emissive: '#000000',
  emissiveIntensity: 0,
  transmission: 0,
  clearcoat: 0.5,
};

const defaultHumanBodyParams: HumanBodyParams = {
  height: 1.0,
  shoulderWidth: 1.0,
  armLength: 1.0,
  legLength: 1.0,
  torsoWidth: 1.0,
  headScale: 1.0,
  chestSize: 1.0,
  skinColor: '#e0ac69',
  roughness: 0.45,
  metalness: 0.05,
};

const defaultJointRotations: JointRotations = {
  head: [0, 0, 0],
  neck: [0, 0, 0],
  spine: [0, 0, 0],
  hips: [0, 0, 0],
  leftShoulder: [0, 0, Math.PI / 12],
  leftElbow: [0, 0, 0],
  leftWrist: [0, 0, 0],
  rightShoulder: [0, 0, -Math.PI / 12],
  rightElbow: [0, 0, 0],
  rightWrist: [0, 0, 0],
  leftHip: [0, 0, 0],
  leftKnee: [0, 0, 0],
  leftAnkle: [0, 0, 0],
  rightHip: [0, 0, 0],
  rightKnee: [0, 0, 0],
  rightAnkle: [0, 0, 0],
};

const posePresets: Record<PosePresetId, JointRotations> = {
  tpose: {
    head: [0, 0, 0],
    neck: [0, 0, 0],
    spine: [0, 0, 0],
    hips: [0, 0, 0],
    leftShoulder: [0, 0, Math.PI / 2],
    leftElbow: [0, 0, 0],
    leftWrist: [0, 0, 0],
    rightShoulder: [0, 0, -Math.PI / 2],
    rightElbow: [0, 0, 0],
    rightWrist: [0, 0, 0],
    leftHip: [0, 0, 0],
    leftKnee: [0, 0, 0],
    leftAnkle: [0, 0, 0],
    rightHip: [0, 0, 0],
    rightKnee: [0, 0, 0],
    rightAnkle: [0, 0, 0],
  },
  standing: {
    ...defaultJointRotations,
    leftShoulder: [0.1, 0, Math.PI / 16],
    rightShoulder: [0.1, 0, -Math.PI / 16],
  },
  sitting: {
    ...defaultJointRotations,
    spine: [-Math.PI / 18, 0, 0],
    leftHip: [-Math.PI / 2, 0.1, 0],
    leftKnee: [Math.PI / 2, 0, 0],
    rightHip: [-Math.PI / 2, -0.1, 0],
    rightKnee: [Math.PI / 2, 0, 0],
    leftShoulder: [0.2, 0, Math.PI / 12],
    leftElbow: [-Math.PI / 6, 0, 0],
    rightShoulder: [0.2, 0, -Math.PI / 12],
    rightElbow: [-Math.PI / 6, 0, 0],
  },
  running: {
    head: [0.1, 0, 0],
    neck: [0.1, 0, 0],
    spine: [0.2, 0, 0],
    hips: [0, 0, 0],
    leftShoulder: [-Math.PI / 3, 0, 0.2],
    leftElbow: [-Math.PI / 2, 0, 0],
    leftWrist: [0, 0, 0],
    rightShoulder: [Math.PI / 3, 0, -0.2],
    rightElbow: [-Math.PI / 2.2, 0, 0],
    rightWrist: [0, 0, 0],
    leftHip: [Math.PI / 4, 0, 0],
    leftKnee: [Math.PI / 3, 0, 0],
    leftAnkle: [-0.2, 0, 0],
    rightHip: [-Math.PI / 3, 0, 0],
    rightKnee: [Math.PI / 6, 0, 0],
    rightAnkle: [0.1, 0, 0],
  },
  hero: {
    head: [-0.1, 0.2, 0],
    neck: [0, 0, 0],
    spine: [-0.1, 0.1, 0],
    hips: [0, 0, 0],
    leftShoulder: [0.2, 0, Math.PI / 3],
    leftElbow: [-Math.PI / 2.5, 0, 0],
    leftWrist: [0, 0, 0],
    rightShoulder: [0, 0, -Math.PI / 10],
    rightElbow: [-Math.PI / 8, 0, 0],
    rightWrist: [0, 0, 0],
    leftHip: [0, 0, 0.2],
    leftKnee: [0.1, 0, 0],
    leftAnkle: [0, 0, 0],
    rightHip: [0, 0, -0.25],
    rightKnee: [0.1, 0, 0],
    rightAnkle: [0, 0, 0],
  },
};

const initialObjects: SceneObject[] = [
  {
    id: 'obj-human-mannequin-1',
    name: '3D Human Mannequin',
    type: 'human_mannequin',
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    material: {
      ...defaultMaterial,
      color: '#e0ac69',
      roughness: 0.45,
      metalness: 0.05,
    },
    visible: true,
    locked: false,
  },
];

const defaultSettings: SceneSettings = {
  gridVisible: true,
  shadowsVisible: true,
  envPreset: 'city',
  bgColor: '#090d16',
  ambientIntensity: 0.8,
  dirLightIntensity: 1.5,
  dirLightPosition: [5, 10, 5],
};

export const useSceneStore = create<SceneState>((set, get) => ({
  objects: initialObjects,
  selectedId: 'obj-human-mannequin-1',
  transformMode: 'rotate',
  transformSpace: 'world',
  snapEnabled: false,
  snapTranslation: 0.5,
  snapRotation: Math.PI / 12,
  snapScale: 0.1,
  settings: defaultSettings,
  isDraggingGizmo: false,

  // Human Model State Initialization
  humanBodyParams: defaultHumanBodyParams,
  jointRotations: defaultJointRotations,
  selectedJointId: 'head',
  activeHumanModelId: 'obj-human-mannequin-1',

  setIsDraggingGizmo: (dragging) => set({ isDraggingGizmo: dragging }),

  addObject: (type: GeometryType) => {
    if (type === 'human_mannequin') {
      get().addHumanMannequin();
      return;
    }

    const count = get().objects.filter(o => o.type === type).length + 1;
    const nameMap: Record<GeometryType, string> = {
      box: 'Cube',
      sphere: 'Sphere',
      cylinder: 'Cylinder',
      torus: 'Torus',
      cone: 'Cone',
      dodecahedron: 'Polyhedron',
      human_mannequin: 'Human Model',
    };

    const colorPalette = ['#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];
    const randomColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];

    const newObj: SceneObject = {
      id: `obj-${type}-${Date.now()}`,
      name: `${nameMap[type]} ${count}`,
      type,
      position: [(Math.random() - 0.5) * 3, 1, (Math.random() - 0.5) * 3],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      material: {
        ...defaultMaterial,
        color: randomColor,
      },
      visible: true,
      locked: false,
    };

    set(state => ({
      objects: [...state.objects, newObj],
      selectedId: newObj.id,
    }));
  },

  addHumanMannequin: () => {
    const id = `obj-human-mannequin-${Date.now()}`;
    const newHuman: SceneObject = {
      id,
      name: 'Human Mannequin',
      type: 'human_mannequin',
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      material: {
        ...defaultMaterial,
        color: get().humanBodyParams.skinColor,
        roughness: get().humanBodyParams.roughness,
        metalness: get().humanBodyParams.metalness,
      },
      visible: true,
      locked: false,
    };

    set(state => ({
      objects: [...state.objects, newHuman],
      selectedId: id,
      activeHumanModelId: id,
    }));
  },

  addCustomHumanGLTF: (url: string, name: string) => {
    const id = `obj-human-gltf-${Date.now()}`;
    const newHuman: SceneObject = {
      id,
      name: name || 'Imported Human Avatar',
      type: 'human_mannequin',
      gltfUrl: url,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      material: { ...defaultMaterial },
      visible: true,
      locked: false,
    };

    set(state => ({
      objects: [...state.objects, newHuman],
      selectedId: id,
      activeHumanModelId: id,
    }));
  },

  removeObject: (id: string) => {
    set(state => ({
      objects: state.objects.filter(o => o.id !== id),
      selectedId: state.selectedId === id ? null : state.selectedId,
      activeHumanModelId: state.activeHumanModelId === id ? null : state.activeHumanModelId,
    }));
  },

  duplicateObject: (id: string) => {
    const obj = get().objects.find(o => o.id === id);
    if (!obj) return;

    const newObj: SceneObject = {
      ...JSON.parse(JSON.stringify(obj)),
      id: `obj-${obj.type}-${Date.now()}`,
      name: `${obj.name} (Copy)`,
      position: [obj.position[0] + 0.8, obj.position[1], obj.position[2] + 0.8],
    };

    set(state => ({
      objects: [...state.objects, newObj],
      selectedId: newObj.id,
    }));
  },

  selectObject: (id: string | null) => {
    const obj = get().objects.find(o => o.id === id);
    set({ 
      selectedId: id,
      activeHumanModelId: obj?.type === 'human_mannequin' ? obj.id : get().activeHumanModelId,
    });
  },

  updateObjectTransform: (id, position, rotation, scale) => {
    set(state => ({
      objects: state.objects.map(obj => {
        if (obj.id !== id) return obj;
        return {
          ...obj,
          position: position ?? obj.position,
          rotation: rotation ?? obj.rotation,
          scale: scale ?? obj.scale,
        };
      }),
    }));
  },

  updateObjectMaterial: (id, materialUpdates) => {
    set(state => ({
      objects: state.objects.map(obj => {
        if (obj.id !== id) return obj;
        return {
          ...obj,
          material: {
            ...obj.material,
            ...materialUpdates,
          },
        };
      }),
    }));
  },

  updateObjectName: (id, name) => {
    set(state => ({
      objects: state.objects.map(obj => (obj.id === id ? { ...obj, name } : obj)),
    }));
  },

  toggleObjectVisibility: (id) => {
    set(state => ({
      objects: state.objects.map(obj =>
        obj.id === id ? { ...obj, visible: !obj.visible } : obj
      ),
    }));
  },

  toggleObjectLock: (id) => {
    set(state => ({
      objects: state.objects.map(obj =>
        obj.id === id ? { ...obj, locked: !obj.locked } : obj
      ),
    }));
  },

  setTransformMode: (mode) => set({ transformMode: mode }),
  setTransformSpace: (space) => set({ transformSpace: space }),
  setSnapEnabled: (enabled) => set({ snapEnabled: enabled }),

  updateSceneSettings: (settingsUpdates) => {
    set(state => ({
      settings: { ...state.settings, ...settingsUpdates },
    }));
  },

  updateHumanBodyParams: (updates) => {
    set(state => {
      const newParams = { ...state.humanBodyParams, ...updates };
      const updatedObjects = state.objects.map(obj => {
        if (obj.id === state.activeHumanModelId) {
          return {
            ...obj,
            material: {
              ...obj.material,
              color: newParams.skinColor,
              roughness: newParams.roughness,
              metalness: newParams.metalness,
            },
          };
        }
        return obj;
      });

      return {
        humanBodyParams: newParams,
        objects: updatedObjects,
      };
    });
  },

  updateJointRotation: (jointId, rotation) => {
    set(state => ({
      jointRotations: {
        ...state.jointRotations,
        [jointId]: rotation,
      },
    }));
  },

  selectJoint: (jointId) => {
    set({ selectedJointId: jointId });
  },

  applyPosePreset: (preset) => {
    const targetPose = posePresets[preset];
    if (targetPose) {
      set({ jointRotations: { ...targetPose } });
    }
  },

  resetHumanModel: () => {
    set({
      humanBodyParams: defaultHumanBodyParams,
      jointRotations: defaultJointRotations,
      selectedJointId: 'head',
    });
  },

  resetScene: () => {
    set({
      objects: initialObjects,
      selectedId: 'obj-human-mannequin-1',
      transformMode: 'rotate',
      transformSpace: 'world',
      settings: defaultSettings,
      humanBodyParams: defaultHumanBodyParams,
      jointRotations: defaultJointRotations,
      selectedJointId: 'head',
      activeHumanModelId: 'obj-human-mannequin-1',
      isDraggingGizmo: false,
    });
  },

  exportScene: () => {
    const state = get();
    const exportData = {
      version: '2.0-human-studio',
      timestamp: new Date().toISOString(),
      objects: state.objects,
      settings: state.settings,
      humanBodyParams: state.humanBodyParams,
      jointRotations: state.jointRotations,
    };
    return JSON.stringify(exportData, null, 2);
  },

  importScene: (jsonStr: string) => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (Array.isArray(parsed.objects)) {
        set({
          objects: parsed.objects,
          selectedId: parsed.objects[0]?.id ?? null,
          settings: parsed.settings ?? defaultSettings,
          humanBodyParams: parsed.humanBodyParams ?? defaultHumanBodyParams,
          jointRotations: parsed.jointRotations ?? defaultJointRotations,
        });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },
}));
