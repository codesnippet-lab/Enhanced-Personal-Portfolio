import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GitBranch, GitCommit, GitPullRequest, RefreshCw } from 'lucide-react';
import { OPEN_SOURCE_TIMELINE, PR_WORKFLOW_STEPS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [GitBranch, GitCommit, GitPullRequest, RefreshCw];

export function OpenSourceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePrStep, setActivePrStep] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.oss-reveal', {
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

  const currentStep = PR_WORKFLOW_STEPS[activePrStep];
  const StepIcon = STEP_ICONS[activePrStep] ?? GitPullRequest;

  return (
    <section
      id="open-source"
      ref={sectionRef}
      className="relative border-t border-slate-800/60 bg-[#050711] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="oss-reveal max-w-3xl">
          <p className="text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
            04. Open Source
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl">
            OPEN SOURCE IS WHERE WE GROW.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Learning to read unfamiliar codebases, collaborate via GitHub pull requests, and contribute alongside communities like Social Winter of Code (SWoC) Season 7 and CodeBloom.
          </p>
        </div>

        <div className="oss-reveal mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Contribution Journey Timeline */}
          <div className="space-y-4 lg:col-span-7">
            {OPEN_SOURCE_TIMELINE.map((item, index) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-800/75 bg-[#080B16] p-6 transition-colors hover:border-slate-700"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-mono tabular-nums text-cyan-300">
                    0{index + 1} · {item.phase}
                  </span>
                  <span>{item.context}</span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-bold text-slate-50">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>

                <ul className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-800/70 pt-4 text-xs text-slate-400 sm:grid-cols-3">
                  {item.takeaways.map((point) => (
                    <li key={point} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Interactive Pull Request Workflow Explorer */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-violet-500/35 bg-[#0A0E1E] p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium tracking-wider text-violet-300 uppercase">
                  Pull Request Workflow
                </p>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  Step {currentStep.step} / 04
                </span>
              </div>

              <h3 className="font-display mt-3 text-xl font-bold text-slate-50">
                How I Collaborate on Real-World Codebases
              </h3>

              {/* Step selector tabs */}
              <div className="mt-6 grid grid-cols-4 gap-1.5 rounded-xl border border-slate-800 bg-[#050711] p-1">
                {PR_WORKFLOW_STEPS.map((s, idx) => {
                  const active = idx === activePrStep;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setActivePrStep(idx)}
                      className={`min-h-[36px] rounded-lg font-mono text-xs font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        active
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {s.step}
                    </button>
                  );
                })}
              </div>

              {/* Active PR Step Panel */}
              <div className="mt-6 rounded-xl border border-slate-800/80 bg-[#060914] p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <StepIcon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-base font-semibold text-slate-100">
                    {currentStep.title}
                  </h4>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {currentStep.summary}
                </p>

                <div className="mt-4 overflow-x-auto rounded-lg border border-slate-800 bg-[#030409] px-3.5 py-3">
                  <code className="font-mono text-xs text-cyan-300 whitespace-nowrap">
                    $ {currentStep.command}
                  </code>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() =>
                    setActivePrStep((prev) =>
                      prev === 0 ? PR_WORKFLOW_STEPS.length - 1 : prev - 1
                    )
                  }
                  className="min-h-[36px] px-2 font-medium text-slate-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                >
                  Previous step
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActivePrStep((prev) => (prev + 1) % PR_WORKFLOW_STEPS.length)
                  }
                  className="min-h-[36px] px-2 font-medium text-cyan-300 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                >
                  Next step
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
