"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Counter from "@/components/ui/Counter";

const categoryData = [
  { key: "frozen", image: "/images/frozen-foods.png" },
  { key: "meat", image: "/images/meat-products.png" },
  { key: "seafood", image: "/images/seafood-products.png" },
  { key: "dry", image: "/images/dry-foods.png" },
  { key: "chilled", image: "/images/chilled-foods.png" },
  { key: "filipino", image: "/images/filipino-foods.png" },
];

const whyUsIcons = [
  "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0",
  "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
];

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
        {/* Hero background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-banner.png"
            alt="Premium food products"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </div>
        {/* Gold glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/8 rounded-full blur-[150px]" />

        <div className="container-max px-5 relative z-10 pt-28 pb-20">
          <div className="max-w-3xl">
            <div className="animate-fade-up visible inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-8">
              <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
              <span className="text-gold-400 text-sm font-medium">{t.hero.tagline}</span>
            </div>

            <h1 className="animate-fade-up visible text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.1] mb-6">
              {t.hero.title.split(" ").map((word, i) =>
                i >= 4 && i <= 6 ? (
                  <span key={i} className="text-gradient"> {word}</span>
                ) : (
                  <span key={i}> {word}</span>
                )
              )}
            </h1>

            <p className="animate-fade-up visible text-lg text-white/60 leading-relaxed mb-10 max-w-2xl">
              {t.hero.subtitle}
            </p>

            <div className="animate-fade-up visible flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="btn-primary text-base no-underline">
                {t.hero.cta1}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
              <Link href="/contact" className="btn-secondary text-base no-underline">{t.hero.cta2}</Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl glass-dark">
            <Counter end={7} suffix="+" label={t.stats.years} />
            <Counter end={500} suffix="+" label={t.stats.products} />
            <Counter end={350} suffix="+" label={t.stats.clients} />
            <Counter end={15} suffix="+" label={t.stats.countries} />
          </div>
        </div>
      </section>

      {/* ===== COMPANY INTRO ===== */}
      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <span className="text-gold-600 text-sm font-medium">{t.intro.badge}</span>
            </div>
            <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950 mb-6 leading-tight">{t.intro.title}</h2>
            <p className="animate-fade-up text-surface-500 leading-relaxed mb-4">{t.intro.description}</p>
            <p className="animate-fade-up text-surface-500 leading-relaxed mb-8">{t.intro.description2}</p>
            <div className="animate-fade-up flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} width="20" height="20" viewBox="0 0 24 24" fill="#c8a45e"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                ))}
              </div>
              <span className="text-sm text-surface-500 font-medium">5.0 Rating</span>
            </div>
          </div>
          <div className="animate-fade-up relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/10 aspect-[4/3] relative">
              <Image src="/images/company-intro.png" alt="Desert Rose Food Distribution" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-5 -right-5 w-40 h-40 bg-gold-500/10 rounded-2xl -z-10" />
            <div className="absolute -top-5 -left-5 w-24 h-24 border-2 border-gold-500/20 rounded-2xl -z-10" />
          </div>
        </div>
      </SectionWrapper>

      {/* ===== PRODUCT CATEGORIES ===== */}
      <SectionWrapper className="!bg-surface-50">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
            <span className="text-gold-600 text-sm font-medium">{t.categories.badge}</span>
          </div>
          <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950 mb-4">{t.categories.title}</h2>
          <p className="animate-fade-up text-surface-500">{t.categories.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryData.map((cat) => {
            const nameKey = cat.key as keyof typeof t.categories;
            const descKey = `${cat.key}Desc` as keyof typeof t.categories;
            return (
              <Link
                key={cat.key}
                href="/products"
                className="animate-fade-up group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-surface-200/50 no-underline"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image src={cat.image} alt={t.categories[nameKey] as string} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-gold-500/90 text-white text-xs font-medium">{t.categories[nameKey]}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-primary-950 mb-2">{t.categories[nameKey]}</h3>
                  <p className="text-sm text-surface-500 leading-relaxed">{t.categories[descKey]}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="animate-fade-up text-center mt-10">
          <Link href="/products" className="btn-dark no-underline">
            {t.categories.viewAll}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
        </div>
      </SectionWrapper>

      {/* ===== WHY CHOOSE US ===== */}
      <SectionWrapper>
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
            <span className="text-gold-600 text-sm font-medium">{t.whyUs.badge}</span>
          </div>
          <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950 mb-4">{t.whyUs.title}</h2>
          <p className="animate-fade-up text-surface-500">{t.whyUs.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(["quality", "logistics", "pricing", "range"] as const).map((key, i) => (
            <div key={key} className="animate-fade-up text-center group">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-950 flex items-center justify-center mb-5 group-hover:bg-gold-500 transition-colors duration-500">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={whyUsIcons[i]} /></svg>
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-950 mb-3">{t.whyUs[key]}</h3>
              <p className="text-sm text-surface-400 leading-relaxed">{t.whyUs[`${key}Desc`]}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ===== LOGISTICS ===== */}
      <SectionWrapper dark>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <span className="text-gold-400 text-sm font-medium">{t.logistics.badge}</span>
            </div>
            <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-white mb-4">{t.logistics.title}</h2>
            <p className="animate-fade-up text-white/50 mb-8">{t.logistics.subtitle}</p>
            <div className="space-y-4">
              {(["warehouse", "fleet", "tracking", "coverage"] as const).map((key) => (
                <div key={key} className="animate-fade-up flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/8 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a45e" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white mb-1">{t.logistics[key]}</h4>
                    <p className="text-sm text-white/40">{t.logistics[`${key}Desc`]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="animate-fade-up relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] relative">
              <Image src="/images/warehouse.png" alt="Cold Storage Warehouse" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/50 to-transparent" />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ===== QUALITY TEASER ===== */}
      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="animate-fade-up relative">
            <div className="rounded-2xl overflow-hidden bg-primary-950 p-10 aspect-square flex flex-col justify-center">
              <div className="space-y-5">
                {[t.qualitySection.certifications, t.qualitySection.inspections, t.qualitySection.coldChain, t.qualitySection.traceability].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="w-10 h-10 rounded-lg bg-gold-500 flex items-center justify-center shrink-0">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                    </div>
                    <span className="text-white font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
              <span className="text-gold-600 text-sm font-medium">{t.qualitySection.badge}</span>
            </div>
            <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950 mb-6 leading-tight">{t.qualitySection.title}</h2>
            <p className="animate-fade-up text-surface-500 leading-relaxed mb-8">{t.qualitySection.description}</p>
            <div className="animate-fade-up">
              <Link href="/quality" className="btn-dark no-underline">
                {t.qualitySection.learnMore}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ===== TESTIMONIALS ===== */}
      <SectionWrapper className="!bg-surface-50">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/10 border border-gold-500/20 mb-6">
            <span className="text-gold-600 text-sm font-medium">{t.testimonials.badge}</span>
          </div>
          <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-primary-950 mb-4">{t.testimonials.title}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {([
            { text: t.testimonials.t1, author: t.testimonials.t1Author, role: t.testimonials.t1Role },
            { text: t.testimonials.t2, author: t.testimonials.t2Author, role: t.testimonials.t2Role },
            { text: t.testimonials.t3, author: t.testimonials.t3Author, role: t.testimonials.t3Role },
          ]).map((item, i) => (
            <div key={i} className="animate-fade-up bg-white rounded-2xl p-8 shadow-sm border border-surface-200/50">
              <div className="flex gap-1 mb-5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="#c8a45e"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                ))}
              </div>
              <p className="text-surface-500 text-sm leading-relaxed mb-6 italic">&ldquo;{item.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-950 flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">{item.author.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm text-primary-950">{item.author}</p>
                  <p className="text-xs text-surface-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* ===== CTA BANNER ===== */}
      <section className="relative py-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/8 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-[80px]" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <h2 className="animate-fade-up text-3xl md:text-4xl font-heading font-bold text-white mb-5">{t.cta.title}</h2>
          <p className="animate-fade-up text-white/50 max-w-2xl mx-auto mb-10 text-lg">{t.cta.subtitle}</p>
          <div className="animate-fade-up flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-base no-underline">
              {t.cta.button}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </Link>
            <a href="tel:+97167448343" className="btn-secondary text-base no-underline">{t.cta.call}</a>
          </div>
        </div>
      </section>
    </>
  );
}
