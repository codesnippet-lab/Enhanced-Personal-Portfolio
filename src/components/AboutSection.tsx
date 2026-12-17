import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { JOURNEY_CHAPTERS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeChapterId, setActiveChapterId] = useState(JOURNEY_CHAPTERS[0].id);

  const activeChapter =
    JOURNEY_CHAPTERS.find((c) => c.id === activeChapterId) ?? JOURNEY_CHAPTERS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.7,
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-slate-800/60 bg-[#04050B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="about-reveal mb-14 max-w-3xl">
          <p className="text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
            01. About Me
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl">
            BEYOND THE CODE
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Narrative Bio & Active Chapter Spotlight */}
          <div className="about-reveal space-y-8 lg:col-span-5">
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              <p>
                I am a first-year computer science student at{' '}
                <span className="font-medium text-slate-100">
                  Bosscoder School of Technology, Bengaluru
                </span>
                , passionate about programming, technology, problem-solving, and building meaningful digital experiences.
              </p>
              <p>
                I am exploring{' '}
                <span className="font-medium text-slate-100">
                  Java, Python, JavaScript, web development, and artificial intelligence
                </span>{' '}
                while continuously improving my development skills through projects, coding challenges, and open-source contributions.
              </p>
              <p className="text-slate-200">
                My goal is to become a skilled software developer who builds technology that solves real-world problems.
              </p>
            </div>

            {/* Active Chapter Detail Panel */}
            <div className="rounded-xl border border-slate-800/80 bg-[#0A0D1A] p-6">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono tabular-nums text-cyan-300">
                  Chapter {activeChapter.index} / 06
                </span>
                <span>{activeChapter.subtitle}</span>
              </div>

              <h3 className="font-display mt-3 text-xl font-semibold text-slate-50">
                {activeChapter.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {activeChapter.description}
              </p>

              <p className="mt-4 border-t border-slate-800/70 pt-3.5 text-xs font-medium text-violet-300">
                {activeChapter.focus}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Storytelling Timeline */}
          <div className="about-reveal lg:col-span-7">
            <div className="relative space-y-3">
              {JOURNEY_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === activeChapterId;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveChapterId(chapter.id)}
                    className={`group flex w-full items-start justify-between gap-4 rounded-xl border p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? 'border-violet-500/60 bg-[#0F1429]'
                        : 'border-slate-800/70 bg-[#080B16] hover:border-slate-700 hover:bg-[#0B0F1F]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`font-mono mt-0.5 text-sm font-semibold tabular-nums transition-colors ${
                          isActive ? 'text-cyan-300' : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      >
                        {chapter.index}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-slate-100">
                          {chapter.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {chapter.subtitle}
                        </p>
                      </div>
                    </div>

                    <ArrowRight
                      className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                        isActive
                          ? 'translate-x-0.5 text-cyan-300'
                          : 'text-slate-600 group-hover:translate-x-0.5 group-hover:text-slate-400'
                      }`}
                    />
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
