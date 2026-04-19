"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { toggleWishlist } from "@/store";
import { brands } from "@/data/brands";

export default function CollectionsPage() {
  const wishlist = useSelector((s: RootState) => s.inkhaus.wishlist);
  const dispatch = useDispatch();

  const allProducts = brands.flatMap(b => b.products.map(p => ({ ...p, brandName: b.name, brandId: b.id })));
  const wishedProducts = allProducts.filter(p => wishlist.includes(p.id));
  const iconicProducts = allProducts.filter(p => p.iconic);

  return (
    <div className="bg-obsidian min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 border-b border-gold/10 relative overflow-hidden">
        <div className="absolute inset-0 decorative-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <motion.p className="floating-label mb-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Curated For You</motion.p>
          <motion.h1 className="font-display text-5xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Your <span className="shimmer-gold italic">Collection</span>
          </motion.h1>
          <motion.p className="text-parchment/50 text-lg font-body max-w-xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            Save the pieces that move you. Your personal cabinet of writing curiosities.
          </motion.p>
        </div>
      </section>

      {/* Wishlist */}
      <section className="py-16 border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <Heart size={18} className="text-crimson fill-crimson" />
            <h2 className="font-display text-2xl font-bold text-parchment" style={{ fontFamily: "'Playfair Display', serif" }}>
              Saved Pieces
            </h2>
            <span className="ml-2 bg-gold/10 border border-gold/30 text-gold text-xs font-mono px-2 py-1 rounded-sm">{wishlist.length}</span>
          </div>

          {wishedProducts.length === 0 ? (
            <motion.div className="text-center py-20 border border-gold/10 rounded-sm bg-ink-950/20"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Heart size={40} className="text-parchment/10 mx-auto mb-4" />
              <p className="text-parchment/30 font-body text-lg italic mb-4">Your collection is empty</p>
              <Link href="/brands">
                <button className="px-6 py-3 border border-gold/30 text-gold hover:bg-gold/5 text-sm font-mono uppercase tracking-widest transition-all">
                  Explore Brands
                </button>
              </Link>
            </motion.div>
          ) : (
            <AnimatePresence>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {wishedProducts.map((product, i) => (
                  <motion.div key={product.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.05 }}
                    className="brand-card gold-border bg-ink-950/50 rounded-sm overflow-hidden group">
                    <div className="img-zoom relative h-44">
                      <Image src={product.image} alt={product.name} fill className="object-cover" sizes="300px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian to-transparent" />
                      <motion.button onClick={() => dispatch(toggleWishlist(product.id))}
                        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-obsidian/80 flex items-center justify-center">
                        <X size={12} className="text-parchment/60 hover:text-crimson transition-colors" />
                      </motion.button>
                    </div>
                    <div className="p-4">
                      <Link href={`/brands/${product.brandId}`} className="floating-label hover:text-gold transition-colors">{product.brandName}</Link>
                      <h3 className="font-display font-bold text-parchment mt-1 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{product.name}</h3>
                      <p className="text-parchment/40 text-xs font-mono mt-1">{product.year} · {product.category}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* All Iconic Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="floating-label mb-3">Hall of Fame</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              The <span className="shimmer-gold italic">Iconic</span> Collection
            </h2>
            <p className="text-parchment/40 mt-4 font-body">Every piece that changed the history of fine writing.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {iconicProducts.map((product, i) => {
              const wished = wishlist.includes(product.id);
              return (
                <motion.div key={product.id} className="brand-card gold-border bg-ink-950/40 rounded-sm overflow-hidden group"
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}>
                  <div className="img-zoom relative h-52">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="400px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian to-transparent" />
                    <div className="absolute top-3 left-3"><span className="iconic-badge">✦ Iconic</span></div>
                    <motion.button onClick={() => dispatch(toggleWishlist(product.id))}
                      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-obsidian/80 flex items-center justify-center">
                      <Heart size={14} className={wished ? "fill-crimson text-crimson" : "text-parchment/50"} />
                    </motion.button>
                  </div>
                  <div className="p-5">
                    <Link href={`/brands/${(product as any).brandId}`} className="floating-label hover:text-gold transition-colors">{(product as any).brandName}</Link>
                    <h3 className="font-display font-bold text-parchment mt-1 group-hover:text-gold transition-colors"
                      style={{ fontFamily: "'Playfair Display', serif" }}>{product.name}</h3>
                    <p className="text-parchment/50 text-sm font-body mt-2 leading-relaxed line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gold/10">
                      <span className="text-gold/50 font-mono text-xs">{product.year}</span>
                      <Link href={`/brands/${(product as any).brandId}`} className="flex items-center gap-1 text-gold/50 hover:text-gold text-xs font-mono transition-colors">
                        View Brand <ArrowRight size={10} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
