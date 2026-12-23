import React from 'react';
import { useTranslation } from 'react-i18next';
import Technologies from '../Technologies.jsx';
import LandingOrchestrator from './LandingOrchestrator.jsx';
import AboutOrchestrator from './AboutOrchestrator.jsx';
import argocdTreeImg from './images/argocd-tree.webp';
import reportPdf from './Rapport de Projet - Orchestrator-1.pdf';

export default function Orchestrator() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center">
      <LandingOrchestrator reportPdf={reportPdf} />
      <img
        src={argocdTreeImg}
        alt={t('orchestrator.heroImageAlt')}
        loading="lazy"
        className="-mt-6 sm:-mt-12 lg:-mt-16 -z-[-10] w-[92%] max-w-5xl h-auto object-cover shadow-lg sm:visible [mask-image:linear-gradient(to_bottom,white,white,transparent)] transition duration-1000 rounded-xl"
      />
      <Technologies
        iconsToShow={[
          'Kubernetes',
          'Docker',
          'ArgoCD',
          'Helm',
          'GitHub Actions',
          'Trivy',
          'Spring Boot',
          'Java 21',
          'PostgreSQL',
          'Prometheus',
          'Grafana',
        ]}
      />
      <AboutOrchestrator reportPdf={reportPdf} />
    </div>
  );
}
