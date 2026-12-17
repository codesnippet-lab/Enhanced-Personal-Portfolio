import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_DATA, type SkillCategory, type SkillItem } from '../data/portfolioData';
import { SkillsOrbital3D } from './SkillsOrbital3D';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Web Development',
  'Tools',
  'Interests',
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS_DATA[0].id);

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  const activeSkill: SkillItem =
    SKILLS_DATA.find((s) => s.id === selectedSkillId) ?? visibleSkills[0] ?? SKILLS_DATA[0];

  useEffect(() => {
    if (!visibleSkills.some((s) => s.id === selectedSkillId) && visibleSkills.length > 0) {
      setSelectedSkillId(visibleSkills[0].id);
    }
  }, [selectedCategory, selectedSkillId, visibleSkills]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectSkillFrom3D = (skill: SkillItem) => {
    setSelectedSkillId(skill.id);
    if (selectedCategory !== 'All' && skill.category !== selectedCategory) {
      setSelectedCategory('All');
    }
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative border-t border-slate-800/60 bg-[#050711] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="skills-reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
              02. Technical Arsenal
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl">
              TOOLS, LANGUAGES &amp; EXPLORATIONS
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Drag to orbit the 3D skill constellation or click any orbital node to inspect what I am actively building with and learning.
            </p>
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#0A0D1A] p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    active
                      ? 'bg-violet-600 text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-reveal mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive 3D Orbital Constellation */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800/75 bg-[#070A15] p-4 sm:p-5 lg:col-span-6">
            <SkillsOrbital3D
              selectedCategory={selectedCategory}
              selectedSkillId={activeSkill.id}
              onSelectSkill={handleSelectSkillFrom3D}
            />
            <p className="mt-2 text-xs text-slate-400">
              Drag to rotate in 3D · Click any node to inspect
            </p>
          </div>

          {/* Right: Futuristic Tech Panels + Active Skill Readout */}
          <div className="space-y-6 lg:col-span-6">
            {/* Active Skill Inspector Card */}
            <div className="rounded-2xl border border-violet-500/35 bg-[#0A0E1E] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span>{activeSkill.category}</span>
                <span className="text-cyan-300">{activeSkill.stage}</span>
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold text-slate-50">
                {activeSkill.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {activeSkill.summary}
              </p>

              <div className="mt-5 border-t border-slate-800/80 pt-4">
                <p className="text-xs font-medium text-slate-400">Key Areas of Focus</p>
                <p className="mt-1.5 text-sm font-medium text-slate-200">
                  {activeSkill.concepts.join(' · ')}
                </p>
              </div>
            </div>

            {/* Interactive Skill Grid */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {visibleSkills.map((skill) => {
                const isSelected = skill.id === activeSkill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isSelected
                        ? 'border-cyan-400/60 bg-[#0F172F] text-slate-50'
                        : 'border-slate-800/75 bg-[#080B16] text-slate-300 hover:border-slate-700 hover:text-slate-100'
                    }`}
                  >
                    <span className="font-display text-sm font-semibold truncate">
                      {skill.name}
                    </span>
                    <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                      {skill.stage}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
