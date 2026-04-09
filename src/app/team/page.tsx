"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function TeamPage() {
  const { t } = useTranslation();

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/about-company.png" alt="Team" fill className="object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 to-primary-950" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <span className="text-gold-400 text-sm font-medium">{t.team.heroBadge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">{t.team.heroTitle}</h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">{t.team.heroSubtitle}</p>
        </div>
      </section>

      {/* Team Grid */}
      <SectionWrapper>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.team.members.map((member, i) => (
            <div key={i} className="animate-fade-up group bg-white rounded-2xl overflow-hidden shadow-sm border border-surface-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
              <div className="h-52 bg-primary-950 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-transparent" />
                <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border-2 border-gold-500/30 group-hover:scale-110 group-hover:border-gold-500/60 transition-all duration-500">
                  <span className="text-gold-400 font-heading font-bold text-3xl">{member.name.charAt(0)}</span>
                </div>
              </div>
              <div className="p-7">
                <h3 className="font-heading font-semibold text-lg text-primary-950 mb-1">{member.name}</h3>
                <p className="text-gold-600 text-sm font-medium mb-4">{member.role}</p>
                <p className="text-sm text-surface-400 leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="relative py-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/8 rounded-full blur-[120px]" /></div>
        <div className="container-max px-5 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-5">{t.team.ctaTitle}</h2>
          <p className="text-white/50 max-w-2xl mx-auto mb-10">{t.team.ctaText}</p>
          <Link href="/contact" className="btn-primary no-underline">{t.team.ctaButton}</Link>
        </div>
      </section>
    </>
  );
}
