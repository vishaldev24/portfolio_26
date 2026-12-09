import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { StudioProject } from '../data/portfolioData';

const Group = 'group' as any;
const Mesh = 'mesh' as any;
const BoxGeometry = 'boxGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const AmbientLight = 'ambientLight' as any;
const DirectionalLight = 'directionalLight' as any;

interface ExhibitPlinthProps {
  project: StudioProject;
  position: [number, number, number];
  isSelected: boolean;
  onSelect: (project: StudioProject) => void;
}

const ExhibitPlinth: React.FC<ExhibitPlinthProps> = ({
  project,
  position,
  isSelected,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetY = hovered || isSelected ? position[1] + 0.25 : position[1];
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, Math.min(delta * 6, 1));
    groupRef.current.rotation.y += delta * (hovered ? 0.45 : 0.12);
  });

  return (
    <Group
      ref={groupRef}
      position={position}
      onPointerOver={(e: any) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e: any) => {
        e.stopPropagation();
        onSelect(project);
      }}
    >
      <Mesh>
        <BoxGeometry args={[1.65, 2.2, 0.14]} />
        <MeshStandardMaterial
          color={isSelected || hovered ? project.accentColor : '#1f2937'}
          roughness={0.35}
          metalness={0.45}
        />
      </Mesh>
      <Html position={[0, -1.45, 0.1]} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div className="px-2.5 py-1 rounded bg-charcoal-950/90 text-white border border-white/20 text-[10px] font-mono whitespace-nowrap shadow">
          {project.index} · {project.title}
        </div>
      </Html>
    </Group>
  );
};

interface SpatialGalleryProps {
  projects: StudioProject[];
  onSelectProject: (project: StudioProject) => void;
}

const SpatialGallery: React.FC<SpatialGalleryProps> = ({ projects, onSelectProject }) => {
  const [selectedId, setSelectedId] = useState<string>(projects[0]?.id ?? 'tarang');
  const activeProject = projects.find((p) => p.id === selectedId) ?? projects[0];

  const handleSelect = (p: StudioProject) => {
    setSelectedId(p.id);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <div className="lg:col-span-8 h-[420px] sm:h-[480px] rounded-2xl overflow-hidden border border-black/15 dark:border-white/15 bg-charcoal-950 relative">
        <div className="absolute top-3 left-4 z-10 px-2.5 py-1 rounded bg-black/70 text-white/80 text-[10px] font-mono uppercase tracking-wider border border-white/15 pointer-events-none">
          Interactive Spatial Exhibition · Drag to Orbit · Click Plinth
        </div>
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.8, 7.6], fov: 42 }}>
          <AmbientLight intensity={0.7} />
          <DirectionalLight position={[4, 6, 5]} intensity={1.35} />
          <DirectionalLight position={[-4, -2, -3]} intensity={0.45} color="#93c5fd" />
          <OrbitControls enablePan={false} minDistance={4.8} maxDistance={11} maxPolarAngle={Math.PI / 1.75} />
          {projects.slice(0, 5).map((proj, idx) => {
            const xOffset = (idx - 2) * 2.15;
            const zOffset = Math.abs(idx - 2) * -0.45;
            return (
              <ExhibitPlinth
                key={proj.id}
                project={proj}
                position={[xOffset, 0, zOffset]}
                isSelected={proj.id === selectedId}
                onSelect={handleSelect}
              />
            );
          })}
        </Canvas>
      </div>

      {/* Accessible Textual List & Active Plinth Details */}
      <div className="lg:col-span-4 studio-card p-6 bg-white dark:bg-charcoal-800 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-5">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
            Selected Plinth · {activeProject.index}
          </span>
          <h3 className="mt-1 studio-display text-2xl font-bold text-charcoal-900 dark:text-white">
            {activeProject.title}
          </h3>
          <p className="text-xs font-mono text-neutral-500 mt-1">{activeProject.category}</p>
          <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {activeProject.summary}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
            Keyboard Accessible Index
          </p>
          <div className="flex flex-wrap gap-1.5">
            {projects.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border transition-colors ${
                  p.id === selectedId
                    ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent'
                    : 'border-black/10 dark:border-white/15 text-neutral-600 dark:text-neutral-300 hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                {p.index} {p.title}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectProject(activeProject)}
          className="studio-btn w-full py-3 px-4 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 font-bold text-xs uppercase tracking-wider cursor-pointer"
        >
          Inspect {activeProject.title} Case Study →
        </button>
      </div>
    </div>
  );
};

export default SpatialGallery;
