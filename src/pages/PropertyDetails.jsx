import { Link, useParams } from 'react-router-dom';
import { useRef } from 'react';
import EditorialPropertySection from '../components/EditorialPropertySection';
import InquiryForm from '../components/InquiryForm';
import ScrollReveal from '../components/ScrollReveal';
import { properties } from '../data/properties';
import { useParallaxOffset } from '../hooks/useParallaxOffset';

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => item.id === Number(id));

  if (!property) {
    return (
      <section className="section-canvas section-canvas-light pt-24">
        <div className="layout-shell flex min-h-screen items-center py-20">
          <div className="max-w-xl space-y-8">
            <p className="section-caption text-charcoal/60">Archive Error</p>
            <h1 className="editorial-title text-charcoal">Residence not found.</h1>
            <Link to="/listings" className="btn-outline-gold-muted text-charcoal">
              Return to Collection
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const heroRef = useRef(null);
  const heroOffset = useParallaxOffset(heroRef, 0.05);

  const similarProperties = properties
    .filter((item) => item.category === property.category && item.id !== property.id)
    .slice(0, 2);

  const specs = [
    `${property.bedrooms} Bedrooms`,
    `${property.bathrooms} Bathrooms`,
    `${property.area.toLocaleString()} Sq Ft`,
    property.lotSize,
    `Built ${property.yearBuilt}`,
    property.category,
  ];

  return (
    <>
      <section ref={heroRef} className="section-cinematic">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={property.mainImage}
            alt={property.title}
            className="cinematic-image h-[112%] w-full object-cover"
            style={{ transform: `translate3d(0, ${heroOffset}px, 0) scale(1.08)` }}
          />
          <div className="absolute inset-0 bg-charcoal/45" />
          <div className="vignette-overlay absolute inset-0" />
          <div className="grain-overlay absolute inset-0" />
          <div className="soft-edge-shadow absolute inset-0" />
        </div>

        <div className="layout-shell relative z-10 flex min-h-screen items-end pb-20 pt-32 md:pb-24">
          <ScrollReveal className="max-w-4xl space-y-6">
            <p className="section-caption text-cream/78">{property.location}</p>
            <h1 className="editorial-title text-cream">{property.title}</h1>
            <p className="font-heading text-2xl tracking-[0.08em] text-cream md:text-3xl">{formatPrice(property.price)}</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-canvas section-canvas-light">
        <div className="layout-shell flex min-h-screen items-center py-20">
          <div className="grid w-full gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <ScrollReveal className="space-y-8">
              <p className="section-caption text-charcoal/55">Residence Profile</p>
              <h2 className="editorial-title text-charcoal">Architectural Details</h2>
              <p className="max-w-2xl text-base font-light leading-relaxed text-charcoal/72 md:text-lg">
                {property.longDescription}
              </p>
              <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.18em] text-charcoal/62 md:text-[11px]">
                {specs.map((spec) => (
                  <span key={spec} className="spec-pill spec-pill-light">
                    {spec}
                  </span>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <InquiryForm title={property.title} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {property.gallery.slice(0, 3).map((image, index) => (
        <section key={image} className="section-cinematic">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={image}
              alt={`${property.title} gallery view ${index + 1}`}
              className="cinematic-image h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-charcoal/34" />
            <div className="vignette-overlay absolute inset-0" />
            <div className="grain-overlay absolute inset-0" />
          </div>

          <div className="layout-shell relative z-10 flex min-h-screen items-end pb-20 pt-32 md:pb-24">
            <ScrollReveal className="max-w-2xl">
              <p className="section-caption text-cream/72">Gallery {String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 font-heading text-4xl tracking-[0.08em] text-cream md:text-6xl">
                {property.title}
              </h3>
            </ScrollReveal>
          </div>
        </section>
      ))}

      {similarProperties.map((item, index) => (
        <EditorialPropertySection
          key={item.id}
          property={item}
          index={index}
          badge="Related Residence"
        />
      ))}
    </>
  );
}