import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 bg-cream py-10">
      <div className="layout-shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-heading text-xl tracking-[0.12em] text-charcoal">Velmora Estates</p>
          <p className="mt-2 max-w-lg text-sm font-light leading-relaxed text-charcoal/65">
            A private curatorial advisory for enduring residential assets.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-[11px] uppercase tracking-[0.2em] text-charcoal/65 md:items-end">
          <div className="flex flex-wrap gap-5">
            <Link to="/" className="hover:text-muted-gold transition-colors duration-500">Home</Link>
            <Link to="/listings" className="hover:text-muted-gold transition-colors duration-500">Listings</Link>
            <Link to="/about" className="hover:text-muted-gold transition-colors duration-500">About</Link>
            <Link to="/contact" className="hover:text-muted-gold transition-colors duration-500">Contact</Link>
          </div>
          <p>© {new Date().getFullYear()} Velmora Estates</p>
        </div>
      </div>
    </footer>
  );
}