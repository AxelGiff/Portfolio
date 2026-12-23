import React from 'react';
import { SpotlightPreview } from '../../pageSpotlight.tsx';
import TextShine from '../../TextShine.tsx';
import { useTranslation } from 'react-i18next';

const PdfIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);

export default function LandingOrchestrator({ reportPdf }) {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-x-clip flex flex-col items-center justify-center text-center min-h-[75vh] pt-28 pb-20 sm:pb-28 px-4 w-full font-inter z-10">
      <div className="gradient-cnn z-[-10000] -top-1/4 w-full h-full opacity-30 pointer-events-none" />
      <SpotlightPreview fill="cyan" />

      <div className="text-gradient-primary1 text-sm sm:text-lg font-bold mt-4 text-center max-w-4xl mx-auto">
        2026 | {t('orchestrator.status')}
        <br />
        <TextShine text="Orchestrator" />
      </div>

      <p className="mt-6 max-w-2xl text-sm sm:text-base text-neutral-300 leading-relaxed">
        {t('orchestrator.tagline')}
      </p>

      <div className="mt-8 flex justify-center">
        <a
          href={reportPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-black px-6 py-3 min-h-[46px] text-sm font-semibold shadow-md transition hover:bg-neutral-200 active:scale-[0.98]"
        >
          <PdfIcon />
          <span>{t('orchestrator.viewPdf')}</span>
        </a>
      </div>
    </div>
  );
}
