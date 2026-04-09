"use client";

import React from "react";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function AboutPage() {
  const { t } = useTranslation();

  const values = [
    { key: "v1", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
    { key: "v2", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
    { key: "v3", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
    { key: "v4", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
    { key: "v5", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
    { key: "v6", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  ];

  const timeline = [
    { year: t.about.t1Year, title: t.about.t1Title, desc: t.about.t1Desc },
    { year: t.about.t2Year, title: t.about.t2Title, desc: t.about.t2Desc },
    { year: t.about.t3Year, title: t.about.t3Title, desc: t.about.t3Desc },
    { year: t.about.t4Year, title: t.about.t4Title, desc: t.about.t4Desc },
    { year: t.about.t5Year, title: t.about.t5Title, desc: t.about.t5Desc },
    { year: t.about.t6Year, title: t.about.t6Title, desc: t.about.t6Desc },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/hero-banner.png" alt="Food distribution" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 to-primary-950" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <span className="text-gold-400 text-sm font-medium">{t.about.heroBadge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">{t.about.heroTitle}</h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">{t.about.heroSubtitle}</p>
        </div>
      </section>

      {/* Company Story */}
      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <span className="text-gold-600 text-sm font-medium">{t.about.storyBadge}</span>
            </div>
            <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950 mb-6">{t.about.storyTitle}</h2>
            <p className="animate-fade-up text-surface-500 leading-relaxed mb-4">{t.about.storyP1}</p>
            <p className="animate-fade-up text-surface-500 leading-relaxed mb-4">{t.about.storyP2}</p>
            <p className="animate-fade-up text-surface-500 leading-relaxed">{t.about.storyP3}</p>
          </div>
          <div className="animate-fade-up relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/10 aspect-[4/3] relative">
              <Image src="/images/about-company.png" alt="Desert Rose Office" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-5 -right-5 w-40 h-40 bg-gold-500/10 rounded-2xl -z-10" />
          </div>
        </div>
      </SectionWrapper>

      {/* Mission & Vision */}
      <SectionWrapper className="!bg-surface-50">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
            <span className="text-gold-600 text-sm font-medium">{t.about.missionBadge}</span>
          </div>
          <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950">{t.about.missionTitle}</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="animate-fade-up bg-white rounded-2xl p-8 shadow-sm border border-surface-200/50">
            <div className="w-12 h-12 rounded-xl bg-primary-950 flex items-center justify-center mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <h3 className="font-heading font-semibold text-xl text-primary-950 mb-3">{t.about.mission}</h3>
            <p className="text-surface-500 leading-relaxed">{t.about.missionText}</p>
          </div>
          <div className="animate-fade-up bg-white rounded-2xl p-8 shadow-sm border border-surface-200/50">
            <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center mb-5">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </div>
            <h3 className="font-heading font-semibold text-xl text-primary-950 mb-3">{t.about.vision}</h3>
            <p className="text-surface-500 leading-relaxed">{t.about.visionText}</p>
          </div>
        </div>
      </SectionWrapper>

      {/* Core Values */}
      <SectionWrapper>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
            <span className="text-gold-600 text-sm font-medium">{t.about.valuesBadge}</span>
          </div>
          <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950">{t.about.valuesTitle}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v) => (
            <div key={v.key} className="animate-fade-up group bg-white rounded-2xl p-7 shadow-sm border border-surface-200/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
              <div className="w-12 h-12 rounded-xl bg-primary-950 group-hover:bg-gold-500 flex items-center justify-center mb-5 transition-colors duration-500">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={v.icon}/></svg>
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-950 mb-2">{t.about[v.key as keyof typeof t.about] as string}</h3>
              <p className="text-sm text-surface-400 leading-relaxed">{t.about[`${v.key}Desc` as keyof typeof t.about] as string}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <SectionWrapper dark>
        <div className="text-center mb-14">
          <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-white">{t.about.timelineTitle}</h2>
        </div>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />
          {timeline.map((item, i) => (
            <div key={i} className={`animate-fade-up relative flex items-start gap-6 mb-10 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
              <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`}>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="font-heading font-semibold text-gold-400 text-lg mb-1">{item.title}</h4>
                  <p className="text-sm text-white/40">{item.desc}</p>
                </div>
              </div>
              <div className="relative z-10 w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center shrink-0 shadow-lg shadow-gold-500/30">
                <span className="text-white font-heading font-bold text-xs">{item.year}</span>
              </div>
              <div className="flex-1 md:hidden">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="font-heading font-semibold text-gold-400 text-lg mb-1">{item.title}</h4>
                  <p className="text-sm text-white/40">{item.desc}</p>
                </div>
              </div>
              <div className="flex-1 hidden md:block">{i % 2 !== 0 ? null : <div />}</div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
