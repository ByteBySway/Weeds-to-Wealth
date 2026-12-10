import React from 'react';
import { BarChart3, Microscope, FileText, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenReport: (type: 'csv' | 'hussain') => void;
  onOpenIksMatrix?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReport, onOpenIksMatrix }) => {
  const { t } = useLanguage();
  return (
    <footer className="w-full border-t border-zinc-300 bg-white">
      {/* 3 Sharp Outline Buttons Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <h3 className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-bold mb-4">
          OPEN-SCIENCE VERIFICATION REPOSITORY
        </h3>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {onOpenIksMatrix && (
            <button
              onClick={onOpenIksMatrix}
              className="border-2 border-amber-600 bg-amber-50 px-4 py-2.5 hover:bg-amber-100 flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-950 shadow-[3px_3px_0px_0px_rgba(217,119,6,1)] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer font-mono"
            >
              <span>📜 View IKS & Academic Citations Matrix</span>
            </button>
          )}

          <button
            onClick={() => onOpenReport('csv')}
            className="border border-zinc-400 bg-white px-4 py-2.5 hover:bg-zinc-100 flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-800 shadow-[2px_2px_0px_0px_rgba(161,161,170,1)] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer"
          >
            <BarChart3 className="w-4 h-4 text-zinc-700" />
            <span>📊 View 30-Day Biomass Dataset (CSV)</span>
          </button>

          <button
            onClick={() => onOpenReport('hussain')}
            className="border border-zinc-400 bg-white px-4 py-2.5 hover:bg-zinc-100 flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-800 shadow-[2px_2px_0px_0px_rgba(161,161,170,1)] active:translate-x-[1px] active:translate-y-[1px] transition-all cursor-pointer"
          >
            <Microscope className="w-4 h-4 text-zinc-700" />
            <span>🔬 View Hussain et al. (2017) Toxicity Validation</span>
          </button>

          <a
            href="https://crisislens-ashen.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-emerald-700 bg-emerald-50 px-4 py-2.5 hover:bg-emerald-100 flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-950 shadow-[2px_2px_0px_0px_rgba(4,120,87,0.6)] active:translate-x-[1px] active:translate-y-[1px] transition-all whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{t.crisisLensFooterBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          </a>
        </div>

        <div className="mt-8 pt-4 border-t border-zinc-200 text-xs font-mono text-zinc-600">
          Vrikshayurveda Kunapajala Biorefinery | Indigenous Knowledge Systems (IKS) | Western Odisha
        </div>
      </div>

      {/* Persistent Brutalist Telemetry Bar */}
      <div className="border-t border-zinc-300 bg-zinc-50 px-4 sm:px-6 py-3 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-zinc-600 gap-2">
        <div className="flex items-center gap-3">
          <span className="text-zinc-900 font-bold">WEEDS TO WEALTH</span>
          <span>|</span>
          <span>Vrikshayurveda Circular Agritech Initiative</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-emerald-700 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
            Bio-reactor System Active
          </span>
          <span className="text-zinc-400 hidden sm:inline">Zero Synthetic Runoff Initiative</span>
        </div>
      </div>
    </footer>
  );
};
