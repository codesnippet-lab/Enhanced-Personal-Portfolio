import { useEffect, useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import { DEFAULT_EDITABLE_LINKS, type EditableLinks } from '../data/portfolioData';

interface LinkSettingsModalProps {
  open: boolean;
  links: EditableLinks;
  highlightKey?: keyof EditableLinks;
  onClose: () => void;
  onSave: (nextLinks: EditableLinks) => void;
}

const FIELD_META: Array<{ key: keyof EditableLinks; label: string; type?: string }> = [
  { key: 'githubProfile', label: 'GitHub Profile URL' },
  { key: 'linkedinProfile', label: 'LinkedIn Profile URL' },
  { key: 'emailAddress', label: 'Contact Email Address', type: 'email' },
  { key: 'invoicePilotGithub', label: 'InvoicePilot AI — GitHub URL' },
  { key: 'invoicePilotDemo', label: 'InvoicePilot AI — Live Demo URL' },
  { key: 'phantomCodeGithub', label: 'PhantomCode — GitHub URL' },
  { key: 'phantomCodeDemo', label: 'PhantomCode — Live Demo URL' },
  { key: 'teamPortfolioGithub', label: 'College Team Portfolio — GitHub URL' },
  { key: 'teamPortfolioDemo', label: 'College Team Portfolio — Live Demo URL' },
  { key: 'codeBloomGithub', label: 'CodeBloom — GitHub URL' },
  { key: 'codeBloomDemo', label: 'CodeBloom — Live Demo URL' },
];

export function LinkSettingsModal({
  open,
  links,
  highlightKey,
  onClose,
  onSave,
}: LinkSettingsModalProps) {
  const [draft, setDraft] = useState<EditableLinks>(links);

  useEffect(() => {
    if (open) setDraft(links);
  }, [open, links]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="link-settings-title"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0A0D1A] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close link settings"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <h3 id="link-settings-title" className="font-display text-2xl font-bold text-slate-50">
          Editable Link Placeholders
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          Replace placeholder URLs with your actual GitHub, LinkedIn, Email, and project demo links. Changes are saved in your browser.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {FIELD_META.map((field) => {
            const isHighlighted = highlightKey === field.key;
            return (
              <div key={field.key}>
                <label
                  htmlFor={`link-${field.key}`}
                  className={`block text-xs font-medium ${
                    isHighlighted ? 'text-cyan-300' : 'text-slate-300'
                  }`}
                >
                  {field.label}
                </label>
                <input
                  id={`link-${field.key}`}
                  type={field.type || 'url'}
                  value={draft[field.key]}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, [field.key]: e.target.value }))
                  }
                  className={`mt-1.5 w-full rounded-lg border bg-[#050711] px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none ${
                    isHighlighted
                      ? 'border-cyan-400'
                      : 'border-slate-800 focus:border-violet-400'
                  }`}
                />
              </div>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={() => setDraft(DEFAULT_EDITABLE_LINKS)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="submit"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-violet-600 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Links</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
