import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { properties } from '../data/properties';
import { useParallaxOffset } from '../hooks/useParallaxOffset';
import ScrollReveal from './ScrollReveal';

export default function HeroSection() {
  const heroRef = useRef(null);
  const offset = useParallaxOffset(heroRef, 0.05);
  const heroProperty = properties.find((property) => property.featured) || properties[0];

  return (
    <section ref={heroRef} className="section-cinematic hero-cinematic">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroProperty.mainImage}
          alt={heroProperty.title}
          className="cinematic-image h-[112%] w-full object-cover"
          style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
        />
        <div className="absolute inset-0 bg-charcoal/42" />
        <div className="vignette-overlay absolute inset-0" />
        <div className="grain-overlay absolute inset-0" />
        <div className="soft-edge-shadow absolute inset-0" />
      </div>

      <div className="layout-shell relative z-10 flex min-h-screen items-end pb-20 pt-32 md:pb-24">
        <ScrollReveal className="max-w-4xl space-y-8">
          <p className="section-caption text-cream/80">Private Residential Archive</p>
          <h1 className="editorial-title text-cream">Legacy Properties. Timeless Value.</h1>
          <p className="max-w-2xl text-base font-light leading-relaxed text-cream/82 md:text-lg">
            Enter a curated sequence of residences selected for composure, permanence, and generational continuity.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/listings" className="btn-outline-gold text-cream">
              Enter Collection
            </Link>
            <Link to="/contact" className="btn-outline-gold-muted text-cream/88">
              Private Inquiry
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}