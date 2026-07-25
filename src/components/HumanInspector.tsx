import React, { useRef } from 'react';
import { 
  User, 
  Upload, 
  RotateCcw, 
  Palette, 
  SlidersHorizontal,
  Activity
} from 'lucide-react';
import { useSceneStore } from '../store/useSceneStore';
import type { HumanJointId, PosePresetId } from '../types/scene';

export const HumanInspector: React.FC = () => {
  const humanParams = useSceneStore((state) => state.humanBodyParams);
  const updateHumanBodyParams = useSceneStore((state) => state.updateHumanBodyParams);
  
  const jointRotations = useSceneStore((state) => state.jointRotations);
  const updateJointRotation = useSceneStore((state) => state.updateJointRotation);
  
  const selectedJointId = useSceneStore((state) => state.selectedJointId);
  const selectJoint = useSceneStore((state) => state.selectJoint);
  
  const applyPosePreset = useSceneStore((state) => state.applyPosePreset);
  const resetHumanModel = useSceneStore((state) => state.resetHumanModel);
  const addCustomHumanGLTF = useSceneStore((state) => state.addCustomHumanGLTF);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const radToDeg = (rad: number) => Math.round((rad * 180) / Math.PI);
  const degToRad = (deg: number) => (deg * Math.PI) / 180;

  const skinTonePresets = [
    { name: 'Fair', hex: '#ffd6b3' },
    { name: 'Warm Beige', hex: '#e0ac69' },
    { name: 'Olive', hex: '#c68642' },
    { name: 'Bronze', hex: '#8d5524' },
    { name: 'Deep Dark', hex: '#3c2005' },
    { name: 'Cyber Purple', hex: '#a855f7' },
    { name: 'Cyber Cyan', hex: '#06b6d4' },
  ];

  const posePresets: { id: PosePresetId; label: string }[] = [
    { id: 'tpose', label: 'T-Pose' },
    { id: 'standing', label: 'Standing' },
    { id: 'sitting', label: 'Sitting' },
    { id: 'running', label: 'Running' },
    { id: 'hero', label: 'Hero Pose' },
  ];

  const jointsList: { id: HumanJointId; label: string }[] = [
    { id: 'head', label: 'Head' },
    { id: 'neck', label: 'Neck' },
    { id: 'spine', label: 'Spine / Chest' },
    { id: 'hips', label: 'Hips / Pelvis' },
    { id: 'leftShoulder', label: 'L Shoulder' },
    { id: 'leftElbow', label: 'L Elbow' },
    { id: 'leftWrist', label: 'L Wrist' },
    { id: 'rightShoulder', label: 'R Shoulder' },
    { id: 'rightElbow', label: 'R Elbow' },
    { id: 'rightWrist', label: 'R Wrist' },
    { id: 'leftHip', label: 'L Hip' },
    { id: 'leftKnee', label: 'L Knee' },
    { id: 'leftAnkle', label: 'L Ankle' },
    { id: 'rightHip', label: 'R Hip' },
    { id: 'rightKnee', label: 'R Knee' },
    { id: 'rightAnkle', label: 'R Ankle' },
  ];

  const currentJointRot = selectedJointId ? jointRotations[selectedJointId] : [0, 0, 0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    addCustomHumanGLTF(blobUrl, file.name);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* GLTF Import Bar */}
      <div className="flex items-center justify-between bg-slate-900/70 p-3 rounded-xl border border-slate-800">
        <div className="flex items-center space-x-2">
          <User className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-slate-200">Load 3D Avatar</span>
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="glass-button px-2.5 py-1 rounded-lg text-xs flex items-center space-x-1 text-indigo-300 hover:text-white"
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Import .GLB</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".glb,.gltf"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>

      {/* Pose Presets Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 my-0 flex items-center space-x-1.5">
            <Activity className="w-3.5 h-3.5 text-purple-400" />
            <span>Pose Presets</span>
          </h3>
          <button
            onClick={resetHumanModel}
            title="Reset Pose & Morphs"
            className="text-[10px] text-slate-400 hover:text-rose-400 flex items-center space-x-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {posePresets.map((pose) => (
            <button
              key={pose.id}
              onClick={() => applyPosePreset(pose.id)}
              className="glass-button py-1.5 px-2 rounded-lg text-xs text-slate-200 hover:text-white hover:border-indigo-500/50"
            >
              {pose.label}
            </button>
          ))}
        </div>
      </div>

      {/* Body Morph Sliders */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 my-0 flex items-center space-x-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
          <span>Body Morph Proportions</span>
        </h3>

        {[
          { key: 'height', label: 'Overall Height', min: 0.6, max: 1.4, step: 0.05 },
          { key: 'shoulderWidth', label: 'Shoulder Width', min: 0.6, max: 1.5, step: 0.05 },
          { key: 'chestSize', label: 'Chest / Torso Depth', min: 0.7, max: 1.5, step: 0.05 },
          { key: 'torsoWidth', label: 'Waist / Torso Width', min: 0.7, max: 1.4, step: 0.05 },
          { key: 'armLength', label: 'Arm Length', min: 0.7, max: 1.4, step: 0.05 },
          { key: 'legLength', label: 'Leg Length', min: 0.7, max: 1.4, step: 0.05 },
          { key: 'headScale', label: 'Head Size', min: 0.7, max: 1.4, step: 0.05 },
        ].map((item) => {
          const val = humanParams[item.key as keyof typeof humanParams] as number;
          return (
            <div key={item.key} className="space-y-1 bg-slate-900/40 p-2 rounded-xl border border-slate-800/80">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300 text-[11px]">{item.label}</span>
                <span className="font-mono text-indigo-300 text-[10px]">
                  {(val * 100).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min={item.min}
                max={item.max}
                step={item.step}
                value={val}
                onChange={(e) =>
                  updateHumanBodyParams({ [item.key]: parseFloat(e.target.value) })
                }
                className="w-full"
              />
            </div>
          );
        })}
      </div>

      {/* Joint Rotation Inspector */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 my-0">
          Joint FK Rotation Posing
        </h3>

        <div className="space-y-2">
          <label className="text-[10px] font-mono text-slate-400">SELECT JOINT</label>
          <select
            value={selectedJointId || 'head'}
            onChange={(e) => selectJoint(e.target.value as HumanJointId)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 outline-none"
          >
            {jointsList.map((j) => (
              <option key={j.id} value={j.id}>
                {j.label}
              </option>
            ))}
          </select>
        </div>

        {selectedJointId && (
          <div className="space-y-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono text-indigo-400 uppercase">
              {selectedJointId} ROTATION (DEG)
            </span>

            {['Pitch (X)', 'Yaw (Y)', 'Roll (Z)'].map((axisLabel, idx) => (
              <div key={axisLabel} className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400">{axisLabel}</span>
                  <span className="font-mono text-slate-200">{radToDeg(currentJointRot[idx])}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="5"
                  value={radToDeg(currentJointRot[idx])}
                  onChange={(e) => {
                    const deg = parseFloat(e.target.value);
                    const newRot = [...currentJointRot] as [number, number, number];
                    newRot[idx] = degToRad(deg);
                    updateJointRotation(selectedJointId, newRot);
                  }}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Skin & Material Aesthetics */}
      <div className="space-y-3 pt-2 border-t border-slate-800">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 my-0 flex items-center space-x-1.5">
          <Palette className="w-3.5 h-3.5 text-pink-400" />
          <span>Skin Tone & Surface</span>
        </h3>

        {/* Skin Presets */}
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono text-slate-400">SKIN PALETTE</span>
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
            {skinTonePresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => updateHumanBodyParams({ skinColor: preset.hex })}
                title={preset.name}
                className="w-6 h-6 rounded-full border border-slate-700 hover:scale-110 transition-transform shrink-0"
                style={{ backgroundColor: preset.hex }}
              />
            ))}
            <input
              type="color"
              value={humanParams.skinColor}
              onChange={(e) => updateHumanBodyParams({ skinColor: e.target.value })}
              className="w-6 h-6 rounded-full bg-transparent border-0 cursor-pointer shrink-0"
            />
          </div>
        </div>

        {/* Surface Finish */}
        <div className="space-y-1 bg-slate-900/40 p-2 rounded-xl border border-slate-800/80">
          <div className="flex justify-between text-xs">
            <span className="text-slate-300 text-[11px]">Skin Roughness</span>
            <span className="font-mono text-slate-400 text-[10px]">
              {humanParams.roughness.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={humanParams.roughness}
            onChange={(e) => updateHumanBodyParams({ roughness: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};
