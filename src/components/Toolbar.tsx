import React from 'react';
import { 
  Move, 
  RotateCw, 
  Maximize2, 
  Globe, 
  Box, 
  Disc, 
  Cylinder as CylinderIcon, 
  CircleDot, 
  Magnet, 
  Plus, 
  Pyramid,
  Shapes,
  User
} from 'lucide-react';
import { useSceneStore } from '../store/useSceneStore';
import type { GeometryType, TransformMode } from '../types/scene';

export const Toolbar: React.FC = () => {
  const transformMode = useSceneStore((state) => state.transformMode);
  const setTransformMode = useSceneStore((state) => state.setTransformMode);
  
  const transformSpace = useSceneStore((state) => state.transformSpace);
  const setTransformSpace = useSceneStore((state) => state.setTransformSpace);

  const snapEnabled = useSceneStore((state) => state.snapEnabled);
  const setSnapEnabled = useSceneStore((state) => state.setSnapEnabled);

  const addObject = useSceneStore((state) => state.addObject);

  const modes: { id: TransformMode; label: string; icon: React.ReactNode; shortcut: string }[] = [
    { id: 'translate', label: 'Translate', icon: <Move className="w-4 h-4" />, shortcut: 'W' },
    { id: 'rotate', label: 'Rotate', icon: <RotateCw className="w-4 h-4" />, shortcut: 'E' },
    { id: 'scale', label: 'Scale', icon: <Maximize2 className="w-4 h-4" />, shortcut: 'R' },
  ];

  const shapes: { type: GeometryType; label: string; icon: React.ReactNode }[] = [
    { type: 'human_mannequin', label: 'Human', icon: <User className="w-4 h-4" /> },
    { type: 'box', label: 'Cube', icon: <Box className="w-4 h-4" /> },
    { type: 'sphere', label: 'Sphere', icon: <Disc className="w-4 h-4" /> },
    { type: 'cylinder', label: 'Cylinder', icon: <CylinderIcon className="w-4 h-4" /> },
    { type: 'torus', label: 'Torus', icon: <CircleDot className="w-4 h-4" /> },
    { type: 'cone', label: 'Cone', icon: <Pyramid className="w-4 h-4" /> },
    { type: 'dodecahedron', label: 'Polyhedron', icon: <Shapes className="w-4 h-4" /> },
  ];

  return (
    <div className="absolute top-16 left-4 z-20 flex flex-col space-y-3">
      <div className="glass-panel p-1.5 rounded-xl flex flex-col space-y-1 shadow-2xl">
        <span className="text-[9px] font-bold tracking-wider text-slate-500 uppercase px-2 py-0.5">
          Gizmo
        </span>
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => setTransformMode(mode.id)}
            title={`${mode.label} (${mode.shortcut})`}
            className={`glass-button p-2.5 rounded-lg flex items-center justify-between space-x-2 text-xs ${
              transformMode === mode.id ? 'glass-button-active text-indigo-300 font-semibold' : 'text-slate-300'
            }`}
          >
            <div className="flex items-center space-x-2">
              {mode.icon}
              <span className="hidden sm:inline">{mode.label}</span>
            </div>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono bg-slate-900/80 text-slate-400 rounded">
              {mode.shortcut}
            </kbd>
          </button>
        ))}

        <div className="w-full h-px bg-slate-800 my-1" />

        <button
          onClick={() => setTransformSpace(transformSpace === 'world' ? 'local' : 'world')}
          title={`Space: ${transformSpace}`}
          className={`glass-button p-2.5 rounded-lg flex items-center space-x-2 text-xs ${
            transformSpace === 'local' ? 'glass-button-active text-purple-300' : 'text-slate-300'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span className="hidden sm:inline capitalize">{transformSpace}</span>
        </button>

        <button
          onClick={() => setSnapEnabled(!snapEnabled)}
          title={`Grid Snap: ${snapEnabled ? 'ON' : 'OFF'}`}
          className={`glass-button p-2.5 rounded-lg flex items-center space-x-2 text-xs ${
            snapEnabled ? 'glass-button-active text-amber-300' : 'text-slate-300'
          }`}
        >
          <Magnet className="w-4 h-4" />
          <span className="hidden sm:inline">Snap</span>
        </button>
      </div>

      <div className="glass-panel p-1.5 rounded-xl flex flex-col space-y-1 shadow-2xl">
        <div className="flex items-center justify-between px-2 py-0.5">
          <span className="text-[9px] font-bold tracking-wider text-slate-500 uppercase">
            Add Object
          </span>
          <Plus className="w-3 h-3 text-indigo-400" />
        </div>
        
        <div className="grid grid-cols-2 gap-1">
          {shapes.map((shape) => (
            <button
              key={shape.type}
              onClick={() => addObject(shape.type)}
              title={`Add ${shape.label}`}
              className="glass-button p-2 rounded-lg flex items-center space-x-2 text-xs text-slate-300 hover:text-white hover:border-indigo-500/50"
            >
              <div className="text-indigo-400">{shape.icon}</div>
              <span className="hidden sm:inline text-[11px]">{shape.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
