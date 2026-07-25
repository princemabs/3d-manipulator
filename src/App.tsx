import React, { useEffect } from 'react';
import { CanvasContainer } from './components/CanvasContainer';
import { Header } from './components/Header';
import { Toolbar } from './components/Toolbar';
import { Sidebar } from './components/Sidebar';
import { useSceneStore } from './store/useSceneStore';

export const App: React.FC = () => {
  const setTransformMode = useSceneStore((state) => state.setTransformMode);
  const selectedId = useSceneStore((state) => state.selectedId);
  const removeObject = useSceneStore((state) => state.removeObject);

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore when typing inside input fields
      const target = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'w' || e.key === 'W') {
        setTransformMode('translate');
      } else if (e.key === 'e' || e.key === 'E') {
        setTransformMode('rotate');
      } else if (e.key === 'r' || e.key === 'R') {
        setTransformMode('scale');
      } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        removeObject(selectedId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setTransformMode, selectedId, removeObject]);

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none bg-slate-950 font-sans text-slate-100">
      {/* Top Header Navigation */}
      <Header />

      {/* Floating Left Toolbar */}
      <Toolbar />

      {/* Main 3D Viewport Canvas */}
      <main className="w-full h-full">
        <CanvasContainer />
      </main>

      {/* Floating Right Inspector Sidebar */}
      <Sidebar />

      {/* Bottom Hint Footer */}
      <footer className="absolute bottom-3 left-4 z-10 hidden md:flex items-center space-x-3 text-[11px] text-slate-400 bg-slate-900/60 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-800/80">
        <span className="flex items-center space-x-1">
          <kbd className="px-1 bg-slate-800 border border-slate-700 rounded text-[10px]">L-Click</kbd> Select / Orbit
        </span>
        <span>•</span>
        <span className="flex items-center space-x-1">
          <kbd className="px-1 bg-slate-800 border border-slate-700 rounded text-[10px]">R-Click</kbd> Pan
        </span>
        <span>•</span>
        <span className="flex items-center space-x-1">
          <kbd className="px-1 bg-slate-800 border border-slate-700 rounded text-[10px]">Scroll</kbd> Zoom
        </span>
        <span>•</span>
        <span className="flex items-center space-x-1">
          <kbd className="px-1 bg-slate-800 border border-slate-700 rounded text-[10px]">W / E / R</kbd> Gizmo Modes
        </span>
      </footer>
    </div>
  );
};

export default App;
