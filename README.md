# 3D Studio & Human Model Manipulator

A high-performance, interactive 3D WebGL scene editor and human model posing suite built with **React**, **TypeScript**, **React Three Fiber**, **Three.js**, **Zustand**, and **Tailwind CSS v4**.

![3D Studio Manipulator Banner](src/assets/hero.png)

---

## Features

### 🧍 3D Human Model Customization & Posing
- **Interactive 3D Articulated Mannequin**: Built-in 3D anatomical mannequin with 15+ selectable joint markers (Head, Neck, Spine, Hips, Shoulders, Elbows, Wrists, Knees, Ankles).
- **Forward Kinematics (FK) Posing**: Select joints directly in the 3D viewport or from the Inspector to adjust angles in real-time.
- **Body Proportion Morphs**: Dynamic sliders for **Height**, **Shoulder Width**, **Chest / Torso Depth**, **Waist Ratio**, **Arm Length**, **Leg Length**, and **Head Size**.
- **Pose Presets**: One-click pose shortcuts (`T-Pose`, `Standing`, `Sitting`, `Running`, `Hero Pose`).
- **Skin & Aesthetic Controls**: Presets for natural skin tones (Fair, Warm Beige, Olive, Bronze, Deep Dark, Cyber Purple, Cyber Cyan) + custom Hex color picker and surface roughness controls.
- **External 3D Avatar Import**: Upload custom `.glb` / `.gltf` rigged human models directly into the studio.

### 📐 3D Scene Editing & Transform Gizmos
- **Interactive 3D Gizmos**: Direct 3D handles for **Translate** (`W`), **Rotate** (`E`), and **Scale** (`R`).
- **Coordinate Spaces**: Toggle between **World** and **Local** transform spaces.
- **Grid Snap**: Configurable position, rotation, and scale snapping.
- **Object Spawner**: Instantiate Cubes, Spheres, Cylinders, Tori, Cones, Polyhedra, and Human Mannequins.

### 🎨 Inspector Panel & Scene Tree Outliner
- **Scene Tree**: Complete object hierarchy outliner with inline renaming, lock toggles, visibility toggles, duplication, and deletion.
- **Mesh Inspector**: Numerical inputs and sliders for Position, Rotation (degrees), Scale, Base Color, Roughness, Metalness, Clearcoat, Glass Transmission, and Wireframe mode.
- **Environment & Stage**: HDR Environment map presets (`studio`, `city`, `sunset`, `night`, `forest`, `dawn`, `apartment`, `lobby`, `park`), customizable background color, contact shadows, and floor grid.

### 💾 Scene Export & Import
- Export complete scene states (objects, transforms, materials, human body morphs, and joint poses) as JSON.
- Import saved JSON scenes to restore your exact 3D workspace.

---

## 🎮 Viewport & Keyboard Controls

| Control / Action | Shortcut / Mouse Gesture |
| :--- | :--- |
| **Orbit Camera** | Left-Click + Drag on canvas |
| **Pan Camera** | Right-Click + Drag on canvas |
| **Zoom Camera** | Mouse Scroll Wheel / Pinch |
| **Translate Mode** | `W` Key |
| **Rotate Mode** | `E` Key |
| **Scale Mode** | `R` Key |
| **Delete Selection** | `Delete` or `Backspace` Key |
| **Deselect Object** | Click empty canvas background |

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **3D Graphics Engine**: [Three.js](https://threejs.org/)
- **React 3D Renderer**: [React Three Fiber (`@react-three/fiber`)](https://r3f.docs.pmnd.rs/)
- **3D Helpers & Gizmos**: [Drei (`@react-three/drei`)](https://github.com/pmndrs/drei)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Styling**: [Tailwind CSS v4 (`@tailwindcss/vite`)](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📁 Project Structure

```
3d-manipulator/
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Graphics & icons
│   ├── components/
│   │   ├── CanvasContainer.tsx  # R3F Canvas, OrbitControls, Stage, Environment & Shadows
│   │   ├── Header.tsx           # Top navigation bar with stats, export/import & reset
│   │   ├── HumanInspector.tsx   # Human body morph sliders, joint FK rotation controls & skin palette
│   │   ├── HumanMannequin.tsx   # Articulated 3D human body mesh with morph proportions
│   │   ├── LoadedHumanModel.tsx # GLTF/GLB human model loader
│   │   ├── ManipulableObject.tsx# 3D mesh renderer with embedded TransformControls gizmos
│   │   ├── Sidebar.tsx          # Inspector sidebar (Human, Mesh, Scene Tree, Stage)
│   │   └── Toolbar.tsx          # Floating tool dock for gizmo modes & object creation
│   ├── store/
│   │   └── useSceneStore.ts     # Central Zustand state store (objects, joints, body morphs)
│   ├── types/
│   │   └── scene.ts             # TypeScript types for shapes, materials, joints & morphs
│   ├── App.tsx                  # Main application layout & global hotkey listeners
│   ├── index.css                # Tailwind CSS v4 & custom glassmorphism styling
│   └── main.tsx                 # React entry point
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation
1. Clone or navigate to the repository:
   ```bash
   cd 3d-manipulator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Build for production:
   ```bash
   npm run build
   ```

---

## 📄 License

MIT License. Open source and free to use for personal or commercial projects.
