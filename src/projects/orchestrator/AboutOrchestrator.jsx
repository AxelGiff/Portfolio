import React from 'react';
import { useTranslation } from 'react-i18next';
import grafanaDashboardImg from './images/grafana-dashboard.webp';
import prometheusTargetsImg from './images/prometheus-targets.webp';
import kubectlPodsImg from './images/kubectl-pods.webp';

const sectionKeys = ['overview', 'cicd', 'gitops', 'enterprise'];

const featureKeys = [
  'database',
  'dockerHelm',
  'ciTrivy',
  'argocd',
  'monitoring',
  'resilience',
];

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

export default function AboutOrchestrator({ reportPdf }) {
  const { t } = useTranslation();

  return (
    <section id="about-container" className="w-full relative overflow-x-clip">
      <h1 className="about-title text-white text-3xl sm:text-4xl lg:text-5xl block text-center mt-16 sm:mt-24 mb-12 sm:mb-16 px-4">
        {t('Zoom-in')}
      </h1>

      <div className="relative max-w-4xl mx-auto px-6">
        <div className="gradient-qualabout z-[-10000] right-1/4 -top-1/8 w-1/2 h-full opacity-30 pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {sectionKeys.map((key) => (
            <div key={key}>
              <h2 className="text-lg font-semibold text-white mb-2.5">
                {t(`orchestrator.${key}.title`)}
              </h2>
              <p className="text-[15px] text-neutral-300 leading-relaxed">
                {t(`orchestrator.${key}.description`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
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

      {/* Decorative glow */}
      <img
        alt=""
        aria-hidden="true"
        loading="lazy"
        width="500"
        height="500"
        decoding="async"
        className="absolute right-0 top-1/8 pointer-events-none select-none"
        style={{ color: 'transparent' }}
        src={new URL('../../images/glow.webp', import.meta.url).href}
      />

      {/* Observability & cluster gallery */}
      <div className="max-w-5xl mx-auto px-6 mt-24 sm:mt-28">
        <h2 className="about-title text-white text-3xl sm:text-4xl lg:text-5xl block text-center mb-12 sm:mb-14">
          {t('orchestrator.gallery.title')}
        </h2>

        {/* Full-width Grafana dashboard */}
        <figure>
          <img
            src={grafanaDashboardImg}
            alt={t('orchestrator.gallery.grafana.alt')}
            loading="lazy"
            decoding="async"
            className="w-full h-auto rounded-2xl border border-white/15 shadow-2xl"
          />
          <figcaption className="mt-4">
            <h3 className="text-base font-semibold text-white">
              {t('orchestrator.gallery.grafana.title')}
            </h3>
            <p className="mt-1 text-sm text-neutral-400 leading-relaxed max-w-3xl">
              {t('orchestrator.gallery.grafana.caption')}
            </p>
          </figcaption>
        </figure>

        {/* Asymmetric Prometheus + kubectl pods row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-start">
          <figure className="lg:col-span-7">
            <img
              src={prometheusTargetsImg}
              alt={t('orchestrator.gallery.prometheus.alt')}
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-2xl border border-white/15 shadow-xl"
            />
            <figcaption className="mt-4">
              <h3 className="text-base font-semibold text-white">
                {t('orchestrator.gallery.prometheus.title')}
              </h3>
              <p className="mt-1 text-sm text-neutral-400 leading-relaxed">
                {t('orchestrator.gallery.prometheus.caption')}
              </p>
            </figcaption>
          </figure>

          <figure className="lg:col-span-5">
            <div
              className="rounded-2xl border border-white/15 shadow-xl overflow-hidden"
              style={{ backgroundColor: '#1e1e1e' }}
            >
              <div
                className="flex items-center gap-2 px-4 py-2.5 border-b"
                style={{ borderColor: 'rgba(255,255,255,0.08)', backgroundColor: '#161616' }}
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                <span
                  className="ml-2 font-mono text-[11px]"
                  style={{ color: '#9ca3af' }}
                >
                  kubectl get pods -w
                </span>
              </div>
              <div className="p-3 sm:p-4">
                <img
                  src={kubectlPodsImg}
                  alt={t('orchestrator.gallery.kubectl.alt')}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-md"
                />
              </div>
            </div>
            <figcaption className="mt-4">
              <h3 className="text-base font-semibold text-white">
                {t('orchestrator.gallery.kubectl.title')}
              </h3>
              <p className="mt-1 text-sm text-neutral-400 leading-relaxed">
                {t('orchestrator.gallery.kubectl.caption')}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Key stages & learnings */}
      <h2 className="about-title text-white text-3xl sm:text-4xl lg:text-5xl block text-center mt-24 sm:mt-28 mb-14 px-4">
        {t('Features')}
      </h2>

      <div className="max-w-5xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
        {featureKeys.map((key) => (
          <div key={key} className="border-t border-white/15 pt-5">
            <h3 className="text-base font-semibold text-white mb-2">
              {t(`orchestrator.features.${key}.title`)}
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              {t(`orchestrator.features.${key}.description`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
