"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const serviceIcons = [
  "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0",
  "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
];

const serviceImages = [
  "/images/warehouse.png",
  "/images/dry-foods.png",
  "/images/seafood-products.png",
  "/images/frozen-foods.png",
  "/images/meat-products.png",
];

export default function ServicesPage() {
  const { t } = useTranslation();

  const services = [
    { key: "wholesale", icon: serviceIcons[0], img: serviceImages[0] },
    { key: "bulk", icon: serviceIcons[1], img: serviceImages[1] },
    { key: "import", icon: serviceIcons[2], img: serviceImages[2] },
    { key: "logistics", icon: serviceIcons[3], img: serviceImages[3] },
    { key: "inventory", icon: serviceIcons[4], img: serviceImages[4] },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/warehouse.png" alt="Distribution" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 to-primary-950" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <span className="text-gold-400 text-sm font-medium">{t.services.heroBadge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">{t.services.heroTitle}</h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">{t.services.heroSubtitle}</p>
        </div>
      </section>

      {/* Services */}
      <SectionWrapper>
        <div className="space-y-20">
          {services.map((service, i) => {
            const nameKey = service.key as keyof typeof t.services;
            const descKey = `${service.key}Desc` as keyof typeof t.services;
            const featKey = `${service.key}Features` as keyof typeof t.services;
            const features = t.services[featKey] as unknown as string[];
            const isReversed = i % 2 !== 0;

            return (
              <div key={service.key} className="animate-fade-up grid lg:grid-cols-2 gap-12 items-center">
                <div className={isReversed ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 rounded-xl bg-primary-950 flex items-center justify-center mb-5">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={service.icon} /></svg>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-950 mb-4">{t.services[nameKey] as string}</h2>
                  <p className="text-surface-500 leading-relaxed mb-6">{t.services[descKey] as string}</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {features.map((feat: string, fi: number) => (
                      <div key={fi} className="flex items-center gap-3 p-3 rounded-lg bg-surface-50">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a45e" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                        <span className="text-sm text-surface-600 font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={isReversed ? "lg:order-1" : ""}>
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] relative shadow-lg">
                    <Image src={service.img} alt={t.services[nameKey] as string} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="relative py-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/8 rounded-full blur-[120px]" /></div>
        <div className="container-max px-5 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-5">{t.services.ctaTitle}</h2>
          <p className="text-white/50 max-w-2xl mx-auto mb-10">{t.services.ctaText}</p>
          <Link href="/contact" className="btn-primary no-underline">{t.services.ctaButton}</Link>
        </div>
      </section>
    </>
  );
}
