"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const VALUES = [
  { icon: "✒", title: "Craftsmanship", desc: "We celebrate brands that treat manufacturing as an art form, where every component is machined to exacting tolerances." },
  { icon: "📜", title: "Heritage", desc: "History matters. The stories behind every pen and notebook enrich the experience of using them." },
  { icon: "✦", title: "Curation", desc: "We don't carry everything. We carry only what we'd be proud to recommend to a close friend." },
  { icon: "♾", title: "Permanence", desc: "In a disposable world, we celebrate objects built to last — and writing that endures." },
];

const TEAM = [
  { name: "Elara Voss", role: "Founder & Chief Curator", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&fit=crop&crop=face" },
  { name: "Marcus Thein", role: "Head of Heritage", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&fit=crop&crop=face" },
  { name: "Nadia Orloff", role: "Brand Archivist", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80&fit=crop&crop=face" },
];

export default function AboutPage() {
  const manifestoRef = useRef(null);
  const manifestoInView = useInView(manifestoRef, { once: true });

  return (
    <div className="bg-obsidian min-h-screen pt-24">
      {/* Hero */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 decorative-grid opacity-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block">
          <div className="relative h-full">
            <Image src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=900&q=85&fit=crop" alt="About InkHaus" fill className="object-cover opacity-30" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian to-transparent" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.p className="floating-label mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Who We Are</motion.p>
          <motion.h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-8 max-w-2xl"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            style={{ fontFamily: "'Playfair Display', serif" }}>
            A Letter to the<br /><span className="shimmer-gold italic">Written Word</span>
          </motion.h1>
          <motion.p className="text-parchment/60 text-xl font-body leading-relaxed max-w-lg"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            InkHaus was founded on a simple belief: that the act of writing by hand is one of the most profound ways humans connect with their thoughts, their memories, and each other.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div className="space-y-6" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <div className="ornament-divider mb-6">
                <span className="text-gold/40 text-xs font-mono tracking-widest">OUR ORIGIN</span>
              </div>
              <p className="text-parchment/70 font-body text-lg leading-relaxed">
                It started with a single pen — a Pelikan M400 inherited from a grandfather who had carried it through decades of correspondence, contracts, and quiet journaling. That pen sparked a decade-long obsession with the craft of fine writing.
              </p>
              <p className="text-parchment/60 font-body leading-relaxed">
                InkHaus was born to share that obsession. We believe that behind every great pen brand is a philosophy of care — for the user's hand, for the page it touches, and for the words it will carry forward into time.
              </p>
              <p className="text-parchment/60 font-body leading-relaxed">
                We partner with six of the world's most storied stationery makers. Not because they're the most famous, but because their heritage is real, their craft is uncompromising, and their instruments reward a lifetime of use.
              </p>
            </motion.div>
            <motion.div className="grid grid-cols-2 gap-4" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              {[
                "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=500&q=80&fit=crop",
                "https://images.unsplash.com/photo-1519219788971-8d9797e0928e?w=500&q=80&fit=crop",
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&q=80&fit=crop",
                "https://images.unsplash.com/photo-1531346680769-a1d79b57de5c?w=500&q=80&fit=crop",
              ].map((src, i) => (
                <div key={i} className={`img-zoom relative rounded-sm overflow-hidden gold-border ${i === 0 ? "row-span-2" : "h-32"}`} style={{ height: i === 0 ? "280px" : "132px" }}>
                  <Image src={src} alt={`Story ${i}`} fill className="object-cover" sizes="250px" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="floating-label mb-3">What We Stand For</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our <span className="shimmer-gold italic">Values</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} className="p-8 gold-border bg-ink-950/30 rounded-sm hover:bg-ink-950/60 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}>
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-display font-bold text-gold text-lg mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{v.title}</h3>
                <p className="text-parchment/55 font-body text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section ref={manifestoRef} className="py-24 bg-ink-950/30 border-y border-gold/10 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1465929006919-3b69f1aa1604?w=1600&q=80&fit=crop" alt="Manifesto" fill className="object-cover opacity-10" sizes="100vw" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0 }} animate={manifestoInView ? { opacity: 1 } : {}}>
            <p className="floating-label mb-6">The InkHaus Manifesto</p>
            {[
              "Write as if every word matters — because it does.",
              "Choose instruments that outlast trends.",
              "Honor the brands that honor their craft.",
              "Leave a trail of ink worth following.",
            ].map((line, i) => (
              <motion.p key={i} className="font-accent text-2xl md:text-3xl text-parchment/80 italic leading-relaxed mb-4"
                style={{ fontFamily: "'IM Fell English', serif" }}
                initial={{ opacity: 0, x: -20 }}
                animate={manifestoInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.2, duration: 0.6 }}>
                {line}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-16" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="floating-label mb-3">The People Behind the Pen</p>
            <h2 className="font-display text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our <span className="shimmer-gold italic">Team</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {TEAM.map((member, i) => (
              <motion.div key={member.name} className="text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <div className="img-zoom w-36 h-36 rounded-full overflow-hidden mx-auto mb-4 border-2 border-gold/30">
                  <div className="relative w-full h-full">
                    <Image src={member.image} alt={member.name} fill className="object-cover" sizes="144px" />
                  </div>
                </div>
                <h3 className="font-display font-bold text-parchment" style={{ fontFamily: "'Playfair Display', serif" }}>{member.name}</h3>
                <p className="floating-label mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-gold/10 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-6">
            <h2 className="font-display text-4xl font-bold text-parchment" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ready to Begin?
            </h2>
            <p className="text-parchment/50 font-body text-lg">Explore our curated brands and find the instrument that speaks to you.</p>
            <Link href="/brands">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="px-10 py-4 bg-gold text-obsidian font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors duration-300 inline-flex items-center gap-3 mt-4"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Explore Brands <ArrowRight size={16} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
