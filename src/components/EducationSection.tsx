import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.edu-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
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
      id="education"
      ref={sectionRef}
      className="relative border-t border-slate-800/60 bg-[#050711] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="edu-reveal max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
            06. Education
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl">
            ACADEMIC FOUNDATION
          </h2>
        </div>

        <div className="edu-reveal relative mt-12 space-y-6">
          {/* Vertical architectural rail on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-5 hidden w-[1px] bg-gradient-to-b from-cyan-400/60 via-violet-500/40 to-transparent md:block"
          />

          {EDUCATION_TIMELINE.map((edu, index) => (
            <div key={edu.id} className="relative md:pl-14">
              {/* Node marker */}
              <div
                aria-hidden="true"
                className={`absolute top-7 left-3 hidden h-4 w-4 rounded-full border-2 md:block ${
                  index === 0
                    ? 'border-cyan-400 bg-[#050711]'
                    : 'border-violet-400/70 bg-[#050711]'
                }`}
              />

              <div className="rounded-2xl border border-slate-800/80 bg-[#080B16] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                  <span className="font-mono text-cyan-300">{edu.period}</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-violet-300" />
                    <span>{edu.location}</span>
                  </span>
                </div>

                <div className="mt-3 flex items-start gap-3">
                  <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-violet-400" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-50 sm:text-2xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-violet-300">
                      {edu.program}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {edu.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-800/70 pt-4 text-xs text-slate-400">
                  {edu.highlights.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
