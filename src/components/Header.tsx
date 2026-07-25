import React, { useRef } from 'react';
import { Box, Download, Upload, RotateCcw, Cuboid as CubeIcon } from 'lucide-react';
import { useSceneStore } from '../store/useSceneStore';

export const Header: React.FC = () => {
  const objects = useSceneStore((state) => state.objects);
  const selectedId = useSceneStore((state) => state.selectedId);
  const resetScene = useSceneStore((state) => state.resetScene);
  const exportScene = useSceneStore((state) => state.exportScene);
  const importScene = useSceneStore((state) => state.importScene);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedObj = objects.find((o) => o.id === selectedId);

  const handleExport = () => {
    const jsonStr = exportScene();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `3d-scene-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = evt.target?.result as string;
      if (content) {
        const success = importScene(content);
        if (!success) {
          alert('Failed to parse valid scene file.');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <header className="absolute top-0 left-0 right-0 h-14 z-20 px-4 flex items-center justify-between glass-panel border-b border-slate-800/80">
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <CubeIcon className="w-5 h-5 text-white animate-pulse" />
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-wider text-slate-100 uppercase my-0 leading-tight">
            3D Studio Manipulator
          </h1>
          <p className="text-[10px] text-indigo-400 font-mono tracking-normal">
            React Three Fiber • Tailwind CSS
          </p>
        </div>
      </div>

      <div className="hidden md:flex items-center space-x-4 bg-slate-900/60 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-800 text-xs text-slate-300">
        <div className="flex items-center space-x-1.5">
          <Box className="w-3.5 h-3.5 text-indigo-400" />
          <span>Objects: <strong className="text-white">{objects.length}</strong></span>
        </div>
        <span className="text-slate-700">|</span>
        <div className="truncate max-w-[140px]">
          Active: <span className="text-indigo-300 font-medium">{selectedObj ? selectedObj.name : 'None'}</span>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={handleExport}
          title="Export Scene JSON"
          className="glass-button text-xs font-medium px-3 py-1.5 rounded-lg flex items-center space-x-1.5 text-slate-200 hover:text-white"
        >
          <Download className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">Export</span>
        </button>

        <button
          onClick={handleImportClick}
          title="Import Scene JSON"
          className="glass-button text-xs font-medium px-3 py-1.5 rounded-lg flex items-center space-x-1.5 text-slate-200 hover:text-white"
        >
          <Upload className="w-3.5 h-3.5 text-purple-400" />
          <span className="hidden sm:inline">Import</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          onClick={resetScene}
          title="Reset Scene"
          className="glass-button text-xs font-medium px-3 py-1.5 rounded-lg flex items-center space-x-1.5 text-slate-300 hover:text-rose-400 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    </header>
  );
};
