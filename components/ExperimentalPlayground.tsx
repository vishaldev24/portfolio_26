import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

const ExperimentalPlayground: React.FC = () => {
  const { a11y } = useStudio();
  const [kineticWeight, setKineticWeight] = useState(700);
  const [kineticSpacing, setKineticSpacing] = useState(-0.02);
  const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
  const [layoutCols, setLayoutCols] = useState<1 | 2 | 3>(3);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [morphRadius, setMorphRadius] = useState(24);
  const magRef = useRef<HTMLDivElement>(null);

  const handleResetAll = () => {
    setKineticWeight(700);
    setKineticSpacing(-0.02);
    setMagneticPos({ x: 0, y: 0 });
    setLayoutCols(3);
    setTilt({ rx: 0, ry: 0 });
    setSpot({ x: 50, y: 50 });
    setMorphRadius(24);
  };

  return (
    <section
      id="experiments"
      className="w-full py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-paper-100 dark:bg-charcoal-950 border-b border-black/10 dark:border-white/10 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-black/10 dark:border-white/10">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] studio-accent-text block mb-2">
              Interaction Studies · Controlled Sandbox
            </span>
            <h2 className="studio-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 dark:text-white tracking-tight">
              The Playground.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Six focused micro-interaction experiments demonstrating motion timing, spatial feedback, layout transitions, and pointer responsiveness—each independently resettable.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-black/15 dark:border-white/15 text-xs font-mono uppercase tracking-wider text-charcoal-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 self-start cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Playground</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Kinetic Typography */}
          <div className="studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                01 · Kinetic Typography
              </span>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Tests expressive display pacing without compromising legibility.
              </p>
            </div>
            <div className="py-4 text-center border-y border-black/5 dark:border-white/10">
              <p
                style={{
                  fontWeight: kineticWeight,
                  letterSpacing: `${kineticSpacing}em`,
                }}
                className="text-3xl text-charcoal-900 dark:text-white transition-all duration-150"
              >
                Intentionality
              </p>
            </div>
            <div className="space-y-2 text-xs">
              <input
                type="range"
                min="300"
                max="800"
                step="100"
                value={kineticWeight}
                onChange={(e) => setKineticWeight(Number(e.target.value))}
                aria-label="Kinetic weight"
                className="w-full accent-blue-600"
              />
              <input
                type="range"
                min="-0.06"
                max="0.16"
                step="0.02"
                value={kineticSpacing}
                onChange={(e) => setKineticSpacing(Number(e.target.value))}
                aria-label="Kinetic letter spacing"
                className="w-full accent-blue-600"
              />
            </div>
          </div>

          {/* 2. Magnetic Pointer Element */}
          <div className="studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                02 · Magnetic Detent
              </span>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Subtle pointer attraction signals high-priority interactive targets.
              </p>
            </div>
            <div
              ref={magRef}
              onMouseMove={(e) => {
                if (a11y.reducedMotion || !magRef.current) return;
                const rect = magRef.current.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
                const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
                setMagneticPos({ x: dx, y: dy });
              }}
              onMouseLeave={() => setMagneticPos({ x: 0, y: 0 })}
              className="h-28 flex items-center justify-center border-y border-black/5 dark:border-white/10"
            >
              <motion.button
                type="button"
                data-cursor="play"
                animate={{ x: magneticPos.x, y: magneticPos.y }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="studio-btn px-5 py-2.5 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Hover Target
              </motion.button>
            </div>
            <button
              type="button"
              onClick={() => setMagneticPos({ x: 0, y: 0 })}
              className="text-[11px] font-mono text-neutral-500 hover:text-charcoal-900 dark:hover:text-white text-left cursor-pointer"
            >
              Reset detent
            </button>
          </div>

          {/* 3. Fluid Layout Transitions */}
          <div className="studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                03 · Fluid Shared Layout
              </span>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Preserves spatial continuity when switching grid density.
              </p>
            </div>
            <div
              className={`grid gap-2 py-2 ${
                layoutCols === 1 ? 'grid-cols-1' : layoutCols === 2 ? 'grid-cols-2' : 'grid-cols-3'
              }`}
            >
              {[1, 2, 3].map((n) => (
                <motion.div
                  key={n}
                  layout
                  transition={{ duration: 0.3 }}
                  className="h-12 rounded-lg bg-blue-600/15 border border-blue-600/30 flex items-center justify-center font-mono text-xs font-bold text-blue-700 dark:text-blue-300"
                >
                  0{n}
                </motion.div>
              ))}
            </div>
            <div className="flex gap-1.5">
              {([1, 2, 3] as const).map((cols) => (
                <button
                  key={cols}
                  type="button"
                  onClick={() => setLayoutCols(cols)}
                  className={`flex-1 py-1 rounded text-xs font-mono border cursor-pointer ${
                    layoutCols === cols
                      ? 'bg-charcoal-900 text-white dark:bg-white dark:text-charcoal-950 border-transparent'
                      : 'border-black/10 dark:border-white/15 text-neutral-500'
                  }`}
                >
                  {cols} Col
                </button>
              ))}
            </div>
          </div>

          {/* 4. Perspective Depth Stack */}
          <div className="studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                04 · Controlled Perspective Tilt
              </span>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Clamped axis tilt creates physical depth without disorienting text.
              </p>
            </div>
            <div
              style={{ perspective: '900px' }}
              onMouseMove={(e) => {
                if (a11y.reducedMotion) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                setTilt({ rx: -py * 16, ry: px * 16 });
              }}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              className="py-4 flex justify-center"
            >
              <div
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 180ms ease-out',
                }}
                className="w-full h-24 rounded-xl bg-gradient-to-br from-charcoal-900 to-charcoal-700 text-white p-4 flex items-center justify-between border border-white/15 shadow-lg"
              >
                <span className="font-mono text-xs">Layered Token Plane</span>
                <span className="text-[10px] font-mono text-blue-300">
                  {Math.round(tilt.rx)}° / {Math.round(tilt.ry)}°
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTilt({ rx: 0, ry: 0 })}
              className="text-[11px] font-mono text-neutral-500 hover:text-charcoal-900 dark:hover:text-white text-left cursor-pointer"
            >
              Reset angle
            </button>
          </div>

          {/* 5. Cursor Spotlight Surface */}
          <div className="studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                05 · Cursor-Responsive Surface
              </span>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Reveals contextual coordinates smoothly under pointer tracking.
              </p>
            </div>
            <div
              data-cursor="explore"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setSpot({
                  x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
                  y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
                });
              }}
              style={{
                background: `radial-gradient(140px circle at ${spot.x}% ${spot.y}%, rgba(37, 99, 235, 0.25), transparent 70%)`,
              }}
              className="h-24 rounded-xl border border-black/10 dark:border-white/15 flex items-center justify-center font-mono text-xs text-charcoal-900 dark:text-white"
            >
              Focus Field: {spot.x}% · {spot.y}%
            </div>
            <button
              type="button"
              onClick={() => setSpot({ x: 50, y: 50 })}
              className="text-[11px] font-mono text-neutral-500 hover:text-charcoal-900 dark:hover:text-white text-left cursor-pointer"
            >
              Center spotlight
            </button>
          </div>

          {/* 6. Morphing Geometry */}
          <div className="studio-card p-6 bg-white dark:bg-charcoal-900 border border-black/10 dark:border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                06 · Border-Radius Morph
              </span>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Explores how corner geometry shifts brand tone from strict to soft.
              </p>
            </div>
            <div className="flex items-center justify-center py-2">
              <div
                style={{ borderRadius: `${morphRadius}px` }}
                className="w-24 h-20 bg-charcoal-900 dark:bg-white text-white dark:text-charcoal-950 flex items-center justify-center font-mono text-xs font-bold transition-[border-radius] duration-200"
              >
                {morphRadius}px
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="48"
              value={morphRadius}
              onChange={(e) => setMorphRadius(Number(e.target.value))}
              aria-label="Corner radius morph slider"
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperimentalPlayground;
