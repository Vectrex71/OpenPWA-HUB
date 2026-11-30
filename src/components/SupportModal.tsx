import React, { useEffect } from 'react';
import { X, Heart, Coffee, ExternalLink } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/hj_wuethrich';

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/35 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="support-modal-title"
        className="relative z-10 w-full max-w-lg rounded-3xl neu-flat p-6 space-y-5"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-300/40 pb-4">
          <h2
            id="support-modal-title"
            className="text-sm font-extrabold uppercase tracking-wider text-slate-800"
          >
            Support OpenPWA Hub
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close support dialog"
            className="flex h-7 w-7 items-center justify-center rounded-xl neu-button text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mission Card */}
        <div className="rounded-2xl neu-inset p-4 sm:p-5 space-y-3 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-800">
            <Heart className="h-4 w-4 text-rose-500 stroke-[2.2] shrink-0" />
            <span>100% Free, Open-Source &amp; Open-Hearted</span>
          </div>

          <p className="font-normal">
            OpenPWA Hub has no paywalls, no subscriptions, no accounts, and no tracking. Every
            feature — from the curated Progressive Web App catalog and live previews to
            community-driven GitHub submissions — is free to use for everyone.
          </p>

          <p className="font-normal">
            If OpenPWA Hub helps you discover great web apps or saves you time, a completely
            voluntary coffee or tip helps fuel ongoing curation, development, and future updates.
          </p>
        </div>

        {/* Buy Me a Coffee Card Link */}
        <a
          href={BUY_ME_A_COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 rounded-2xl neu-button p-4 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400 shadow-inner">
              <Coffee className="h-5 w-5 stroke-[2.2]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-slate-900 group-hover:text-sky-700 transition-colors">
                Buy Me a Coffee
              </div>
              <div className="text-xs font-mono font-semibold text-sky-600 truncate">
                buymeacoffee.com/hj_wuethrich
              </div>
            </div>
          </div>

          <ExternalLink className="h-4 w-4 text-sky-600 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-300/40">
          <p className="text-[11px] font-medium text-slate-500">
            Thank you for supporting the open web with OpenPWA Hub.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl neu-button px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 transition-colors cursor-pointer shrink-0 self-end sm:self-auto"
          >
            Back to Hub
          </button>
        </div>
      </div>
    </div>
  );
};
