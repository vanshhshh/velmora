import ScrollReveal from '../components/ScrollReveal';

const timeline = [
  {
    year: '2011',
    title: 'Velmora Founded',
    description: 'Established as a discreet advisory for residential assets intended to remain relevant across generations.',
  },
  {
    year: '2015',
    title: 'Multi-Market Expansion',
    description: 'Coverage extended across New York, California, Florida, and selected countryside enclaves.',
  },
  {
    year: '2019',
    title: 'Legacy Desk',
    description: 'Formalized long-horizon planning for families balancing acquisition, stewardship, and transfer.',
  },
  {
    year: '2024',
    title: 'International Advisory Network',
    description: 'Integrated legal and estate partners to support confidential cross-border ownership.',
  },
];

export default function About() {
  return (
    <>
      <section className="section-canvas section-canvas-light pt-24">
        <div className="layout-shell flex min-h-screen items-center py-20">
          <ScrollReveal className="max-w-5xl">
            <p className="section-caption text-charcoal/55">Velmora Archive</p>
            <h1 className="editorial-title text-charcoal">Advisory as cultural stewardship.</h1>
            <p className="mt-8 max-w-3xl text-base font-light leading-relaxed text-charcoal/72 md:text-lg">
              We believe exceptional residences deserve deliberate owners. Our process is patient, methodical, and
              grounded in permanence over momentum.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {timeline.map((item, index) => (
        <section key={item.year} className={`section-canvas ${index % 2 === 0 ? 'section-canvas-dark' : 'section-canvas-light'}`}>
          <div className="layout-shell flex min-h-screen items-center py-20">
            <ScrollReveal className={`max-w-4xl ${index % 2 === 0 ? 'text-cream' : 'text-charcoal'}`}>
              <p className={`section-caption ${index % 2 === 0 ? 'text-cream/65' : 'text-charcoal/55'}`}>{item.year}</p>
              <h2 className="editorial-title mt-4">{item.title}</h2>
              <p className={`mt-8 max-w-2xl text-base font-light leading-relaxed md:text-lg ${index % 2 === 0 ? 'text-cream/78' : 'text-charcoal/72'}`}>
                {item.description}
              </p>
            </ScrollReveal>
          </div>
        </section>
      ))}

      <section className="section-cinematic">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1400&h=1800&q=80"
            alt="Founder portrait"
            className="cinematic-image h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-charcoal/44" />
          <div className="vignette-overlay absolute inset-0" />
          <div className="grain-overlay absolute inset-0" />
        </div>

        <div className="layout-shell relative z-10 flex min-h-screen items-end pb-20 pt-32 md:pb-24">
          <ScrollReveal className="max-w-3xl text-cream">
            <p className="section-caption text-cream/72">Founder</p>
            <h2 className="editorial-title mt-4">Adrian Velmora</h2>
            <p className="mt-8 text-base font-light leading-relaxed text-cream/82 md:text-lg">
              After two decades advising institutional and private capital, Adrian established Velmora as a studio for
              families who value architectural integrity as part of financial legacy.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}