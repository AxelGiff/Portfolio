"use client";
import React from "react";
import { TracingBeam } from "../../tracing-beam.tsx";
import { Tabs } from "../../tabs.tsx";
import { useTranslation } from 'react-i18next';

export function TracingBeamDemo() {
      const { t } = useTranslation();
      const dummyContent = [
        {
          title: t('Authentication_title'),
          description: (
            <>
              <p>
                {t('Authentication_description')}
              </p>
             
            </>
          ),
          badge: t('Authentication'),
          image: new URL("./images/auth.webp", import.meta.url).href,
        },
        {
          title: t('Draw_title'),
          description: (
            <>
              <p>
                {t('Draw_description')}
              </p>
            </>
          ),
          badge: t('Draw'),
          image: new URL("./images/tiragesort.webp", import.meta.url).href,
        },
        {
          title: t('Ranking_title'),
          description: (
            <>
              <p>
                {t('Ranking_description')}
              </p>
            </>
          ),
          badge: t('Ranking'),
          image: new URL("./images/classement.webp", import.meta.url).href,
        },
      ];
  const tabs = [
    {
      title: t('Authentication'),
      value: "Authentication",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-4 sm:p-8 md:p-10 flex flex-col justify-between gap-3 sm:gap-5 text-lg sm:text-2xl md:text-4xl font-bold text-white bg-gradient-to-br from-[#1B3A6B] to-[#2C5282]">
          <p>1. {t('Authentication')}</p>
          <img
            src={new URL("./images/auth.webp", import.meta.url).href}
            alt={t('Authentication')}
            loading="lazy"
            className="w-full h-auto max-h-[78%] object-contain rounded-xl mx-auto shadow-lg"
          />
        </div>
      ),
    },
    {
      title:t('Grid choice'),
      value: "Grid choice",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-4 sm:p-8 md:p-10 flex flex-col justify-between gap-3 sm:gap-5 text-lg sm:text-2xl md:text-4xl font-bold text-white bg-gradient-to-br from-[#1B3A6B] to-[#2C5282]">
          <p>2. {t('Grid choice')}</p>
          <img
            src={new URL("./images/grille.webp", import.meta.url).href}
            alt={t('Grid choice')}
            loading="lazy"
            className="w-full h-auto max-h-[78%] object-contain rounded-xl mx-auto shadow-lg"
          />
        </div>
      ),
    },
    {
      title: t('Player list'),
      value: "Player list",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-4 sm:p-8 md:p-10 flex flex-col justify-between gap-3 sm:gap-5 text-lg sm:text-2xl md:text-4xl font-bold text-white bg-gradient-to-br from-[#1B3A6B] to-[#2C5282]">
          <p>3. {t('Player list')}</p>
          <img
            src={new URL("./images/tiragesort.webp", import.meta.url).href}
            alt={t('Player list')}
            loading="lazy"
            className="w-full h-auto max-h-[78%] object-contain rounded-xl mx-auto shadow-lg"
          />
        </div>
      ),
    },
    {
      title: t('Draw'),
      value: "Draw",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-4 sm:p-8 md:p-10 flex flex-col justify-between gap-3 sm:gap-5 text-lg sm:text-2xl md:text-4xl font-bold text-white bg-gradient-to-br from-[#1B3A6B] to-[#2C5282]">
          <p>4. {t('Draw')}</p>
          <img
            src={new URL("./images/tirage.webp", import.meta.url).href}
            alt={t('Draw')}
            loading="lazy"
            className="w-full h-auto max-h-[78%] object-contain rounded-xl mx-auto shadow-lg"
          />
        </div>
      ),
    },
    {
      title: t('Ranking'),
      value: "Ranking",
      content: (
        <div className="w-full overflow-hidden relative h-full rounded-2xl p-4 sm:p-8 md:p-10 flex flex-col justify-between gap-3 sm:gap-5 text-lg sm:text-2xl md:text-4xl font-bold text-white bg-gradient-to-br from-[#1B3A6B] to-[#2C5282]">
          <p>5. {t('Ranking')}</p>
          <img
            src={new URL("./images/classement.webp", import.meta.url).href}
            alt={t('Ranking')}
            loading="lazy"
            className="w-full h-auto max-h-[78%] object-contain rounded-xl mx-auto shadow-lg"
          />
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="h-[18rem] sm:h-[28rem] md:h-[38rem] relative z-30 flex flex-col max-w-5xl mx-auto w-full items-start justify-start my-16 sm:my-28 px-4">
      <Tabs tabs={tabs} tabClassName="text-white" />
      </div>
      <TracingBeam className="px-6">
        <div className="max-w-2xl mx-auto antialiased mt-24 pt-4 relative">
          {dummyContent.map((item, index) => (
            <div key={`content-${index}`} className="mb-10">
              <h2 className="bg-orange-600 text-white rounded-full text-sm w-fit px-4 py-1 mb-4">
                {item.badge}
              </h2>

              <p className="text-xl text-white mb-4">{item.title}</p>

              <div className="text-sm text-white prose prose-sm dark:prose-invert">
                {item?.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto rounded-lg mb-8 object-contain shadow-lg"
                  />
                )}
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </TracingBeam>
    </>
  );
}

