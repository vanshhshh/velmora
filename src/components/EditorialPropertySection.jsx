import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { useParallaxOffset } from '../hooks/useParallaxOffset';
import ScrollReveal from './ScrollReveal';

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

export default function EditorialPropertySection({ property, badge, index = 0 }) {
  const sectionRef = useRef(null);
  const offset = useParallaxOffset(sectionRef, 0.05);

  return (
    <section ref={sectionRef} className="section-cinematic">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={property.mainImage}
          alt={property.title}
          className="cinematic-image h-[112%] w-full object-cover"
          loading={index < 2 ? 'eager' : 'lazy'}
          style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.06)` }}
        />
        <div className="absolute inset-0 bg-charcoal/44" />
        <div className="vignette-overlay absolute inset-0" />
        <div className="grain-overlay absolute inset-0" />
        <div className="soft-edge-shadow absolute inset-0" />
      </div>

      <div className="layout-shell relative z-10 flex min-h-screen items-end pb-20 pt-32 md:pb-24">
        <ScrollReveal className="max-w-3xl space-y-6">
          {badge && <p className="section-caption text-cream/90">{badge}</p>}
          <p className="section-caption text-cream/70">{property.location}</p>

          <h2 className="editorial-title text-cream">{property.title}</h2>

          <p className="max-w-xl text-sm font-light leading-relaxed text-cream/82 md:text-base">
            {property.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.2em] text-cream/80 md:gap-3 md:text-[11px]">
            <span className="spec-pill">{property.bedrooms} Beds</span>
            <span className="spec-pill">{property.bathrooms} Baths</span>
            <span className="spec-pill">{property.area.toLocaleString()} Sq Ft</span>
            <span className="spec-pill">{property.lotSize}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-3">
            <p className="font-heading text-2xl tracking-[0.08em] text-cream md:text-3xl">{formatPrice(property.price)}</p>
            <Link to={`/listings/${property.id}`} className="btn-outline-gold">
              Inquire
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}