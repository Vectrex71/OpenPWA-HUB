import React from 'react';
import { Github, Heart } from 'lucide-react';
import { resolveAssetUrl } from '../utils/config';

interface FooterProps {
  onOpenSubmit: () => void;
  onOpenSupport: () => void;
}

const GITHUB_REPO_URL = 'https://github.com/Vectrex71/OpenPWA-HUB';

export const Footer: React.FC<FooterProps> = ({
  onOpenSubmit,
  onOpenSupport,
}) => {
  const synLabsLogoSrc = resolveAssetUrl('/assets/aistudio/SynLabsLogo_abed967b.png');

  return (
    <footer className="mt-20 border-t border-white/60 bg-[#e6ecf4] py-12 text-xs text-slate-500 shadow-[0_-4px_16px_rgba(184,196,214,0.3)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <div className="text-base font-extrabold text-slate-800">
              OpenPWA <span className="text-sky-600 font-black">Hub</span>
            </div>
            <p className="text-slate-600 text-xs font-normal">
              A 100% static, open-source directory for high-quality Progressive Web Apps crafted with soft neumorphism.
              Engineered for GitHub Pages with zero tracking, cookies, or backend servers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-slate-600 font-semibold">
            <button
              type="button"
              onClick={onOpenSubmit}
              className="neu-button px-3 py-1.5 rounded-xl hover:text-sky-700 transition-colors cursor-pointer"
            >
              + Submit PWA
            </button>
            <button
              type="button"
              onClick={onOpenSupport}
              className="neu-button flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-rose-600 hover:text-rose-700 transition-colors cursor-pointer"
              title="Support OpenPWA Hub"
              aria-label="Support OpenPWA Hub"
            >
              <Heart className="h-3.5 w-3.5 fill-rose-500/20 text-rose-500 stroke-[2.3]" />
              <span>Support</span>
            </button>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-button flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:text-slate-900 transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://hj-wuethrich.cv"
              target="_blank"
              rel="noopener noreferrer"
              className="neu-button flex items-center px-3 py-1.5 rounded-xl transition-all hover:text-slate-900 active:scale-95 cursor-pointer"
              title="Visit hj-wuethrich.cv"
              aria-label="SynLabs — Visit hj-wuethrich.cv"
            >
              <img
                src={synLabsLogoSrc}
                alt="SynLabs"
                className="h-4 w-[70px] object-fill rounded-[2px]"
              />
            </a>
          </div>
        </div>

        {/* Bottom line: Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-300/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 font-medium">
          <div>
            © {new Date().getFullYear()} OpenPWA Hub · MIT License · Soft Neumorphic Edition.
          </div>
        </div>
      </div>
    </footer>
  );
};
