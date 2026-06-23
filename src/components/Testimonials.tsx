import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="bottom-section container section-padding">
      <div className="bottom-grid">
        {/* Left Column */}
        <div className="bottom-left">
          <div className="wall-of-love">
            <h3 className="section-subtitle">TESTIMONIALS</h3>
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">This course transformed my relationship with my children. The principles shared are life-changing. Thank you!</p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100" alt="Fatima K." />
                <div>
                  <h4>Fatima K.</h4>
                  <span>Parent</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="earn-money-card">
            <h2 style={{ fontSize: '28px' }}>Join the #1 Community for Islamic Parenting.</h2>
            <p style={{ marginTop: '20px', fontSize: '14px', color: '#9ca3af' }}>Over 5,000+ impacted families learning to balance work, life, and faith.</p>
          </div>
        </div>

        {/* Right Column */}
        <div className="bottom-right">
          <div className="globe-section">
            <div className="globe-content">
              {/* This would ideally be a 3D canvas or complex SVG. Using a placeholder representation */}
              <div className="globe-placeholder">
                <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600&h=600" alt="Global Network" className="globe-image" />
                <div className="globe-overlay"></div>
              </div>
            </div>
          </div>
          
          <div className="features-grid-bottom">
            <div className="feature-box">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg></div>
              <h4>Webinar & Course</h4>
              <p>Strengthen your parenting with proven Islamic principles rooted in faith.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg></div>
              <h4>Community Access</h4>
              <p>Build deeper trust and understanding through effective communication.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></div>
              <h4>1-on-1 Sessions</h4>
              <p>Learn techniques to nurture confident, self-assured children.</p>
            </div>
            <div className="feature-box">
              <div className="feature-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg></div>
              <h4>Exclusive Bonuses</h4>
              <p>Discover strategies to juggle work, family, and spiritual growth.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
