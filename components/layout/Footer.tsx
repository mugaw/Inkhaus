"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Globe2, Share2, Globe, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Brands: [
    { label: "Pelikan", href: "/brands/pelikan" },
    { label: "Montblanc", href: "/brands/montblanc" },
    { label: "Lamy", href: "/brands/lamy" },
    { label: "Leuchtturm1917", href: "/brands/leuchtturm" },
    { label: "Staedtler", href: "/brands/staedtler" },
    { label: "Rhodia", href: "/brands/rhodia" },
  ],
  Explore: [
    { label: "Collections", href: "/collections" },
    { label: "Our Story", href: "/about" },
    { label: "Brand Histories", href: "/brands" },
    { label: "Contact Us", href: "/contact" },
  ],
  Categories: [
    { label: "Fountain Pens", href: "/brands?cat=Fountain+Pens" },
    { label: "Luxury Pens", href: "/brands?cat=Luxury+Pens" },
    { label: "Notebooks", href: "/brands?cat=Notebooks" },
    { label: "Drawing Tools", href: "/brands?cat=Drawing+%26+Sketching" },
    { label: "Notepads", href: "/brands?cat=Notepads" },
  ],
};

export function Footer() {
  return (
    <footer className="relative bg-ink-950 border-t border-gold/10 overflow-hidden">
      <div className="absolute inset-0 decorative-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <path d="M16 2 L20 12 L30 12 L22 19 L25 30 L16 24 L7 30 L10 19 L2 12 L12 12 Z"
                  fill="none" stroke="#c9a84c" strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="16" cy="16" r="4" fill="#c9a84c" opacity="0.3" />
              </svg>
              <span className="shimmer-gold font-bold text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>InkHaus</span>
            </Link>
            <p className="text-parchment/50 text-base leading-relaxed max-w-xs font-body">
              Curating the world's finest writing instruments and stationery. Where craftsmanship meets the written word.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Globe2, href: "#" },
                { icon: Share2, href: "#" },
                { icon: Globe, href: "#" },
                { icon: Mail, href: "/contact" },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a key={i} href={href} whileHover={{ y: -3 }}
                  className="w-9 h-9 border border-gold/20 rounded-full flex items-center justify-center text-parchment/40 hover:border-gold/60 hover:text-gold transition-colors duration-300">
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
            <div className="space-y-2 text-parchment/40 text-sm font-mono">
              <div className="flex items-center gap-2"><MapPin size={12} className="text-gold/60" /><span>Vienna, Austria · Est. 1838</span></div>
              <div className="flex items-center gap-2"><Phone size={12} className="text-gold/60" /><span>+43 1 234 5678</span></div>
              <div className="flex items-center gap-2"><Mail size={12} className="text-gold/60" /><span>hello@inkhaus.com</span></div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="space-y-5">
              <h4 className="text-gold font-display font-semibold text-sm tracking-widest uppercase" style={{ fontFamily: "'Playfair Display', serif" }}>{section}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link href={link.href} className="ink-underline text-parchment/50 hover:text-parchment/90 text-sm transition-colors duration-300 font-body">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="ornament-divider py-2">
          <span className="text-gold/40 text-xs font-mono tracking-widest">✦ INKHAUS ✦</span>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="text-center md:text-left">
            <p className="text-parchment/60 text-sm font-body italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              This work of art is made with{" "}
              <span className="heartbeat inline-block" style={{ color: "#e63946", fontSize: "1.1em" }} aria-label="beating heart">♥️</span>
              {" "}by{" "}
              <span className="shimmer-gold font-semibold not-italic" style={{ fontFamily: "'Playfair Display', serif" }}>MuGaw</span>
            </p>
          </motion.div>
          <p className="text-parchment/30 text-xs font-mono tracking-wider text-center md:text-right">
            All rights reserved © {new Date().getFullYear()} InkHaus · MuGaw
          </p>
        </div>
      </div>
    </footer>
  );
}
