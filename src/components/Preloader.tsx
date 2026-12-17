import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(onComplete, 120);
      return () => window.clearTimeout(t);
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.min(18, Math.max(8, Math.round((100 - current) * 0.28)));
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        window.setTimeout(() => {
          setExiting(true);
          window.setTimeout(onComplete, 480);
        }, 160);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04050B] transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 pointer-events-none scale-[1.03]' : 'opacity-100'
      }`}
      aria-hidden={exiting}
    >
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative flex h-24 w-24 items-center justify-center">
          <svg
            viewBox="0 0 96 96"
            className="h-24 w-24"
            aria-label="Arjun Sharma monogram"
          >
            <polygon
              points="48,4 88,26 88,70 48,92 8,70 8,26"
              fill="none"
              stroke="rgba(139, 92, 246, 0.3)"
              strokeWidth="1.25"
            />
            <polygon
              points="48,10 82,29 82,67 48,86 14,67 14,29"
              fill="none"
              stroke="url(#asGrad)"
              strokeWidth="1.5"
              strokeDasharray="240"
              strokeDashoffset={240 - (240 * progress) / 100}
              style={{ transition: 'stroke-dashoffset 80ms linear' }}
            />
            <defs>
              <linearGradient id="asGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>
          <span className="font-display absolute text-2xl font-bold tracking-wider text-slate-50">
            AS
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="font-display text-xs font-medium tracking-[0.28em] text-slate-300 uppercase">
            Arjun Sharma
          </p>
          <div className="h-[2px] w-36 overflow-hidden rounded-full bg-slate-800/80">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-[11px] tabular-nums text-slate-500">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
