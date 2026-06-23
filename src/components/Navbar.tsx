import { useEffect, useState } from 'react';
import './Navbar.css';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Navbar = ({ currentPage, setCurrentPage }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProgramDropdownOpen, setIsProgramDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        {/* Logo */}
        <div className="navbar-brand">
          <img src="/logo.png" alt="Logo" style={{ height: '50px', width: '50px', objectFit: 'cover', borderRadius: '50%' }} />
          <span className="logo-title">Family Growth Hub</span>
        </div>
        
        {/* Desktop Links */}
        <div className="navbar-links">
          <a href="#" className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>Home</a>
          <a href="#" className={`nav-link ${currentPage === 'about' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}>About Us</a>
          <div className="nav-dropdown" onClick={() => setIsProgramDropdownOpen(!isProgramDropdownOpen)} onMouseLeave={() => setIsProgramDropdownOpen(false)}>
            <a href="#" className={`nav-link ${currentPage.startsWith('program') || currentPage === 'academy' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); }}>Program <span className="chevron">{isProgramDropdownOpen ? '▴' : '▾'}</span></a>
            <div className={`dropdown-menu ${isProgramDropdownOpen ? 'show' : ''}`}>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('programs-live'); setIsProgramDropdownOpen(false); }}>Live Transformational Programs</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('academy'); setIsProgramDropdownOpen(false); }}>Online Signature Program</a>
            </div>
          </div>
          <a href="#" className={`nav-link ${currentPage === 'updates' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('updates'); }}>Updates</a>
          <a href="#" className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('contact'); }}>Contacts</a>
        </div>

        {/* Actions */}
        <div className="navbar-actions">
          <button className="btn-primary" onClick={() => { setCurrentPage('booking'); setIsMobileMenuOpen(false); }}>Book Now</button>
          
          <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={isMobileMenuOpen ? "M18 6L6 18M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <a href="#" className={`mobile-link ${currentPage === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('home'); setIsMobileMenuOpen(false); }}>Home</a>
          <a href="#" className={`mobile-link ${currentPage === 'about' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('about'); setIsMobileMenuOpen(false); }}>About Us</a>
          <div className="mobile-link text-muted" style={{ fontWeight: 600, cursor: 'pointer' }} onClick={() => setIsProgramDropdownOpen(!isProgramDropdownOpen)}>Program {isProgramDropdownOpen ? '▴' : '▾'}</div>
          {isProgramDropdownOpen && (
            <>
              <a href="#" className={`mobile-link ${currentPage === 'programs-live' ? 'active' : ''}`} style={{ paddingLeft: '3rem', fontSize: '0.9rem' }} onClick={(e) => { e.preventDefault(); setCurrentPage('programs-live'); setIsMobileMenuOpen(false); setIsProgramDropdownOpen(false); }}>Live Transformational Programs</a>
              <a href="#" className={`mobile-link ${currentPage === 'academy' ? 'active' : ''}`} style={{ paddingLeft: '3rem', fontSize: '0.9rem' }} onClick={(e) => { e.preventDefault(); setCurrentPage('academy'); setIsMobileMenuOpen(false); setIsProgramDropdownOpen(false); }}>Online Signature Program</a>
            </>
          )}
          <a href="#" className={`mobile-link ${currentPage === 'updates' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('updates'); setIsMobileMenuOpen(false); }}>Updates</a>
          <a href="#" className={`mobile-link ${currentPage === 'contact' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setCurrentPage('contact'); setIsMobileMenuOpen(false); }}>Contacts</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
