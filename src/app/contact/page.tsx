"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function ContactPage() {
  const { t } = useTranslation();
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", company: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormState({ name: "", email: "", phone: "", company: "", subject: "", message: "" });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/about-company.png" alt="Contact" fill className="object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 to-primary-950" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <span className="text-gold-400 text-sm font-medium">{t.contact.heroBadge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">{t.contact.heroTitle}</h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">{t.contact.heroSubtitle}</p>
        </div>
      </section>

      {/* Contact Content */}
      <SectionWrapper>
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <h2 className="animate-fade-up text-2xl md:text-3xl font-heading font-bold text-primary-950 mb-8">{t.contact.formTitle}</h2>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">{t.contact.success}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="animate-fade-up">
                  <label className="block text-sm font-medium text-surface-600 mb-2">{t.contact.name}</label>
                  <input type="text" required value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm" />
                </div>
                <div className="animate-fade-up">
                  <label className="block text-sm font-medium text-surface-600 mb-2">{t.contact.email}</label>
                  <input type="email" required value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="animate-fade-up">
                  <label className="block text-sm font-medium text-surface-600 mb-2">{t.contact.phone}</label>
                  <input type="tel" value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm" />
                </div>
                <div className="animate-fade-up">
                  <label className="block text-sm font-medium text-surface-600 mb-2">{t.contact.company}</label>
                  <input type="text" value={formState.company} onChange={(e) => setFormState({ ...formState, company: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm" />
                </div>
              </div>
              <div className="animate-fade-up">
                <label className="block text-sm font-medium text-surface-600 mb-2">{t.contact.subject}</label>
                <input type="text" required value={formState.subject} onChange={(e) => setFormState({ ...formState, subject: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm" />
              </div>
              <div className="animate-fade-up">
                <label className="block text-sm font-medium text-surface-600 mb-2">{t.contact.message}</label>
                <textarea required rows={5} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-surface-200 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm resize-none" />
              </div>
              <div className="animate-fade-up">
                <button type="submit" className="btn-primary w-full sm:w-auto justify-center">
                  {t.contact.submit}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2">
            <div className="animate-fade-up bg-primary-950 rounded-2xl p-8 text-white mb-6">
              <h3 className="font-heading font-semibold text-lg mb-6">{t.contact.officeTitle}</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a45e" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Address</p>
                    <p className="text-sm text-white/70">{t.contact.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a45e" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Phone</p>
                    <a href="tel:+97167448343" className="text-sm text-white/70 hover:text-gold-400 transition-colors no-underline">{t.contact.phoneNumber}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a45e" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Email</p>
                    <a href="mailto:info@desertrose-trading.ae" className="text-sm text-white/70 hover:text-gold-400 transition-colors no-underline">{t.contact.emailAddress}</a>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-white/30 text-xs uppercase tracking-wider mb-2">{t.contact.workingHours}</p>
                  <p className="text-sm text-white/70">{t.contact.hours}</p>
                  <p className="text-sm text-white/50">{t.contact.sundayClosed}</p>
                </div>
              </div>
            </div>

            <div className="animate-fade-up space-y-3">
              <a href="https://wa.me/97167448343" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20 transition-all no-underline">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                <span className="text-sm font-medium text-[#25D366]">Chat on WhatsApp</span>
              </a>
              <a href="tel:+97167448343" className="flex items-center gap-3 p-4 rounded-xl bg-primary-950/5 border border-primary-950/10 hover:bg-primary-950/10 transition-all no-underline">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                <span className="text-sm font-medium text-primary-950">Call +971 6 744 8343</span>
              </a>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Google Maps */}
      <section className="pb-0">
        <div className="container-max px-5 mb-8">
          <h2 className="animate-fade-up text-2xl font-heading font-bold text-primary-950">{t.contact.mapTitle}</h2>
        </div>
        <div className="h-[400px] w-full">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.5!2d55.4538!3d25.3789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f1c7c5b3b3b%3A0x3b3b3b3b3b3b3b3b!2sChina%20Mall%2C%20Al%20Jerf%20Industrial%201%2C%20Ajman!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Desert Rose General Trading LLC Location" />
        </div>
      </section>
    </>
  );
}
