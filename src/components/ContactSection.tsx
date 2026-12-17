import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Settings2,
} from 'lucide-react';
import { isPlaceholderUrl, type EditableLinks } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  links: EditableLinks;
  onOpenLinkSettings: (highlightKey?: keyof EditableLinks) => void;
}

export function ContactSection({ links, onOpenLinkSettings }: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, email address, and message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Portfolio Collaboration Inquiry',
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Unable to send message right now.');
      }

      setStatus('success');
      setFeedback(
        data.message || 'Thanks for reaching out! Your message has been received.'
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Unable to send message right now. Please try email directly.'
      );
    }
  };

  const handleChannelClick = (
    e: React.MouseEvent,
    url: string,
    key: keyof EditableLinks
  ) => {
    if (isPlaceholderUrl(url)) {
      e.preventDefault();
      onOpenLinkSettings(key);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative border-t border-slate-800/60 bg-[#04050B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="contact-reveal max-w-3xl">
          <p className="text-xs font-medium tracking-[0.2em] text-cyan-400 uppercase">
            07. Contact
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-50 text-balance sm:text-5xl">
            HAVE AN IDEA? LET&apos;S BUILD SOMETHING.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Always excited to connect, collaborate, learn, and build meaningful technology.
          </p>
        </div>

        <div className="contact-reveal mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={links.githubProfile}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => handleChannelClick(e, links.githubProfile, 'githubProfile')}
              className="group flex items-center justify-between rounded-2xl border border-slate-800/80 bg-[#080B16] p-5 transition-colors hover:border-violet-500/50"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0C1124] text-violet-300">
                  <Github className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-slate-100">
                    GitHub
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    {isPlaceholderUrl(links.githubProfile)
                      ? 'Placeholder link — click to edit'
                      : links.githubProfile}
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-cyan-300 whitespace-nowrap shrink-0">
                {isPlaceholderUrl(links.githubProfile) ? 'Edit' : 'Open'}
              </span>
            </a>

            <a
              href={links.linkedinProfile}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => handleChannelClick(e, links.linkedinProfile, 'linkedinProfile')}
              className="group flex items-center justify-between rounded-2xl border border-slate-800/80 bg-[#080B16] p-5 transition-colors hover:border-violet-500/50"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0C1124] text-cyan-300">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-slate-100">
                    LinkedIn
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    {isPlaceholderUrl(links.linkedinProfile)
                      ? 'Placeholder link — click to edit'
                      : links.linkedinProfile}
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-cyan-300 whitespace-nowrap shrink-0">
                {isPlaceholderUrl(links.linkedinProfile) ? 'Edit' : 'Open'}
              </span>
            </a>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-[#080B16] p-5">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0C1124] text-violet-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-slate-100">
                    Email
                  </p>
                  <a
                    href={`mailto:${links.emailAddress}`}
                    className="block truncate text-xs text-slate-400 hover:text-cyan-300"
                  >
                    {links.emailAddress}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 text-xs font-medium text-slate-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {copiedEmail ? (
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

            <button
              type="button"
              onClick={() => onOpenLinkSettings('githubProfile')}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span>Customize social &amp; project link placeholders</span>
            </button>
          </div>

          {/* Right: Working Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-800/80 bg-[#080B16] p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-300"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050711] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-300"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050711] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-slate-300"
              >
                Topic
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Open source, project collaboration, or hello"
                className="mt-2 w-full rounded-lg border border-slate-800 bg-[#050711] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building or exploring..."
                className="mt-2 w-full resize-y rounded-lg border border-slate-800 bg-[#050711] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/70 focus:outline-none"
              />
            </div>

            {feedback && (
              <p
                role="status"
                className={`mt-4 rounded-lg border px-4 py-3 text-xs font-medium ${
                  status === 'success'
                    ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200'
                    : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                }`}
              >
                {feedback}
              </p>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                Direct delivery via portfolio API
              </p>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-500 disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
