import './Footer.css';

interface FooterProps {
  setCurrentPage?: (page: string) => void;
}

const Footer = ({ setCurrentPage }: FooterProps) => {
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault();
    if (setCurrentPage && page) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <img src="/logo.png" alt="Logo" style={{ height: '60px', width: '60px', objectFit: 'cover', borderRadius: '50%' }} />
              <span className="logo-title text-white">Family Growth Hub</span>
            </div>
            <p className="footer-desc text-muted hc-mt-4">
              Transforming Families. Empowering Generations. Building the Ummah.
            </p>
          </div>

          {/* Links Columns */}
          <div className="footer-links-col">
            <h4 className="footer-title">Subscribe</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => handleNavigation(e, 'home')}>Home</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'about')}>About Us</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'program-hub')}>Program</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'updates')}>Updates</a></li>
            </ul>
          </div>
          
          <div className="footer-links-col">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-links">
              <li><a href="tel:+1800123456">+91 9426527408</a></li>
              <li><a href="mailto:support@familyhub.com">support@familyhub.com</a></li>
              <li><span style={{ color: 'var(--text-muted)' }}>Darul Uloom Anwar Raza<br/>Navsari Gujarat 396-445</span></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => handleNavigation(e, 'contact')}>Contact Us</a></li>
              {/* <li><a href="#">Help Center</a></li> */}
              <li><a href="#" onClick={(e) => handleNavigation(e, 'privacy')}>Privacy Policy</a></li>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'terms')}>Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-social">
            <a href="https://www.instagram.com/family_growth_hub/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.youtube.com/@FamilyGrowthHub11" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
            <a href="https://www.linkedin.com/in/family-growth-hub-12a785394/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://x.com/familygrowthhub" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="X (Twitter)">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://in.pinterest.com/familygrowthhub/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Pinterest">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.168 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.604 0 12.017 0z"/></svg>
            </a>
            <a href="https://www.threads.com/@family_growth_hub?hl=en" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Threads">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>
            </a>
          </div>
          <p className="copyright text-muted">
            © Copyright 2024. All rights reserved. Powered by FamilyHub
            {' | '}<a href="#" onClick={(e) => handleNavigation(e, 'admin')} style={{ color: 'inherit', textDecoration: 'none', opacity: 0.5, fontSize: '0.85rem' }}>Admin Dashboard</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
