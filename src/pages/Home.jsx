import { Link } from 'react-router-dom';
import EditorialPropertySection from '../components/EditorialPropertySection';
import HeroSection from '../components/HeroSection';
import ScrollReveal from '../components/ScrollReveal';
import { properties } from '../data/properties';

export default function Home() {
  const featured = properties.filter((property) => property.featured).slice(0, 4);

  return (
    <>
      <HeroSection />

      <section className="section-canvas section-canvas-light">
        <div className="layout-shell flex min-h-screen items-center py-20">
          <ScrollReveal className="max-w-5xl">
            <p className="section-caption text-charcoal/55">Curatorial Philosophy</p>
            <h2 className="editorial-title text-charcoal">
              Stewardship over spectacle. Permanence over pace.
            </h2>
            <p className="mt-8 max-w-3xl text-base font-light leading-relaxed text-charcoal/72 md:text-lg">
              Velmora approaches residential acquisition as a long-horizon cultural asset. Each estate is considered for
              architectural substance, enduring utility, and the quiet confidence expected of a family legacy holding.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {featured.map((property, index) => (
        <EditorialPropertySection
          key={property.id}
          property={property}
          index={index}
          badge={`Exhibition ${String(index + 1).padStart(2, '0')}`}
        />
      ))}

      <section className="section-canvas section-canvas-dark">
        <div className="layout-shell flex min-h-screen items-center py-20">
          <ScrollReveal className="max-w-4xl space-y-8 text-cream">
            <p className="section-caption text-cream/65">Private Access</p>
            <h2 className="editorial-title">Begin a discreet advisory conversation.</h2>
            <p className="max-w-2xl text-base font-light leading-relaxed text-cream/78 md:text-lg">
              Share your preferred geography, time horizon, and acquisition brief. A senior advisor will respond with
              a measured, confidential next step.
            </p>
            <Link to="/contact" className="btn-outline-gold text-cream">
              Request Consultation
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}