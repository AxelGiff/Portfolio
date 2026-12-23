import React from 'react';
import Technologies from '../Technologies.jsx';
import LandingQualoto from './LandingQualoto.jsx';
import AboutQualoto from './AboutQualoto.jsx';
import { TracingBeamDemo } from './Tracing.jsx';

export default function Qualoto() {
  return (
    <div className="flex flex-col items-center justify-center ">
      <LandingQualoto />
      <img
        src={new URL("./images/Qualoto.webp", import.meta.url).href}
        alt="Aperçu de la plateforme Qualoto"
        loading="lazy"
        className="mt-2 sm:-mt-8 lg:-mt-16 -z-[-10] w-[94%] sm:w-[92%] max-w-5xl h-auto object-contain shadow-lg sm:visible [mask-image:linear-gradient(to_bottom,white_78%,transparent)] transition duration-1000 rounded-xl"
      />
      <Technologies iconsToShow={["HTML", "Tailwind", "Django", "MySQL"]} />
      <AboutQualoto />
      <TracingBeamDemo />
    </div>
  );
}