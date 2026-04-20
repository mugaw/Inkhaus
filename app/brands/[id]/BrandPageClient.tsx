"use client";
import { use, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowLeft, Heart, MapPin, Calendar, Package } from "lucide-react";
import { brands } from "@/data/brands";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "@/store";
import { RootState } from "@/store";

export default function BrandPageClient({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const brand = brands.find(b => b.id === id);
  if (!brand) notFound();

  const dispatch = useDispatch();
  const wishlist = useSelector((s: RootState) => s.inkhaus.wishlist);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true });

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <section ref={heroRef} className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image src={brand.heroImage} alt={brand.name} fill className="object-cover" priority sizes="100vw" />
          <div className="hero-overlay absolute inset-0" />
          <div className="absolute inset-0 decorative-grid opacity-10" />
        </motion.div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16">
          <Link href="/brands" className="inline-flex items-center gap-2 text-parchment/50 hover:text-gold mb-8 floating-label transition-colors duration-300 group">
            <motion.span whileHover={{ x: -4 }} className="inline-block"><ArrowLeft size={14} /></motion.span>
            All Brands
          </Link>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="floating-label mb-2">{brand.country} · Est. {brand.founded}</p>
            <h1 className="font-display text-6xl md:text-8xl font-bold text-parchment mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              {brand.name}
            </h1>
            <p className="text-parchment/60 text-xl font-body italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{brand.tagline}</p>
          </motion.div>
        </div>
      </section>

      {/* Brand overview */}
      <section className="py-20 border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="ornament-divider mb-6">
                <span className="text-gold/40 text-xs font-mono tracking-widest">THE STORY</span>
              </div>
              <p className="text-parchment/75 text-lg font-body leading-relaxed">{brand.longDescription}</p>
            </motion.div>
          </div>
          <div className="space-y-6">
            {[
              { icon: MapPin, label: "Origin", value: brand.country },
              { icon: Calendar, label: "Founded", value: brand.founded },
              { icon: Package, label: "Category", value: brand.category },
            ].map(({ icon: Icon, label, value }) => (
              <motion.div key={label} className="flex items-start gap-4 p-4 gold-border rounded-sm bg-ink-950/30"
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <Icon size={16} className="text-gold mt-1 flex-shrink-0" />
                <div>
                  <div className="floating-label">{label}</div>
                  <div className="text-parchment font-body mt-1">{value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24" ref={timelineRef}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="floating-label mb-3">A Century of Craft</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="shimmer-gold italic">Milestones</span> in History
            </h2>
          </motion.div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent" />
            <div className="space-y-8">
              {brand.milestones.map((m, i) => (
                <motion.div key={i} className="flex gap-6 items-start"
                  initial={{ opacity: 0, x: -30 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.5 }}>
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="timeline-dot mt-1" />
                  </div>
                  <div className="pb-2">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="shimmer-gold font-display font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>{m.year}</span>
                      <div className="h-px flex-1 bg-gold/10" />
                    </div>
                    <p className="text-parchment/70 font-body leading-relaxed">{m.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 bg-ink-950/30 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="floating-label mb-3">The Collection</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Iconic <span className="shimmer-gold italic">Instruments</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brand.products.map((product, i) => {
              const wished = wishlist.includes(product.id);
              return (
                <motion.div key={product.id} className="brand-card gold-border bg-ink-950/50 rounded-sm overflow-hidden group"
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}>
                  <div className="img-zoom relative h-52">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="400px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian to-transparent" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      {product.iconic && <span className="iconic-badge">Iconic</span>}
                      <span className="iconic-badge" style={{ background: "rgba(13,11,8,0.8)", color: "#c9a84c", border: "1px solid rgba(201,168,76,0.3)" }}>{product.category}</span>
                    </div>
                    <motion.button onClick={() => dispatch(toggleWishlist(product.id))}
                      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-obsidian/80 flex items-center justify-center transition-colors duration-200">
                      <Heart size={14} className={wished ? "fill-crimson text-crimson" : "text-parchment/50"} />
                    </motion.button>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between">
                      <h3 className="font-display font-bold text-parchment group-hover:text-gold transition-colors duration-300" style={{ fontFamily: "'Playfair Display', serif" }}>{product.name}</h3>
                      <span className="text-gold/50 font-mono text-sm ml-2 flex-shrink-0">{product.year}</span>
                    </div>
                    <p className="text-parchment/55 text-sm font-body leading-relaxed">{product.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-12" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="floating-label mb-2">Visual Heritage</p>
            <h2 className="font-display text-3xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              The <span className="shimmer-gold italic">Gallery</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {brand.galleryImages.map((src, i) => (
              <motion.div key={i} className="img-zoom aspect-video relative rounded-sm overflow-hidden gold-border"
                initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}>
                <Image src={src} alt={`${brand.name} gallery ${i + 1}`} fill className="object-cover" sizes="600px" />
                <div className="absolute inset-0 bg-gold/0 hover:bg-gold/5 transition-colors duration-400" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Other brands */}
      <section className="py-16 border-t border-gold/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-2xl font-bold text-parchment" style={{ fontFamily: "'Playfair Display', serif" }}>
              More <span className="text-gold">Houses</span>
            </h3>
            <Link href="/brands" className="floating-label hover:text-gold transition-colors flex items-center gap-2">
              View All <ArrowLeft size={12} className="rotate-180" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {brands.filter(b => b.id !== brand.id).slice(0, 5).map(b => (
              <Link key={b.id} href={`/brands/${b.id}`} className="group block">
                <div className="img-zoom relative h-28 rounded-sm overflow-hidden gold-border mb-2">
                  <Image src={b.heroImage} alt={b.name} fill className="object-cover" sizes="200px" />
                  <div className="absolute inset-0 bg-obsidian/50 group-hover:bg-obsidian/30 transition-colors duration-300" />
                </div>
                <p className="text-parchment/70 group-hover:text-gold text-sm font-display font-semibold transition-colors duration-300 text-center" style={{ fontFamily: "'Playfair Display', serif" }}>{b.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
