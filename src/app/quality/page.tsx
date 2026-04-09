"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const sectionImages = [
  "/images/frozen-foods.png",
  "/images/meat-products.png",
  "/images/warehouse.png",
  "/images/dry-foods.png",
];

export default function QualityPage() {
  const { t } = useTranslation();

  const sections = [
    { badge: t.quality.safetyBadge, title: t.quality.safetyTitle, desc: t.quality.safetyDesc, points: t.quality.safetyPoints, img: sectionImages[0] },
    { badge: t.quality.inspectionBadge, title: t.quality.inspectionTitle, desc: t.quality.inspectionDesc, points: t.quality.inspectionPoints, img: sectionImages[1] },
    { badge: t.quality.coldChainBadge, title: t.quality.coldChainTitle, desc: t.quality.coldChainDesc, points: t.quality.coldChainPoints, img: sectionImages[2] },
    { badge: t.quality.storageBadge, title: t.quality.storageTitle, desc: t.quality.storageDesc, points: t.quality.storagePoints, img: sectionImages[3] },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/warehouse.png" alt="Quality" fill className="object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 to-primary-950" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <span className="text-gold-400 text-sm font-medium">{t.quality.heroBadge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">{t.quality.heroTitle}</h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">{t.quality.heroSubtitle}</p>
        </div>
      </section>

      {/* Quality Sections */}
      {sections.map((section, i) => (
        <SectionWrapper key={i} className={i % 2 !== 0 ? "!bg-surface-50" : ""}>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
              <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
                <span className="text-gold-600 text-sm font-medium">{section.badge}</span>
              </div>
              <h2 className="animate-fade-up text-2xl md:text-3xl font-heading font-bold text-primary-950 mb-4">{section.title}</h2>
              <p className="animate-fade-up text-surface-500 leading-relaxed mb-6">{section.desc}</p>
              <div className="animate-fade-up space-y-3">
                {section.points.map((point, pi) => (
                  <div key={pi} className="flex items-center gap-3 p-3 rounded-lg bg-white border border-surface-200/50">
                    <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                    </div>
                    <span className="text-sm text-surface-600 font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`animate-fade-up ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
              <div className="rounded-2xl overflow-hidden aspect-square relative shadow-lg">
                <Image src={section.img} alt={section.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </SectionWrapper>
      ))}

      {/* CTA */}
      <section className="relative py-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/8 rounded-full blur-[120px]" /></div>
        <div className="container-max px-5 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-5">{t.quality.ctaTitle}</h2>
          <p className="text-white/50 max-w-2xl mx-auto mb-10">{t.quality.ctaText}</p>
          <Link href="/contact" className="btn-primary no-underline">{t.quality.ctaButton}</Link>
        </div>
      </section>
    </>
  );
}
