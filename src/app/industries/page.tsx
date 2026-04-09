"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const industryData = [
  { key: "hotels", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", img: "/images/meat-products.png" },
  { key: "restaurants", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253", img: "/images/seafood-products.png" },
  { key: "retailers", icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z", img: "/images/frozen-foods.png" },
  { key: "supermarkets", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z", img: "/images/dry-foods.png" },
  { key: "catering", icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.75 1.75 0 003 15.546M12 2l2 7h5l-4 3 1.5 5L12 14l-4.5 3L9 12 5 9h5l2-7z", img: "/images/chilled-foods.png" },
];

export default function IndustriesPage() {
  const { t } = useTranslation();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/hero-banner.png" alt="Industries" fill className="object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 to-primary-950" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <span className="text-gold-400 text-sm font-medium">{t.industries.heroBadge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">{t.industries.heroTitle}</h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">{t.industries.heroSubtitle}</p>
        </div>
      </section>

      {/* Industries Grid */}
      <SectionWrapper>
        <div className="space-y-8">
          {industryData.map((ind) => {
            const nameKey = ind.key as keyof typeof t.industries;
            const descKey = `${ind.key}Desc` as keyof typeof t.industries;
            return (
              <div key={ind.key} className="animate-fade-up group bg-white rounded-2xl overflow-hidden shadow-sm border border-surface-200/50 hover:shadow-xl transition-all duration-500">
                <div className="grid md:grid-cols-3 gap-0">
                  <div className="relative h-48 md:h-auto overflow-hidden">
                    <Image src={ind.img} alt={t.industries[nameKey] as string} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                  <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-center">
                    <h3 className="font-heading font-bold text-xl md:text-2xl text-primary-950 mb-3">{t.industries[nameKey] as string}</h3>
                    <p className="text-surface-500 leading-relaxed mb-5">{t.industries[descKey] as string}</p>
                    <Link href="/contact" className="inline-flex items-center gap-2 text-gold-600 font-medium text-sm hover:text-gold-700 transition-colors no-underline">
                      Learn More
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                    </Link>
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
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-5">{t.industries.ctaTitle}</h2>
          <p className="text-white/50 max-w-2xl mx-auto mb-10">{t.industries.ctaText}</p>
          <Link href="/contact" className="btn-primary no-underline">{t.industries.ctaButton}</Link>
        </div>
      </section>
    </>
  );
}
