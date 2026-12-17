import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Layers,
} from 'lucide-react';
import {
  HeroScene,
  type HeroCameraPreset,
  type HeroThemeMood,
} from './HeroScene';

const CAMERA_PRESETS: Array<{ id: HeroCameraPreset; label: string }> = [
  { id: 'showcase', label: 'Showcase' },
  { id: 'orbit', label: 'Orbit Top' },
  { id: 'core', label: 'Core Zoom' },
];

const THEME_MOODS: Array<{ id: HeroThemeMood; label: string; dotColor: string }> = [
  { id: 'violet', label: 'Violet', dotColor: '#8B5CF6' },
  { id: 'cyan', label: 'Cyan', dotColor: '#22D3EE' },
  { id: 'obsidian', label: 'Amber', dotColor: '#F59E0B' },
];

export function HeroSection() {
  const [cameraPreset, setCameraPreset] = useState<HeroCameraPreset>('showcase');
  const [exploded, setExploded] = useState(false);
  const [themeMood, setThemeMood] = useState<HeroThemeMood>('violet');
  const [dockOpen, setDockOpen] = useState(true);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#04050B] pt-16"
    >
      {/* Interactive 3D Three.js Universe */}
      <HeroScene
        cameraPreset={cameraPreset}
        exploded={exploded}
        themeMood={themeMood}
      />

      {/* Directional readability scrim (no backdrop-blur over WebGL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04050B]/90 via-[#04050B]/48 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#04050B] to-transparent"
      />

      {/* Semantic Foreground Layer */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-between px-6 py-14 md:py-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-cyan-300/90 uppercase">
            Computer Science Student · Developer · Open-Source Enthusiast
          </p>

          <h1 className="font-display text-5xl leading-[0.98] font-extrabold tracking-tight text-slate-50 text-balance sm:text-6xl lg:text-7xl">
            ARJUN SHARMA
          </h1>

          <p className="font-display mt-4 bg-gradient-to-r from-violet-300 via-slate-100 to-cyan-300 bg-clip-text text-lg font-semibold tracking-[0.14em] text-transparent sm:text-xl">
            BUILDING TODAY. EXPLORING TOMORROW.
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
            First-year Computer Science student at Bosscoder School of Technology, Bengaluru—crafting web experiences, exploring Java, Python, JavaScript, and AI, and growing through open source.
          </p>

          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-violet-500 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Compass className="h-4 w-4" />
              <span>Explore My Universe</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700/90 bg-[#0A0D1A]/90 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-cyan-400/60 hover:text-cyan-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>View My Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Collapsible 3D Scene Dock + Scroll Prompt */}
        <div className="pointer-events-auto mt-14 flex flex-col gap-4 border-t border-slate-800/70 pt-5 md:flex-row md:items-end md:justify-between">
          {/* Compact 3D Controls Dock (no backdrop-blur over WebGL) */}
          <div className="flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => setDockOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#0A0D1A]/95 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {dockOpen ? (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>Hide 3D Controls</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>Show 3D Controls</span>
                </>
              )}
            </button>

            {dockOpen && (
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800/90 bg-[#080B16]/95 px-3.5 py-2.5">
                {/* Camera Presets */}
                <div className="flex items-center gap-1">
                  {CAMERA_PRESETS.map((preset) => {
                    const active = cameraPreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setCameraPreset(preset.id)}
                        className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          active
                            ? 'bg-violet-600 text-white'
                            : 'text-slate-400 hover:text-slate-100'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <span aria-hidden="true" className="hidden h-4 w-[1px] bg-slate-800 sm:block" />

                {/* Exploded View Toggle */}
                <button
                  type="button"
                  onClick={() => setExploded((prev) => !prev)}
                  aria-pressed={exploded}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    exploded
                      ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                      : 'border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{exploded ? 'Assembled' : 'Explode Core'}</span>
                </button>

                <span aria-hidden="true" className="hidden h-4 w-[1px] bg-slate-800 sm:block" />

                {/* Lighting Mood Switcher */}
                <div className="flex items-center gap-1.5">
                  {THEME_MOODS.map((mood) => {
                    const active = themeMood === mood.id;
                    return (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => setThemeMood(mood.id)}
                        aria-pressed={active}
                        className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          active
                            ? 'bg-slate-800 text-slate-100'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: mood.dotColor }}
                        />
                        <span>{mood.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p className="text-xs text-slate-400">
              Drag 3D canvas to rotate
            </p>
            <button
              type="button"
              onClick={() => scrollTo('about')}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-slate-300 uppercase transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              <span>Scroll</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
