import { useMemo, useState } from 'react';
import EditorialPropertySection from '../components/EditorialPropertySection';
import ScrollReveal from '../components/ScrollReveal';
import { categories, properties } from '../data/properties';

const defaultFilters = {
  priceRange: 'all',
  bedrooms: 'all',
  category: 'all',
  location: '',
};

function matchesPrice(price, range) {
  if (range === 'all') {
    return true;
  }

  const [min, max] = range.split('-').map(Number);
  return price >= min && price <= max;
}

export default function Listings() {
  const [filters, setFilters] = useState(defaultFilters);
  const locations = useMemo(() => [...new Set(properties.map((property) => property.location))], []);

  function onFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const locationMatch =
        !filters.location || property.location.toLowerCase().includes(filters.location.trim().toLowerCase());
      const categoryMatch = filters.category === 'all' || property.category === filters.category;
      const bedroomsMatch = filters.bedrooms === 'all' || property.bedrooms >= Number(filters.bedrooms);
      const priceMatch = matchesPrice(property.price, filters.priceRange);

      return locationMatch && categoryMatch && bedroomsMatch && priceMatch;
    });
  }, [filters]);

  return (
    <>
      <section className="section-canvas section-canvas-light pt-24">
        <div className="layout-shell flex min-h-screen items-center py-20">
          <ScrollReveal className="w-full">
            <p className="section-caption text-charcoal/55">Portfolio Journal</p>
            <h1 className="editorial-title mt-4 text-charcoal">Curated Residences</h1>
            <p className="mt-8 max-w-3xl text-base font-light leading-relaxed text-charcoal/72 md:text-lg">
              Browse one residence at a time. Adjust the lens quietly, then continue through the sequence.
            </p>

            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <label className="filter-field">
                <span>Price</span>
                <select value={filters.priceRange} onChange={(event) => onFilterChange('priceRange', event.target.value)}>
                  <option value="all">All</option>
                  <option value="0-2000000">Up to $2M</option>
                  <option value="2000000-5000000">$2M - $5M</option>
                  <option value="5000000-10000000">$5M - $10M</option>
                  <option value="10000000-999999999">$10M+</option>
                </select>
              </label>

              <label className="filter-field">
                <span>Bedrooms</span>
                <select value={filters.bedrooms} onChange={(event) => onFilterChange('bedrooms', event.target.value)}>
                  <option value="all">Any</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                  <option value="6">6+</option>
                </select>
              </label>

              <label className="filter-field">
                <span>Category</span>
                <select value={filters.category} onChange={(event) => onFilterChange('category', event.target.value)}>
                  <option value="all">All</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="filter-field">
                <span>Location</span>
                <input
                  value={filters.location}
                  onChange={(event) => onFilterChange('location', event.target.value)}
                  list="editorial-locations"
                  placeholder="City or region"
                />
                <datalist id="editorial-locations">
                  {locations.map((location) => (
                    <option key={location} value={location} />
                  ))}
                </datalist>
              </label>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-charcoal/58">
              <span>{filteredProperties.length} Properties</span>
              <button
                type="button"
                onClick={() => setFilters(defaultFilters)}
                className="btn-outline-gold-muted text-charcoal"
              >
                Reset Filters
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {filteredProperties.length === 0 ? (
        <section className="section-canvas section-canvas-dark">
          <div className="layout-shell flex min-h-screen items-center py-20">
            <ScrollReveal className="max-w-2xl text-cream">
              <p className="section-caption text-cream/62">No Match</p>
              <h2 className="editorial-title">No residences align with the current criteria.</h2>
              <p className="mt-6 text-base font-light leading-relaxed text-cream/76">
                Refine location, category, or bedroom count to continue the collection.
              </p>
            </ScrollReveal>
          </div>
        </section>
      ) : (
        filteredProperties.map((property, index) => (
          <EditorialPropertySection
            key={property.id}
            property={property}
            index={index}
            badge={`Residence ${String(index + 1).padStart(2, '0')}`}
          />
        ))
      )}
    </>
  );
}