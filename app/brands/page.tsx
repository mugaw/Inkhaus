"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { brands, categories } from "@/data/brands";

export default function BrandsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => brands.filter(b => {
    const matchCat = activeCategory === "all" || b.category === activeCategory;
    const matchSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  }), [activeCategory, searchQuery]);

  return (
    <div className="bg-obsidian min-h-screen pt-24">
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 decorative-grid opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.p className="floating-label mb-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Our Curated Selection</motion.p>
          <motion.h1 className="font-display text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            style={{ fontFamily: "'Playfair Display', serif" }}>
            The <span className="shimmer-gold italic">Houses</span> of Excellence
          </motion.h1>
          <motion.p className="text-parchment/50 text-lg max-w-2xl mx-auto font-body leading-relaxed"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            Six iconic brands, each with a storied history spanning over a century. Explore their origins, milestones, and most legendary creations.
          </motion.p>
        </div>
      </section>

      <section className="sticky top-16 z-40 bg-obsidian/95 backdrop-blur-md border-y border-gold/10 py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map(cat => (
              <motion.button key={cat.id} onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className={`px-4 py-2 text-xs font-mono tracking-widest uppercase border transition-all duration-200 rounded-sm ${
                  activeCategory === cat.id ? "border-gold bg-gold/10 text-gold" : "border-gold/20 text-parchment/50 hover:border-gold/40 hover:text-parchment/80"
                }`}>{cat.icon} {cat.name}</motion.button>
            ))}
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/40" />
            <input type="text" placeholder="Search brands..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-ink-950/80 border border-gold/20 focus:border-gold/50 text-parchment placeholder-parchment/30 text-sm font-mono outline-none rounded-sm w-48 transition-colors" />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div key={activeCategory + searchQuery} className="grid grid-cols-1 md:grid-cols-2 gap-8"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              {filtered.map((brand, i) => (
                <motion.div key={brand.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.6 }}>
                  <Link href={`/brands/${brand.id}`} className="group block">
                    <div className="brand-card gold-border bg-ink-950/40 rounded-sm overflow-hidden flex flex-col md:flex-row">
                      <div className="img-zoom relative w-full md:w-64 h-52 md:h-64 flex-shrink-0">
                        <Image src={brand.heroImage} alt={brand.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 300px" />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent md:hidden" />
                      </div>
                      <div className="p-7 flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <span className="iconic-badge mb-2 inline-block">{brand.category}</span>
                              <h2 className="font-display text-2xl font-bold text-parchment group-hover:text-gold transition-colors duration-300 mt-1"
                                style={{ fontFamily: "'Playfair Display', serif" }}>{brand.name}</h2>
                              <p className="floating-label mt-1">{brand.country} · Est. {brand.founded}</p>
                            </div>
                            <motion.div className="text-gold/30 group-hover:text-gold mt-2" whileHover={{ x: 4 }}><ArrowRight size={20} /></motion.div>
                          </div>
                          <p className="text-parchment/55 font-body leading-relaxed text-sm line-clamp-3 mb-4">{brand.longDescription}</p>
                        </div>
                        <div className="flex gap-6 pt-4 border-t border-gold/10">
                          {[
                            { val: brand.milestones.length, lbl: "Milestones" },
                            { val: brand.products.length, lbl: "Products" },
                            { val: new Date().getFullYear() - parseInt(brand.founded), lbl: "Years" },
                          ].map(({ val, lbl }) => (
                            <div key={lbl} className="text-center">
                              <div className="text-gold font-display font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>{val}</div>
                              <div className="floating-label" style={{ fontSize: "0.6rem" }}>{lbl}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
          {filtered.length === 0 && (
            <div className="text-center py-20 text-parchment/30 font-body text-xl italic">No brands found matching your search.</div>
          )}
        </div>
      </section>
    </div>
  );
}
