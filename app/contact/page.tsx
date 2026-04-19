"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Clock, Send, Check } from "lucide-react";

const TOPICS = ["Brand Inquiry", "Product Question", "Press & Media", "Collaboration", "General"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = (field: string) =>
    `w-full bg-ink-950/60 border ${focused === field ? "border-gold/60" : "border-gold/20"} text-parchment placeholder-parchment/25 px-4 py-3 font-body text-base outline-none transition-all duration-200 rounded-sm focus:bg-ink-950/80`;

  return (
    <div className="bg-obsidian min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 decorative-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.p className="floating-label mb-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>We'd Love to Hear From You</motion.p>
          <motion.h1 className="font-display text-5xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Send Us <span className="shimmer-gold italic">a Letter</span>
          </motion.h1>
          <motion.p className="text-parchment/50 text-lg font-body max-w-lg mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            Whether you have a question about a brand, a product, or just want to talk about fine writing — we're here.
          </motion.p>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <motion.div className="lg:col-span-2 space-y-8" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            {/* Map image placeholder */}
            <div className="relative h-52 rounded-sm overflow-hidden gold-border">
              <Image src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80&fit=crop" alt="Location" fill className="object-cover opacity-60" sizes="500px" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <p className="text-gold font-display font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>InkHaus</p>
                <p className="floating-label">Vienna, Austria</p>
              </div>
            </div>

            {[
              { icon: MapPin, title: "Visit Us", lines: ["Kärntner Straße 12", "1010 Vienna, Austria"] },
              { icon: Mail, title: "Write to Us", lines: ["hello@inkhaus.com", "press@inkhaus.com"] },
              { icon: Clock, title: "Hours", lines: ["Mon–Fri: 10am – 7pm", "Sat: 11am – 5pm"] },
            ].map(({ icon: Icon, title, lines }) => (
              <div key={title} className="flex gap-4 p-5 gold-border bg-ink-950/30 rounded-sm hover:bg-ink-950/50 transition-colors duration-300">
                <div className="w-10 h-10 rounded-sm bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-parchment mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h3>
                  {lines.map(l => <p key={l} className="text-parchment/50 font-body text-sm">{l}</p>)}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div className="lg:col-span-3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
            <div className="p-8 md:p-10 gold-border bg-ink-950/30 rounded-sm">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div key="success" className="text-center py-16 space-y-6"
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                    <motion.div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto"
                      animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: 2 }}>
                      <Check size={28} className="text-gold" />
                    </motion.div>
                    <h3 className="font-display text-3xl font-bold text-parchment" style={{ fontFamily: "'Playfair Display', serif" }}>
                      Message <span className="shimmer-gold italic">Received</span>
                    </h3>
                    <p className="text-parchment/50 font-body text-lg max-w-sm mx-auto">
                      We'll reply within 24 hours. In the meantime, feel free to explore our brands.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="px-6 py-3 border border-gold/30 text-gold hover:bg-gold/5 text-sm font-mono uppercase tracking-widest transition-all mt-4">
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="ornament-divider mb-2">
                      <span className="text-gold/40 text-xs font-mono tracking-widest">YOUR MESSAGE</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="floating-label block">Your Name</label>
                        <input type="text" required placeholder="Firstname Lastname"
                          className={inputClass("name")}
                          value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                          onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} />
                      </div>
                      <div className="space-y-2">
                        <label className="floating-label block">Email Address</label>
                        <input type="email" required placeholder="you@example.com"
                          className={inputClass("email")}
                          value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                          onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="floating-label block">Topic</label>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map(t => (
                          <motion.button type="button" key={t} onClick={() => setForm(f => ({ ...f, topic: t }))}
                            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            className={`px-4 py-2 text-xs font-mono tracking-wider border rounded-sm transition-all duration-200 ${
                              form.topic === t ? "border-gold bg-gold/15 text-gold" : "border-gold/20 text-parchment/40 hover:border-gold/40"
                            }`}>{t}</motion.button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="floating-label block">Your Message</label>
                      <textarea required rows={6} placeholder="Tell us what's on your mind..."
                        className={`${inputClass("message")} resize-none`}
                        value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
                    </div>
                    <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-gold text-obsidian font-semibold text-sm uppercase tracking-wider hover:bg-gold-light transition-colors duration-300 flex items-center justify-center gap-3"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      Send Message <Send size={15} />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
