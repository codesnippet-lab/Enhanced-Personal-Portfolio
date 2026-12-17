import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, Terminal } from 'lucide-react';
import { CODING_TRACKS, JAVA_DSA_SNIPPETS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function CodingJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSnippetId, setActiveSnippetId] = useState(JAVA_DSA_SNIPPETS[0].id);
  const [copied, setCopied] = useState(false);

  const activeSnippet =
    JAVA_DSA_SNIPPETS.find((s) => s.id === activeSnippetId) ?? JAVA_DSA_SNIPPETS[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.coding-reveal', {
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="coding-journey"
      ref={sectionRef}
      className="relative border-t border-slate-800/60 bg-[#04050B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="coding-reveal max-w-3xl">
          <p className="text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
            05. Coding Journey
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl">
            ONE PROBLEM AT A TIME.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Building lasting algorithmic intuition through daily Java problem solving, Data Structures and Algorithms, LeetCode practice, and Codeforces exploration.
          </p>
        </div>

        <div className="coding-reveal mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Practice Tracks */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {CODING_TRACKS.map((track, idx) => (
              <div
                key={track.title}
                className="rounded-xl border border-slate-800/75 bg-[#080B16] p-5 transition-colors hover:border-slate-700"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono tabular-nums text-cyan-300">0{idx + 1}</span>
                  <span>{track.focus}</span>
                </div>
                <h3 className="font-display mt-2 text-lg font-bold text-slate-50">
                  {track.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {track.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Interactive Futuristic Java Terminal */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#070A15] lg:col-span-7">
            {/* Terminal Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#0B1021] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4 w-4 text-cyan-300" />
                <span className="font-mono text-xs font-medium text-slate-200">
                  {activeSnippet.filename}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {JAVA_DSA_SNIPPETS.map((snippet) => {
                  const active = snippet.id === activeSnippet.id;
                  return (
                    <button
                      key={snippet.id}
                      type="button"
                      onClick={() => setActiveSnippetId(snippet.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        active
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                      }`}
                    >
                      {snippet.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Metadata strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/60 px-5 py-2.5 text-xs text-slate-400">
              <span>{activeSnippet.topic}</span>
              <div className="flex items-center gap-4">
                <span className="font-mono tabular-nums text-violet-300">
                  {activeSnippet.complexity}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-cyan-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Code View */}
            <div className="flex-1 overflow-x-auto p-5">
              <pre className="font-mono text-[13px] leading-relaxed text-slate-200">
                <code>{activeSnippet.code}</code>
              </pre>
            </div>

            {/* Engineering Note */}
            <div className="border-t border-slate-800/70 bg-[#090D1C] px-5 py-3.5 text-xs leading-relaxed text-slate-400">
              <span className="font-medium text-cyan-300">Study Note: </span>
              {activeSnippet.notes}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
