"use client";

import React from "react";
import Link from "next/link";
import { useTranslation } from "@/i18n/LanguageContext";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-black text-white/80">
      {/* Main Footer */}
      <div className="container-max px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <span className="text-white font-heading font-semibold text-lg block leading-tight">Desert Rose</span>
                <span className="text-gold-400 text-[0.6rem] tracking-[0.15em] uppercase">General Trading</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/50 mb-6">{t.footer.description}</p>
            <div className="flex gap-3">
              {[
                { label: "Facebook", icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                { label: "Instagram", icon: "M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm3.5-7a.75.75 0 110-1.5.75.75 0 010 1.5z" },
                { label: "LinkedIn", icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" },
              ].map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-gold-500/20 transition-all duration-300 no-underline">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50"><path d={s.icon} /></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-5">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5 list-none p-0">
              {[
                { href: "/about", label: t.nav.about },
                { href: "/products", label: t.nav.products },
                { href: "/services", label: t.nav.services },
                { href: "/industries", label: t.nav.industries },
                { href: "/quality", label: t.nav.quality },
                { href: "/team", label: t.nav.team },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-gold-400 transition-colors duration-300 no-underline flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-5">{t.footer.ourProducts}</h4>
            <ul className="space-y-2.5 list-none p-0">
              {[t.categories.frozen, t.categories.meat, t.categories.seafood, t.categories.dry, t.categories.chilled, t.categories.filipino].map((product) => (
                <li key={product}>
                  <Link href="/products" className="text-sm text-white/50 hover:text-gold-400 transition-colors duration-300 no-underline flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-5">{t.footer.contactInfo}</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 mt-0.5 shrink-0"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span className="text-sm text-white/50">{t.footer.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 shrink-0"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                <a href="tel:+97167448343" className="text-sm text-white/50 hover:text-gold-400 transition-colors no-underline">+971 6 744 8343</a>
              </div>
              <div className="flex items-center gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-500 shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                <a href="mailto:info@desertrose-trading.ae" className="text-sm text-white/50 hover:text-gold-400 transition-colors no-underline">info@desertrose-trading.ae</a>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10">
                <p className="text-xs text-white/30 font-medium uppercase tracking-wider mb-1">{t.footer.workingHours}</p>
                <p className="text-sm text-white/50">{t.footer.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-max px-5 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/30">&copy; {new Date().getFullYear()} Desert Rose General Trading LLC. {t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors no-underline">{t.footer.privacy}</a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors no-underline">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
