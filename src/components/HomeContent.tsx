import { useState } from 'react';
import { Shield, Smartphone, UserX, Home, HeartCrack, Frown, Quote, MoonStar } from 'lucide-react';
import './HomeContent.css';

interface HomeContentProps {
  setCurrentPage: (page: string) => void;
}

const HomeContent = ({ setCurrentPage }: HomeContentProps) => {
  const [showEnglishQuote, setShowEnglishQuote] = useState(false);
  
  return (
    <div className="home-container">
      
      {/* HERO SECTION */}
      <section 
        className="hc-hero-section panel-dark"
        style={{
          backgroundImage: 'linear-gradient(rgba(26, 26, 26, 0.45), rgba(26, 26, 26, 0.65)), url("/_MG_000715.jpg.jpeg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="hc-watermark hc-watermark-center" style={{ opacity: 0.05 }}>HOME</div>
        
        <div className="container hc-relative">
          <div className="hc-hero-card">
            <div className="center" style={{ maxWidth: '900px', margin: '0 auto' }}>
              <div className="hc-badge hc-mb-6" style={{ margin: '0 auto' }}>Raising Families That Transform the Future</div>
              <h1 className="hc-hero-title" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                Transforming Families.<br />Empowering Generations.<br />Building the Ummah.
              </h1>
              <p className="hc-hero-desc hc-mt-6" style={{ margin: '0 auto', maxWidth: '700px', fontSize: '1.25rem', color: 'rgba(255,255,255,0.7)' }}>
                In an age of distraction, confusion, and rapidly changing values, one truth remains unchanged: The future of every society is being shaped inside the home.
              </p>
              <div className="hc-hero-cta hc-mt-8" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-primary" onClick={() => setCurrentPage('contact')}>Join The Movement</button>
                <button className="btn-light" onClick={() => setCurrentPage('program-hub')}>Explore Programs</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="hc-intro-section section-padding">
        <div className="container hc-intro-grid">
          <div className="hc-intro-left">
            <h2 className="hc-section-title">The Challenge</h2>
          </div>
          <div className="hc-intro-right">
            <p className="text-large text-dark">
              Every child carries the potential to become a leader, a scholar, a changemaker, and a source of goodness for humanity.
            </p>
            <p className="hc-mt-4 text-secondary">
              Yet raising children with strong faith, noble character, emotional resilience, and a clear sense of purpose has never been more challenging. Through Islamic wisdom, transformational mentorship, educational leadership, and practical guidance, Sarfaraz Azhari helps parents, students, educators, and communities build families that thrive in both Duniya and Akhirah.
            </p>
          </div>
        </div>
      </section>

      {/* THE CRISIS OF OUR TIME */}
      <section 
        className="hc-crisis-section hc-relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(249, 245, 238, 0.15), rgba(249, 245, 238, 0.3)), url("/images/crisis_main_bg.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          padding: '6rem 0'
        }}
      >
        <div className="container hc-relative">
          <div className="hc-section-header center hc-mb-8">
            <div className="crisis-title-decoration">
              <span className="line"></span>
              <div className="crescent-icon"><MoonStar size={24} /></div>
              <span className="line"></span>
            </div>
            <h2 className="hc-section-title text-dark" style={{ fontFamily: 'serif', fontSize: '3.5rem', marginTop: '1rem' }}>The Crisis Of Our Time</h2>
            <p className="text-dark hc-mt-2 text-medium" style={{ fontFamily: 'serif', letterSpacing: '0.5px' }}>We Are Raising Children In A World That Has Changed Faster Than Parenting Has</p>
          </div>
          
          <div className="hc-crisis-grid">
            {/* Left Card: Dark */}
            <div className="crisis-dark-card">
              <div className="crisis-card-header">
                <Shield size={36} className="text-accent" />
                <h3 className="text-white" style={{ fontFamily: 'serif', fontSize: '2rem', margin: 0 }}>Today's Challenges</h3>
              </div>
              <ul className="crisis-challenge-list">
                <li>
                  <div className="icon-wrapper"><Smartphone size={20} /></div>
                  <span className="text-white">Digital addiction & Social media influence</span>
                </li>
                <li>
                  <div className="icon-wrapper"><UserX size={20} /></div>
                  <span className="text-white">Identity confusion & Emotional struggles</span>
                </li>
                <li>
                  <div className="icon-wrapper"><Home size={20} /></div>
                  <span className="text-white">Weakening family bonds</span>
                </li>
                <li>
                  <div className="icon-wrapper"><HeartCrack size={20} /></div>
                  <span className="text-white">Loss of values & Lack of positive role models</span>
                </li>
                <li>
                  <div className="icon-wrapper"><Frown size={20} /></div>
                  <span className="text-white">Increasing anxiety and isolation</span>
                </li>
              </ul>
            </div>
            
            {/* Right Card: Light */}
            <div 
              className="crisis-light-card"
              style={{
                backgroundImage: 'url("/images/family_silhouette_card.png")',
                backgroundSize: '100% auto',
                backgroundPosition: 'bottom center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="crisis-quote-mark">
                <Quote size={48} fill="var(--accent-primary)" color="var(--accent-primary)" />
              </div>
              <div className="crisis-light-content">
                <p className="text-large text-dark" style={{ fontFamily: 'serif', lineHeight: '1.6' }}>
                  Many parents are working harder than ever. Yet many families feel more disconnected than ever.
                </p>
                <p className="hc-mt-6 text-accent text-bold" style={{ fontSize: '1.25rem', fontFamily: 'serif' }}>
                  The challenge is not a lack of love.<br/>
                  The challenge is a lack of guidance.
                </p>
                
                <div className="crisis-divider">
                  <span className="line"></span>
                  <div className="center-icon"><MoonStar size={16} color="var(--accent-primary)" /></div>
                  <span className="line"></span>
                </div>
                
                <p className="text-medium text-dark" style={{ fontFamily: 'serif' }}>The question is no longer: "How do we raise successful children?"</p>
                <p className="text-large text-dark hc-mt-4" style={{ fontFamily: 'serif', lineHeight: '1.6', marginBottom: '8rem' }}>
                  The real question is: <strong>"How do we raise children who succeed in faith, character, leadership, and life?"</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR BELIEF & MISSION */}
      <section className="hc-belief-section section-padding bg-secondary">
        <div className="container">
          <div className="hc-split-banner panel-dark">
            <div className="hc-split-left">
              <h2>Our Belief</h2>
              <p className="hc-mt-2 text-muted">Every Child Is An Amanah. Every Family Is A Trust.</p>
              <p className="hc-mt-4 text-white">
                We believe that every child is born with immense potential. The environment created at home determines whether that potential flourishes or fades. Strong families are not built accidentally. They are built intentionally.
              </p>
              <ul className="hc-check-list hc-mt-4 text-white">
                <li>Through faith & values</li>
                <li>Through communication & leadership</li>
                <li>Through love</li>
              </ul>
            </div>
            <div className="hc-split-right bg-accent">
              <h3 className="text-dark">Real change begins at home.</h3>
              <div className="hc-flow-arrows hc-mt-4 text-dark">
                <span>Parents shape children.</span>
                <span>Children shape communities.</span>
                <span>Communities shape nations.</span>
                <span className="text-bold">Nations shape the future of humanity.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR MISSION & VISION */}
      <section className="hc-mission-section hc-relative section-padding">
        <div className="hc-watermark hc-watermark-center">MISSION</div>
        <div className="container">
          <div className="hc-mission-grid">
            {/* Mission */}
            <div className="hc-mission-card">
              <div className="hc-card-header">
                <h2 className="hc-section-title">Our Mission</h2>
                <span className="hc-card-tag">Transforming Families</span>
              </div>
              <p className="hc-mt-4 text-large text-dark text-bold">
                Empower Parents. Inspire Students. Develop Leaders. Serve Humanity.
              </p>
              <div className="hc-focus-box hc-mt-6 panel-dark islamic-pattern-dark">
                <p className="text-white">Because the strongest legacy is not wealth.</p>
                <h4 className="text-accent hc-mt-2">The strongest legacy is righteous generations.</h4>
              </div>
            </div>

            {/* Vision */}
            <div className="hc-mission-card">
              <div className="hc-card-header">
                <h2 className="hc-section-title">Our Vision</h2>
                <span className="hc-card-tag">A World Strengthened</span>
              </div>
              <p className="hc-mt-4 text-large text-dark text-bold">
                A World Strengthened by Faith, Family, Leadership, and Compassion.
              </p>
              <div className="hc-focus-box hc-mt-6 bg-secondary border-outline islamic-pattern">
                <p className="text-dark">Our vision is not limited to families.</p>
                <h4 className="text-dark hc-mt-2">Our vision is to contribute to a stronger Ummah and a more compassionate world.</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SARFARAZ AZHARI */}
      <section className="hc-about-section bg-secondary section-padding hc-relative">
        <div className="hc-watermark hc-watermark-center">SCHOLAR</div>
        <div className="container">
          <div className="hc-about-grid">
            <div className="hc-about-image">
              <img src="/_MG_00000742.jpg.jpeg" alt="Sarfaraz Azhari" />
            </div>
            <div className="hc-about-content">
              <h2 className="hc-section-title">About Sarfaraz Azhari</h2>
              <p className="text-medium text-dark hc-mt-2">Scholar. Mentor. Speaker. Educational Leader.</p>
              <p className="hc-mt-6">
                Sarfaraz Azhari is an Islamic Scholar, Global Family Mentor, Inspirational Speaker, Author, Educational Leader, and Community Builder. For more than sixteen years, he has dedicated his life to helping families, students, educators, and communities unlock their highest potential through faith-centered transformation.
              </p>
              
              <div className="hc-pill-container hc-mt-6">
                <span className="hc-tag-pill">Islamic Scholarship</span>
                <span className="hc-tag-pill">Educational Leadership</span>
                <span className="hc-tag-pill">Student Development</span>
                <span className="hc-tag-pill">Family Empowerment</span>
                <span className="hc-tag-pill">Public Speaking</span>
                <span className="hc-tag-pill">Community Service</span>
              </div>
              
              <div 
                className="hc-quote-simple hc-mt-6"
                onMouseEnter={() => setShowEnglishQuote(true)}
                onMouseLeave={() => setShowEnglishQuote(false)}
                style={{ 
                  cursor: 'pointer', 
                  transition: 'all 0.3s ease',
                  minHeight: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  textShadow: '0 0 1px rgba(0,0,0,0.1)'
                }}
              >
                {showEnglishQuote ? (
                  <span>"Strong Parents. Strong Families. Strong Communities. Strong Ummah."</span>
                ) : (
                  <span style={{ fontWeight: '800', color: '#eac50d9d', fontSize: '1.2rem' }}>"مضبوط والدین، مضبوط خاندان، مضبوط معاشرے، مضبوط امت۔"</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE & TRANSFORMATION */}
      <section className="hc-serve-section section-padding">
        <div className="container">
          <div className="hc-section-header center hc-mb-8">
            <h2 className="hc-section-title">Who We Serve</h2>
            <p className="text-secondary hc-mt-2">Empowering every level of the community</p>
          </div>
          
          <div className="hc-serve-grid">
            <div className="hc-serve-item">
              <img src="/images/parents.png" alt="Parents" className="serve-image" />
              <div className="serve-content">
                <h4>Parents</h4>
                <p>Build stronger relationships and raise confident, faith-centered children.</p>
              </div>
            </div>
            <div className="hc-serve-item">
              <img src="/images/students.png" alt="Students" className="serve-image" />
              <div className="serve-content">
                <h4>Students</h4>
                <p>Develop character, leadership, purpose, and lifelong success.</p>
              </div>
            </div>
            <div className="hc-serve-item">
              <img src="/images/educators.png" alt="Educators" className="serve-image" />
              <div className="serve-content">
                <h4>Educators</h4>
                <p>Learn practical approaches for nurturing the whole child.</p>
              </div>
            </div>
            <div className="hc-serve-item">
              <img src="/images/schools.png" alt="Schools" className="serve-image" />
              <div className="serve-content">
                <h4>Schools</h4>
                <p>Create educational environments that inspire excellence and values.</p>
              </div>
            </div>
          </div>

          <div className="hc-transformation-banner panel-dark hc-mt-12">
            <div className="hc-trans-grid">
              <div className="hc-trans-text">
                <h3 className="text-white">The Transformation</h3>
                <p className="text-accent hc-mt-2">Imagine a home where:</p>
                <ul className="hc-check-list hc-mt-4 text-white">
                  <li>Faith is lived, not merely taught</li>
                  <li>Communication is open and respectful</li>
                  <li>Parents lead with wisdom and compassion</li>
                  <li>Children develop confidence and character</li>
                  <li>Love and discipline work together</li>
                </ul>
              </div>
              <div className="hc-trans-action bg-accent">
                <h3 className="text-dark">This transformation is possible.</h3>
                <p className="text-dark hc-mt-4">It starts with one family.</p>
                <p className="text-dark">It starts with one decision.</p>
                <p className="text-dark text-bold hc-mt-4">It starts today.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL VISION & CTA */}
      <section className="hc-cta-section panel-dark">
        <div className="container hc-cta-grid">
          <div className="hc-cta-left">
            <h2 className="text-white hc-section-title">Join The Movement</h2>
            <p className="text-muted hc-mt-4">
              The children we raise today will shape the world tomorrow. The values we teach today will define future generations.
            </p>
            <p className="text-white hc-mt-4">
              Join a growing movement dedicated to strengthening families, empowering leaders, serving humanity, and building a brighter future for the Ummah.
            </p>
            <div className="hc-cta-buttons hc-mt-8">
              <button className="btn-primary" onClick={() => setCurrentPage('contact')}>Start Your Journey</button>
              {/* <button className="btn-dark" onClick={() => setCurrentPage('program-hub')}>Start Your Journey</button> */}
            </div>
          </div>
          
          <div className="hc-cta-right">
             <div className="hc-stats-box bg-secondary">
               <h3 className="text-dark">Our Global Vision</h3>
               <p className="text-secondary hc-mt-2 hc-mb-6">Over the coming decade we aim to:</p>
               
               <div className="hc-stat-row">
                 <div className="hc-stat">
                   <span className="hc-stat-number text-accent">50K+</span>
                   <span className="hc-stat-label">Families Impacted</span>
                 </div>
                 <div className="hc-stat">
                   <span className="hc-stat-number text-accent">1K+</span>
                   <span className="hc-stat-label">Parenting Mentors</span>
                 </div>
               </div>
               
               <hr className="hc-divider hc-mt-6 hc-mb-6" />
               <p className="text-dark text-bold text-medium">
                 When families become stronger, communities become stronger.
                 And when nations become stronger, humanity moves forward.
               </p>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomeContent;
