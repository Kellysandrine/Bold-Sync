import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <Link className="brand-mark" to="/" aria-label="BoldSync home" onClick={closeMenu}>
        <img src="/images/boldsync-footer.webp" width={640} height={138} alt="BoldSync" />
      </Link>
      <div id="site-header-menu" className={`header-right ${menuOpen ? 'is-open' : ''}`}>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/work" onClick={closeMenu}>Work</NavLink>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <NavLink to="/studio" onClick={closeMenu}>Studio</NavLink>
        </nav>
        <Link className="btn btn-solid header-cta" to="/contact" onClick={closeMenu}>
          Get a quote
          <span className="btn-icon"><ArrowUpRight size={16} /></span>
        </Link>
      </div>
      <button
        className="menu-toggle"
        type="button"
        aria-controls="site-header-menu"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}
