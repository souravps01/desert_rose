"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/i18n/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";

const productData: { nameKey: string; descKey: string; category: string; image: string }[] = [
  // Meat
  { nameKey: "Whole Chicken", descKey: "Premium whole chicken, cleaned and ready for preparation. Sourced from certified farms.", category: "meat", image: "/images/products/whole-chicken.png" },
  { nameKey: "Chicken Breast Fillet", descKey: "Boneless, skinless chicken breast fillets. Ideal for restaurants and catering.", category: "meat", image: "/images/products/chicken-breast.png" },
  { nameKey: "Chicken Drumsticks", descKey: "Fresh frozen chicken drumsticks, perfect for grilling and frying.", category: "meat", image: "/images/products/chicken-drumsticks.png" },
  { nameKey: "Beef Tenderloin", descKey: "Premium beef tenderloin cuts, aged and trimmed for superior quality.", category: "meat", image: "/images/products/beef-tenderloin.png" },
  { nameKey: "Lamb Leg", descKey: "High-quality lamb leg, sourced from trusted international suppliers.", category: "meat", image: "/images/products/lamb-leg.png" },
  { nameKey: "Beef Burger Patties", descKey: "Pre-formed beef burger patties, seasoned and ready to cook.", category: "meat", image: "/images/products/beef-burger.png" },
  // Seafood
  { nameKey: "Salmon Fillet", descKey: "Fresh frozen Atlantic salmon fillets, rich in Omega-3.", category: "seafood", image: "/images/products/salmon-fillet.png" },
  { nameKey: "Shrimp (Various Sizes)", descKey: "Peeled and deveined shrimp in multiple sizes for all culinary needs.", category: "seafood", image: "/images/products/shrimp.png" },
  { nameKey: "Calamari Rings", descKey: "Cleaned and cut calamari rings, ready for frying or grilling.", category: "seafood", image: "/images/products/calamari.png" },
  { nameKey: "Fish Fillet (White)", descKey: "Boneless white fish fillets, versatile for multiple cuisines.", category: "seafood", image: "/images/seafood-products.png" },
  { nameKey: "Tuna Steak", descKey: "Premium grade tuna steaks, sashimi quality available.", category: "seafood", image: "/images/seafood-products.png" },
  // Frozen
  { nameKey: "Mixed Vegetables", descKey: "Frozen mixed vegetable blends, IQF processed for freshness.", category: "frozen", image: "/images/frozen-foods.png" },
  { nameKey: "French Fries", descKey: "Premium frozen French fries in various cuts and sizes.", category: "frozen", image: "/images/frozen-foods.png" },
  { nameKey: "Frozen Peas", descKey: "IQF garden peas, blanched and flash-frozen for optimal quality.", category: "frozen", image: "/images/frozen-foods.png" },
  { nameKey: "Pizza Bases", descKey: "Ready-made pizza bases in multiple sizes for food service.", category: "frozen", image: "/images/frozen-foods.png" },
  { nameKey: "Spring Rolls", descKey: "Frozen spring rolls, pre-rolled and ready to fry.", category: "frozen", image: "/images/frozen-foods.png" },
  { nameKey: "Samosa", descKey: "Traditional filled samosas, flash-frozen for convenient preparation.", category: "frozen", image: "/images/frozen-foods.png" },
  // Dry
  { nameKey: "Basmati Rice (Premium)", descKey: "Long grain basmati rice, aged for superior aroma and flavor.", category: "dry", image: "/images/dry-foods.png" },
  { nameKey: "Chickpeas", descKey: "Dried chickpeas, sorted and cleaned for wholesale distribution.", category: "dry", image: "/images/dry-foods.png" },
  { nameKey: "Cooking Oil", descKey: "Refined vegetable and sunflower cooking oils in various sizes.", category: "dry", image: "/images/dry-foods.png" },
  { nameKey: "All-Purpose Flour", descKey: "Premium all-purpose flour for bakeries and food service.", category: "dry", image: "/images/dry-foods.png" },
  { nameKey: "Spice Blends", descKey: "Curated spice blends for Middle Eastern and Asian cuisine.", category: "dry", image: "/images/dry-foods.png" },
  // Chilled
  { nameKey: "Fresh Cheese", descKey: "Imported and local cheese varieties, temperature-controlled.", category: "chilled", image: "/images/chilled-foods.png" },
  { nameKey: "Fresh Milk", descKey: "Pasteurized fresh milk in bulk packaging for food service.", category: "chilled", image: "/images/chilled-foods.png" },
  { nameKey: "Yoghurt", descKey: "Natural and flavored yoghurt in catering-sized containers.", category: "chilled", image: "/images/chilled-foods.png" },
  { nameKey: "Deli Meats", descKey: "Sliced deli meats and cold cuts for hospitality sector.", category: "chilled", image: "/images/chilled-foods.png" },
  // Filipino
  { nameKey: "Filipino Lumpia", descKey: "Authentic Filipino spring rolls, handmade and flash-frozen.", category: "filipino", image: "/images/filipino-foods.png" },
  { nameKey: "Longganisa", descKey: "Traditional Filipino sausages in various regional flavors.", category: "filipino", image: "/images/filipino-foods.png" },
  { nameKey: "Tocino", descKey: "Sweet cured pork slices, a Filipino breakfast staple.", category: "filipino", image: "/images/filipino-foods.png" },
  { nameKey: "Pinoy Ice Cream", descKey: "Traditional Filipino ice cream flavors including ube and mango.", category: "filipino", image: "/images/filipino-foods.png" },
];

const categories = ["all", "frozen", "meat", "seafood", "dry", "chilled", "filipino"] as const;

export default function ProductsPage() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = useMemo(() => {
    return productData.filter((p) => {
      const matchCategory = activeCategory === "all" || p.category === activeCategory;
      const matchSearch = p.nameKey.toLowerCase().includes(searchTerm.toLowerCase()) || p.descKey.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchTerm]);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/hero-banner.png" alt="Food products" fill className="object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-950/80 to-primary-950" />
        </div>
        <div className="container-max px-5 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/25 mb-6">
            <span className="text-gold-400 text-sm font-medium">{t.products.heroBadge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-5">{t.products.heroTitle}</h1>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">{t.products.heroSubtitle}</p>
        </div>
      </section>

      {/* Product Catalog */}
      <SectionWrapper>
        <div className="mb-10">
          <div className="animate-fade-up flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-8">
            <div className="relative flex-1 max-w-md">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-surface-300" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                type="text"
                placeholder={t.products.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-surface-200 bg-white focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all text-sm"
              />
            </div>
            <button className="btn-dark text-sm no-underline flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              {t.products.brochure}
            </button>
          </div>

          <div className="animate-fade-up flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer border ${
                  activeCategory === cat
                    ? "bg-primary-950 text-white border-primary-950 shadow-lg shadow-black/10"
                    : "bg-white text-surface-500 border-surface-200 hover:border-gold-500 hover:text-primary-950"
                }`}
              >
                {t.products[cat as keyof typeof t.products]}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <svg className="mx-auto mb-4 text-surface-300" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <p className="text-surface-400">{t.products.noResults}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product, i) => (
              <div key={i} className="animate-fade-up group bg-white rounded-2xl overflow-hidden shadow-sm border border-surface-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                <div className="h-48 relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.nameKey}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-gold-500/90 text-white text-xs font-medium">
                      {t.products[product.category as keyof typeof t.products] || product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-primary-950 mb-2">{product.nameKey}</h3>
                  <p className="text-sm text-surface-400 leading-relaxed mb-5">{product.descKey}</p>
                  <a
                    href={`https://wa.me/97167448343?text=Hi, I'd like to inquire about: ${product.nameKey}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold-500/10 text-gold-700 text-sm font-medium hover:bg-gold-500 hover:text-white transition-all duration-300 no-underline"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
                    {t.products.inquire}
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionWrapper>

      {/* CTA */}
      <section className="relative py-20 bg-primary-950 overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-500/8 rounded-full blur-[120px]" /></div>
        <div className="container-max px-5 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-5">{t.products.ctaTitle}</h2>
          <p className="text-white/50 max-w-2xl mx-auto mb-10">{t.products.ctaText}</p>
          <Link href="/contact" className="btn-primary no-underline">{t.products.ctaButton}</Link>
        </div>
      </section>
    </>
  );
}
