import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section container">
      <div className="hero-grid">
        {/* Left Side Content */}
        <div className="hero-left">
          <h1 className="hero-title" style={{ fontSize: '40px' }}>
            TURN YOUR PARENTING<br />
            INTO ISLAMIC PARENTING<br />
            TO BUILD A STRONG UMMAH
          </h1>
          
          <div className="hero-features-list hidden-mobile">
            <div className="hero-feature-item">
              <div className="hero-feature-icon text-blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              </div>
              <div className="hero-feature-text">
                <h4>Foundations of Islamic Parenting</h4>
                <p>Build faith and harmony through Quranic love and guidance.</p>
              </div>
            </div>
            <div className="hero-feature-item mt-4">
              <div className="hero-feature-icon text-blue">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <div className="hero-feature-text">
                <h4>Parenting Through Stories & Sunnah</h4>
                <p>Teach lifelong values through love, stories, and example.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Center/Right Complex Visual */}
        <div className="hero-visual">
          {/* Main Dark Card */}
          <div className="main-dark-card floating">
            <div className="dark-card-header flex-between">
              <div className="dark-card-logo">FGH Academy</div>
              <div className="dark-card-nav">
                <span>HOME</span>
                <span>MEMBERSHIPS</span>
                <span>ABOUT</span>
                <span className="sign-in-btn">JOIN NOW</span>
              </div>
            </div>
            
            <div className="dark-card-body">
              <div className="dark-card-content">
                <h2 style={{ fontSize: '26px' }}>Join the #1 Community for Islamic Parenting</h2>
                <p>Join a community where parents learn Islamic parenting step-by-step to raise confident, kind, and faithful children guided by love and Sunnah.</p>
                <button className="btn-primary start-btn">START LEARNING</button>
              </div>
              <div className="dark-card-image">
                <img src="https://images.unsplash.com/photo-1542838686-37ed7a9efc03?auto=format&fit=crop&q=80&w=600&h=400" alt="Islamic Parenting" />
              </div>
            </div>
          </div>

          {/* Floating Profile Cards */}
          <div className="floating-profile-card card-1 floating" style={{ animationDelay: '1s' }}>
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150" alt="Fatima K." />
            <div className="floating-card-info">
              <h4>Fatima K.</h4>
              <p>Parent</p>
            </div>
          </div>
          
          <div className="floating-profile-card card-2 floating" style={{ animationDelay: '2s' }}>
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150" alt="Ahmed S." />
            <div className="floating-card-info">
              <h4>Ahmed S.</h4>
              <p>Parent</p>
            </div>
          </div>
          
          <div className="view-all-link">
            Trusted by 5,000+ Families &rarr;
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
