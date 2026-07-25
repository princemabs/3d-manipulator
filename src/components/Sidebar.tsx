import React, { useState } from 'react';
import { 
  Layers, 
  Sliders, 
  Sun, 
  Eye, 
  EyeOff, 
  Lock, 
  Unlock, 
  Copy, 
  Trash2, 
  Palette,
  Sparkles,
  Grid,
  Moon,
  User
} from 'lucide-react';
import { useSceneStore } from '../store/useSceneStore';
import type { EnvironmentPreset } from '../types/scene';
import { HumanInspector } from './HumanInspector';

export const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'human' | 'inspector' | 'outliner' | 'environment'>('human');

  const objects = useSceneStore((state) => state.objects);
  const selectedId = useSceneStore((state) => state.selectedId);
  const selectObject = useSceneStore((state) => state.selectObject);
  const removeObject = useSceneStore((state) => state.removeObject);
  const duplicateObject = useSceneStore((state) => state.duplicateObject);
  const toggleObjectVisibility = useSceneStore((state) => state.toggleObjectVisibility);
  const toggleObjectLock = useSceneStore((state) => state.toggleObjectLock);
  const updateObjectTransform = useSceneStore((state) => state.updateObjectTransform);
  const updateObjectMaterial = useSceneStore((state) => state.updateObjectMaterial);
  const updateObjectName = useSceneStore((state) => state.updateObjectName);

  const settings = useSceneStore((state) => state.settings);
  const updateSceneSettings = useSceneStore((state) => state.updateSceneSettings);

  const selectedObj = objects.find((o) => o.id === selectedId);

  const envPresets: EnvironmentPreset[] = [
    'studio',
    'city',
    'sunset',
    'night',
    'apartment',
    'dawn',
    'forest',
    'lobby',
    'park',
  ];

  const radToDeg = (rad: number) => Math.round((rad * 180) / Math.PI);
  const degToRad = (deg: number) => (deg * Math.PI) / 180;

  return (
    <aside className="absolute top-16 right-4 bottom-6 w-84 z-20 glass-panel rounded-2xl flex flex-col shadow-2xl border border-slate-800/80 overflow-hidden">
      {/* Sidebar Navigation Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-900/60 p-1.5 gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('human')}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center space-x-1 transition-all ${
            activeTab === 'human'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Human</span>
        </button>

        <button
          onClick={() => setActiveTab('inspector')}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center space-x-1 transition-all ${
            activeTab === 'inspector'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Mesh</span>
        </button>
        
        <button
          onClick={() => setActiveTab('outliner')}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center space-x-1 transition-all ${
            activeTab === 'outliner'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Tree</span>
        </button>

        <button
          onClick={() => setActiveTab('environment')}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium flex items-center justify-center space-x-1 transition-all ${
            activeTab === 'environment'
              ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>Stage</span>
        </button>
      </div>

      {/* Tab Content Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* ================= HUMAN AVATAR TAB ================= */}
        {activeTab === 'human' && <HumanInspector />}

        {/* ================= SCENE TREE TAB ================= */}
        {activeTab === 'outliner' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 my-0">
                Scene Tree ({objects.length})
              </h2>
            </div>

            <div className="space-y-1">
              {objects.map((obj) => (
                <div
                  key={obj.id}
                  onClick={() => selectObject(obj.id)}
                  className={`group flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all border ${
                    selectedId === obj.id
                      ? 'bg-indigo-600/20 border-indigo-500/50 text-slate-100 shadow-md'
                      : 'bg-slate-900/40 border-slate-800/60 text-slate-300 hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 overflow-hidden">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: obj.material.color }} />
                    <input
                      type="text"
                      value={obj.name}
                      onChange={(e) => updateObjectName(obj.id, e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="bg-transparent text-xs font-medium text-slate-200 outline-none w-28 truncate focus:bg-slate-900/80 focus:px-1 rounded"
                    />
                  </div>

                  <div className="flex items-center space-x-1 opacity-80 group-hover:opacity-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleObjectVisibility(obj.id);
                      }}
                      className="p-1 text-slate-400 hover:text-slate-200 rounded"
                    >
                      {obj.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-rose-400" />}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleObjectLock(obj.id);
                      }}
                      className="p-1 text-slate-400 hover:text-slate-200 rounded"
                    >
                      {obj.locked ? <Lock className="w-3.5 h-3.5 text-amber-400" /> : <Unlock className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        duplicateObject(obj.id);
                      }}
                      className="p-1 text-slate-400 hover:text-indigo-300 rounded"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeObject(obj.id);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-400 rounded"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= MESH INSPECTOR TAB ================= */}
        {activeTab === 'inspector' && (
          selectedObj ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <input
                  type="text"
                  value={selectedObj.name}
                  onChange={(e) => updateObjectName(selectedObj.id, e.target.value)}
                  className="bg-transparent text-sm font-bold text-indigo-300 outline-none focus:bg-slate-900/80 focus:px-1 rounded"
                />
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/50">
                  {selectedObj.type}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 my-0">
                  Transform
                </h3>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-500">POSITION (X, Y, Z)</span>
                  <div className="grid grid-cols-3 gap-2">
                    {['X', 'Y', 'Z'].map((axis, idx) => (
                      <div key={`pos-${axis}`} className="flex items-center bg-slate-900/70 border border-slate-800 rounded-lg px-2 py-1 text-xs">
                        <span className="text-indigo-400 font-mono mr-1.5 text-[10px]">{axis}</span>
                        <input
                          type="number"
                          step="0.1"
                          value={Number(selectedObj.position[idx].toFixed(2))}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            const newPos = [...selectedObj.position] as [number, number, number];
                            newPos[idx] = val;
                            updateObjectTransform(selectedObj.id, newPos);
                          }}
                          className="bg-transparent text-slate-200 outline-none w-full font-mono text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-500">ROTATION (Deg)</span>
                  <div className="grid grid-cols-3 gap-2">
                    {['X', 'Y', 'Z'].map((axis, idx) => (
                      <div key={`rot-${axis}`} className="flex items-center bg-slate-900/70 border border-slate-800 rounded-lg px-2 py-1 text-xs">
                        <span className="text-purple-400 font-mono mr-1.5 text-[10px]">{axis}</span>
                        <input
                          type="number"
                          step="5"
                          value={radToDeg(selectedObj.rotation[idx])}
                          onChange={(e) => {
                            const deg = parseFloat(e.target.value) || 0;
                            const newRot = [...selectedObj.rotation] as [number, number, number];
                            newRot[idx] = degToRad(deg);
                            updateObjectTransform(selectedObj.id, undefined, newRot);
                          }}
                          className="bg-transparent text-slate-200 outline-none w-full font-mono text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-500">SCALE</span>
                  <div className="grid grid-cols-3 gap-2">
                    {['X', 'Y', 'Z'].map((axis, idx) => (
                      <div key={`scale-${axis}`} className="flex items-center bg-slate-900/70 border border-slate-800 rounded-lg px-2 py-1 text-xs">
                        <span className="text-pink-400 font-mono mr-1.5 text-[10px]">{axis}</span>
                        <input
                          type="number"
                          step="0.1"
                          min="0.01"
                          value={Number(selectedObj.scale[idx].toFixed(2))}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0.1;
                            const newScale = [...selectedObj.scale] as [number, number, number];
                            newScale[idx] = val;
                            updateObjectTransform(selectedObj.id, undefined, undefined, newScale);
                          }}
                          className="bg-transparent text-slate-200 outline-none w-full font-mono text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 my-0 flex items-center space-x-1.5">
                    <Palette className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Material Properties</span>
                  </h3>
                </div>

                <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-xs text-slate-300 font-medium">Base Color</span>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={selectedObj.material.color}
                      onChange={(e) => updateObjectMaterial(selectedObj.id, { color: e.target.value })}
                      className="w-7 h-7 rounded-lg bg-transparent border-0 cursor-pointer"
                    />
                    <span className="text-xs font-mono text-slate-400 uppercase">
                      {selectedObj.material.color}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Roughness</span>
                    <span className="font-mono text-slate-400 text-[11px]">
                      {selectedObj.material.roughness.toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.02"
                    value={selectedObj.material.roughness}
                    onChange={(e) =>
                      updateObjectMaterial(selectedObj.id, { roughness: parseFloat(e.target.value) })
                    }
                    className="w-full"
                  />
                </div>

                <div className="space-y-1 bg-slate-900/40 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Metalness</span>
                    <span className="font-mono text-slate-400 text-[11px]">
                      {selectedObj.material.metalness.toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.02"
                    value={selectedObj.material.metalness}
                    onChange={(e) =>
                      updateObjectMaterial(selectedObj.id, { metalness: parseFloat(e.target.value) })
                    }
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <Sparkles className="w-8 h-8 text-slate-600 mb-2 animate-bounce" />
              <p className="text-xs font-medium text-slate-400">No object selected</p>
              <p className="text-[11px] text-slate-600 mt-1">
                Click an object in the 3D scene or select from the Tree tab to inspect.
              </p>
            </div>
          )
        )}

        {/* ================= ENVIRONMENT & STAGE TAB ================= */}
        {activeTab === 'environment' && (
          <div className="space-y-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 my-0">
              Environment & Stage
            </h2>

            <div className="space-y-2">
              <label className="text-[11px] font-medium text-slate-300">HDR Environment Preset</label>
              <div className="grid grid-cols-3 gap-1.5">
                {envPresets.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => updateSceneSettings({ envPreset: preset })}
                    className={`py-1.5 px-2 rounded-lg text-xs capitalize transition-all border ${
                      settings.envPreset === preset
                        ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 font-semibold shadow'
                        : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-300 font-medium">Background Color</span>
              <input
                type="color"
                value={settings.bgColor}
                onChange={(e) => updateSceneSettings({ bgColor: e.target.value })}
                className="w-7 h-7 rounded-lg bg-transparent border-0 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <div className="flex items-center space-x-2">
                  <Grid className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs text-slate-300 font-medium">Show Floor Grid</span>
                </div>
                <button
                  onClick={() => updateSceneSettings({ gridVisible: !settings.gridVisible })}
                  className={`w-9 h-5 flex items-center rounded-full p-1 transition-all ${
                    settings.gridVisible ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-white shadow-md" />
                </button>
              </div>

              <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                <div className="flex items-center space-x-2">
                  <Moon className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs text-slate-300 font-medium">Enable Shadows</span>
                </div>
                <button
                  onClick={() => updateSceneSettings({ shadowsVisible: !settings.shadowsVisible })}
                  className={`w-9 h-5 flex items-center rounded-full p-1 transition-all ${
                    settings.shadowsVisible ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-white shadow-md" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
