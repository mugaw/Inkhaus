"use client";
import { useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight, ChevronDown, Star } from "lucide-react";
import { brands } from "@/data/brands";

const HERO_IMAGE = "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=1600&q=85&fit=crop";
const MARQUEE_BRANDS = ["Pelikan","Montblanc","Lamy","Leuchtturm","Staedtler","Rhodia","Pelikan","Montblanc","Lamy","Leuchtturm","Staedtler","Rhodia"];

function CounterStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="text-center">
      <motion.div className="shimmer-gold font-display text-4xl md:text-5xl font-bold mb-2"
        initial={{ opacity: 0, scale: 0.5 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, type: "spring" }} style={{ fontFamily: "'Playfair Display', serif" }}>
        {value}
      </motion.div>
      <p className="text-parchment/50 floating-label">{label}</p>
    </div>
  );
}

function BrandCard({ brand, index }: { brand: typeof brands[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 60 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}>
      <Link href={`/brands/${brand.id}`} className="block group">
        <div className="brand-card gold-border bg-ink-950/50 rounded-sm overflow-hidden">
          <div className="img-zoom h-56 relative">
            <Image src={brand.heroImage} alt={brand.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 400px" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
            <div className="absolute top-4 right-4"><span className="iconic-badge">{brand.category}</span></div>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-parchment group-hover:text-gold transition-colors duration-300" style={{ fontFamily: "'Playfair Display', serif" }}>{brand.name}</h3>
                <p className="floating-label mt-1">{brand.country} · Est. {brand.founded}</p>
              </div>
              <motion.div className="text-gold/40 group-hover:text-gold transition-colors duration-300 mt-1" whileHover={{ x: 4 }}><ArrowRight size={18} /></motion.div>
            </div>
            <p className="text-parchment/60 text-sm font-body leading-relaxed line-clamp-2">{brand.description}</p>
            <div className="pt-2 flex items-center gap-2 text-gold/50 text-xs font-mono">
              <span>{brand.products.length} iconic pieces</span><span>·</span><span>{brand.milestones.length} milestones</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (!marqueeRef.current) return;
    gsap.to(marqueeRef.current, { x: "-50%", duration: 30, ease: "none", repeat: -1 });
  }, []);

  return (
    <div className="bg-obsidian">
      <section ref={heroRef} className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image src={HERO_IMAGE} alt="Fine writing" fill className="object-cover" priority sizes="100vw" />
          <div className="hero-overlay absolute inset-0" />
          <div className="absolute inset-0 decorative-grid opacity-20" />
        </motion.div>
        <motion.div className="relative z-10 max-w-7xl mx-auto px-6 w-full" style={{ opacity: heroOpacity }}>
          <motion.p className="floating-label mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>Since 1838 · Fine Writing · Enduring Legacy</motion.p>
          <motion.h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-6"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3 }} style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="text-parchment block">The Art of</span>
            <span className="shimmer-gold block italic">Fine Writing</span>
          </motion.h1>
          <motion.p className="text-parchment/60 text-lg md:text-xl max-w-xl mb-10 font-body leading-relaxed"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            Discover two centuries of craftsmanship. From Pelikan's piston fillers to Montblanc's Meisterstück — the world's finest stationery, curated for the discerning hand.
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
            <Link href="/brands">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="magnetic-btn px-8 py-4 bg-gold text-obsidian font-semibold tracking-wider text-sm uppercase flex items-center gap-3 transition-colors duration-300"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Explore Brands <ArrowRight size={16} />
              </motion.button>
            </Link>
            <Link href="/about">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="magnetic-btn px-8 py-4 border border-parchment/20 text-parchment/70 hover:text-parchment hover:border-parchment/50 text-sm uppercase tracking-wider transition-all duration-300"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Our Story
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-parchment/30"
          animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <span className="floating-label">Scroll</span><ChevronDown size={18} />
        </motion.div>
      </section>

      <div className="py-5 bg-gold/5 border-y border-gold/10 overflow-hidden">
        <div className="flex" ref={marqueeRef} style={{ width: "200%" }}>
          {MARQUEE_BRANDS.map((b, i) => (
            <span key={i} className="inline-block px-8 font-display text-gold/30 text-lg font-bold tracking-widest uppercase whitespace-nowrap" style={{ fontFamily: "'Playfair Display', serif" }}>
              {b} <span className="text-gold/20">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="py-20 border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <CounterStat value="186+" label="Years of Heritage" />
            <CounterStat value="6" label="Iconic Brands" />
            <CounterStat value="30+" label="Legendary Products" />
            <CounterStat value="∞" label="Words Written" />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-16 space-y-4" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="floating-label">Our Curated Selection</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-parchment" style={{ fontFamily: "'Playfair Display', serif" }}>
              The Houses of <span className="shimmer-gold italic">Excellence</span>
            </h2>
            <p className="text-parchment/50 max-w-lg mx-auto font-body text-lg leading-relaxed">Six legendary brands, each with a century of mastery, brought together under one roof.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand, i) => <BrandCard key={brand.id} brand={brand} index={i} />)}
          </div>
          <div className="text-center mt-12">
            <Link href="/brands">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="px-10 py-4 border border-gold/30 text-gold hover:bg-gold/5 hover:border-gold/60 text-sm uppercase tracking-widest transition-all duration-300 flex items-center gap-3 mx-auto"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                View All Brands <ArrowRight size={15} />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&q=80&fit=crop" alt="Quote" fill className="object-cover opacity-20" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/70 to-obsidian" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="text-gold/40 text-6xl font-display mb-6" style={{ fontFamily: "'IM Fell English', serif" }}>"</p>
            <blockquote className="font-accent text-2xl md:text-4xl text-parchment/90 leading-relaxed italic mb-8" style={{ fontFamily: "'IM Fell English', serif" }}>
              A pen is more than a tool — it is the bridge between thought and eternity.
            </blockquote>
            <cite className="floating-label not-italic">— The InkHaus Manifesto</cite>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-10 text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="floating-label">Visual Archive</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Captured in <span className="shimmer-gold italic">Ink & Light</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600&q=80&fit=crop",
              "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80&fit=crop",
              "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&q=80&fit=crop",
              "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80&fit=crop",
              "https://images.unsplash.com/photo-1519219788971-8d9797e0928e?w=600&q=80&fit=crop",
              "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80&fit=crop",
              "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80&fit=crop",
              "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=600&q=80&fit=crop",
            ].map((src, i) => (
              <motion.div key={i} className="img-zoom aspect-square relative rounded-sm overflow-hidden gold-border"
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}>
                <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" sizes="300px" />
                <div className="absolute inset-0 bg-gold/0 hover:bg-gold/10 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-gold/10">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="space-y-6">
            <div className="flex justify-center mb-2">{[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-gold fill-gold" />)}</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-parchment" style={{ fontFamily: "'Playfair Display', serif" }}>
              Begin Your <span className="shimmer-gold italic">Collection</span>
            </h2>
            <p className="text-parchment/50 font-body text-lg leading-relaxed">Every great piece of writing began with the right instrument. Discover yours.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/brands"><motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="px-10 py-4 bg-gold text-obsidian font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors duration-300" style={{ fontFamily: "'Playfair Display', serif" }}>Explore Brands</motion.button></Link>
              <Link href="/contact"><motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="px-10 py-4 border border-gold/30 text-gold hover:border-gold/70 text-sm uppercase tracking-wider transition-all duration-300" style={{ fontFamily: "'Playfair Display', serif" }}>Get in Touch</motion.button></Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
