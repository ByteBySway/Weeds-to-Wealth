import React, { useState } from 'react';
import {
  FileText,
  ExternalLink,
  RefreshCw,
  Maximize2,
  Minimize2,
  Languages,
  CheckSquare,
  ShieldAlert,
  Globe,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CRISISLENS_URL = 'https://crisislens-ashen.vercel.app/';

export const CrisisLensModule: React.FC = () => {
  const { t } = useLanguage();
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Header Block */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 border border-emerald-400/90 bg-emerald-50/70 px-3 py-1 text-xs font-mono text-emerald-900 mb-4 font-semibold shadow-xs">
          <FileText className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span className="tracking-wider uppercase">{t.crisisLensBadge}</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-zinc-950 uppercase font-mono">
              {t.crisisLensTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 mt-2 leading-relaxed">
              {t.crisisLensSubtitle}
            </p>
          </div>

          <a
            href={CRISISLENS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-auto bg-zinc-950 hover:bg-zinc-800 text-white font-mono text-xs sm:text-sm font-bold px-5 py-3 border border-black inline-flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(4,120,87,1)] active:translate-x-[1px] active:translate-y-[1px] transition-all whitespace-nowrap shrink-0"
          >
            <span>{t.crisisLensOpenNewTab}</span>
            <ExternalLink className="w-4 h-4 text-emerald-400 shrink-0" />
          </a>
        </div>
      </div>

      {/* 3 Concise Capability Callouts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-zinc-300 p-5 shadow-[3px_3px_0px_0px_rgba(212,212,216,1)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-800">
              01. DOCUMENT INGESTION
            </span>
            <FileText className="w-4 h-4 text-emerald-700 shrink-0" />
          </div>
          <h3 className="font-mono font-bold text-zinc-950 text-sm mb-1">
            {t.crisisLensCap1Title}
          </h3>
          <p className="text-xs text-zinc-600 leading-relaxed">
            {t.crisisLensCap1Desc}
          </p>
        </div>

        <div className="bg-white border border-zinc-300 p-5 shadow-[3px_3px_0px_0px_rgba(212,212,216,1)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-800">
              02. PLAIN LANGUAGE
            </span>
            <Languages className="w-4 h-4 text-emerald-700 shrink-0" />
          </div>
          <h3 className="font-mono font-bold text-zinc-950 text-sm mb-1">
            {t.crisisLensCap2Title}
          </h3>
          <p className="text-xs text-zinc-600 leading-relaxed">
            {t.crisisLensCap2Desc}
          </p>
        </div>

        <div className="bg-white border border-zinc-300 p-5 shadow-[3px_3px_0px_0px_rgba(212,212,216,1)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-800">
              03. ACTIONABLE GUIDANCE
            </span>
            <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0" />
          </div>
          <h3 className="font-mono font-bold text-zinc-950 text-sm mb-1">
            {t.crisisLensCap3Title}
          </h3>
          <p className="text-xs text-zinc-600 leading-relaxed">
            {t.crisisLensCap3Desc}
          </p>
        </div>
      </div>

      {/* Interactive Embedded Workspace Container */}
      <div className="bg-white border-2 border-zinc-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        {/* Top Workspace Toolbar */}
        <div className="bg-zinc-950 text-zinc-100 px-4 py-3 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-zinc-400 hidden sm:inline">LIVE WORKSPACE:</span>
            <span className="text-emerald-400 font-bold truncate">
              crisislens-ashen.vercel.app
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="px-3 py-1.5 border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isExpanded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.crisisLensStandard}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.crisisLensExpand}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReload}
              className="px-3 py-1.5 border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{t.crisisLensReload}</span>
            </button>

            <a
              href={CRISISLENS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 border border-emerald-500 bg-emerald-700 hover:bg-emerald-600 text-white font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>{t.crisisLensOpenNewTab}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Embedded CrisisLens Viewport */}
        <div className="relative bg-zinc-50 w-full">
          {isLoading && (
            <div className="absolute inset-0 z-10 bg-zinc-50/95 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-full max-w-md border border-zinc-300 bg-white p-6 shadow-[4px_4px_0px_0px_rgba(212,212,216,1)]">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-4 h-4 border-2 border-emerald-700 border-t-transparent animate-spin" />
                  <span className="font-mono text-xs font-bold text-zinc-900 uppercase tracking-wider">
                    {t.crisisLensLoading}
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="h-3 bg-zinc-200 w-3/4 mx-auto animate-pulse" />
                  <div className="h-3 bg-zinc-100 w-full animate-pulse" />
                  <div className="h-3 bg-zinc-100 w-5/6 mx-auto animate-pulse" />
                </div>
              </div>
            </div>
          )}

          <iframe
            key={iframeKey}
            src={CRISISLENS_URL}
            title="CrisisLens Farmer Document & Letter Simplifier"
            onLoad={() => setIsLoading(false)}
            allow="camera; microphone; clipboard-read; clipboard-write"
            className={`w-full border-0 bg-white block transition-all duration-200 ${
              isExpanded ? 'min-h-[860px] h-[85vh]' : 'min-h-[680px] h-[72vh]'
            }`}
          />
        </div>

        {/* Helpful Browser / Camera Permission Fallback Bar */}
        <div className="bg-zinc-50 border-t border-zinc-300 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs text-zinc-700">
          <div className="flex items-start sm:items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
            <span>{t.crisisLensFallbackHint}</span>
          </div>
          <a
            href={CRISISLENS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-800 hover:text-emerald-950 font-bold underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>{t.crisisLensOpenNewTab}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
