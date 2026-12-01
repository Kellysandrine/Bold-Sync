import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/images/BoldSync_logo_vertical.jpg" alt="BoldSync" />
          <p>A creative agency in Kigali, Rwanda. We design and build websites, with branding and creative design to match.</p>
          <a href="mailto:info@boldsyncrw.com">info@boldsyncrw.com</a>
        </div>
        <div className="footer-col">
          <span className="footer-label">Studio</span>
          <Link to="/studio">About the studio</Link>
          <Link to="/work">Selected work</Link>
          <Link to="/services">Services</Link>
        </div>
        <div className="footer-col">
          <span className="footer-label">Services</span>
          <Link to="/services#web-design-development">Web Design &amp; Development</Link>
          <Link to="/services#creative-direction">Creative Direction</Link>
          <Link to="/services#branding-printing">Branding &amp; Printing</Link>
        </div>
        <div className="footer-col">
          <span className="footer-label">Contact</span>
          <a href="mailto:info@boldsyncrw.com"><Mail size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} /> info@boldsyncrw.com</a>
          <span><MapPin size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px' }} /> Kigali, Rwanda</span>
          <Link to="/contact" className="btn btn-solid" style={{ marginTop: 8, width: 'fit-content' }}>
            Get a website quote
            <span className="btn-icon"><ArrowUpRight size={16} /></span>
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} BoldSync. All rights reserved.</span>
        <span>Kigali, Rwanda</span>
        <span>boldsyncrw.com</span>
      </div>
    </footer>
  );
}
