import { useState } from 'react';

import './AboutContent.css';

const AboutContent = () => {
  const [isQuoteTranslated, setIsQuoteTranslated] = useState(false);

  return (
    <div className="about-container">
      
      {/* HERO SECTION */}
      <section className="hc-hero-section panel-dark islamic-pattern-dark">
        <div className="hc-watermark hc-watermark-top">ABOUT US</div>
        
        <div className="container hc-relative">
          <div className="ac-hero-card">
            <div className="hc-hero-grid">
              <div className="hc-hero-content">
                <div className="hc-badge">About Sarfaraz Azhari</div>
                <h1 className="hc-hero-title">
                  Islamic Scholar | Global Family Mentor<br />
                  <span className="text-accent">Inspirational Speaker</span>
                </h1>
                <p className="hc-hero-desc hc-mt-4 text-white text-bold">
                  Transforming Families. Empowering Generations. Building a Stronger Ummah.
                </p>
                <p className="hc-hero-desc text-muted">
                  Sarfaraz Azhari is an Islamic Scholar, Global Parenting Mentor, Inspirational Speaker, Educational Leader, Author, and Community Builder dedicated to one of the most important missions of our time: Strengthening families, nurturing future generations, and helping humanity rediscover the timeless values of faith, character, compassion, and purpose.
                </p>
              </div>
              <div className="hc-hero-image">
                <img src="/_MG_000725.jpg.jpeg" alt="Sarfaraz Azhari" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO SUMMARY */}
      <section className="section-padding bg-secondary">
        <div className="container hc-relative">
           <p className="text-large text-dark center" style={{ maxWidth: '800px', margin: '0 auto' }}>
             For more than sixteen years, he has been inspiring parents, students, educators, leaders, and communities through transformative education, mentorship, public speaking, leadership development, and humanitarian service.
           </p>
           <p className="text-medium text-secondary center hc-mt-4" style={{ maxWidth: '800px', margin: '0 auto' }}>
             His work extends beyond teaching. It is a movement dedicated to creating a future where families become centers of faith, learning, leadership, emotional well-being, and positive societal transformation. Thousands of individuals across India and internationally have benefited from his educational initiatives, lectures, mentoring programs, leadership trainings, and community-building efforts.
           </p>
           <div className="ac-focus-box panel-dark hc-mt-8">
             <h3 className="text-accent center hc-mb-4">His mission is simple yet profound:</h3>
             <p className="text-white text-large center">
               To inspire parents to become role models, students to become leaders, families to become stronger, and communities to become a force for positive change in the world.
             </p>
           </div>
        </div>
      </section>

      {/* JOURNEY & SCHOLARSHIP */}
      <section className="section-padding hc-relative">
        <div className="hc-watermark hc-watermark-center">JOURNEY</div>
        <div className="container">
          <div className="ac-split-grid">
            <div className="ac-card bg-secondary">
              <h2 className="hc-section-title">A Journey Rooted in Knowledge, Guided by Faith, and Driven by Service</h2>
              
              <div className="story-article hc-mt-6">
                <p className="story-drop-cap text-dark">
                  Born on 31st July 1984 in Dhoraji, Gujarat, India, Sarfaraz Azhari's journey began with a deep passion for learning, self-development, and Islamic education.
                </p>
                <p>
                  At an early age, he recognized that education has the power to transform not only individuals but entire societies. This realization led him to embark upon a lifelong pursuit of knowledge and service. Leaving his hometown in pursuit of higher Islamic studies, he dedicated himself to rigorous scholarship, spiritual development, and personal growth.
                </p>
                <p className="text-italic" style={{ borderLeft: '3px solid var(--accent-primary)', paddingLeft: '1.5rem', marginTop: '2rem' }}>
                  What began as a student's quest for knowledge gradually evolved into a mission to serve humanity through education, mentorship, and community leadership.
                </p>
              </div>
            </div>
            
            <div className="ac-card panel-dark">
              <h2 className="hc-section-title text-white">A Foundation Built on Scholarship</h2>
              
              <div className="story-article light-text hc-mt-6">
                <p>
                  His educational journey began at Darul Uloom Anwar-e-Raza in Navsari, Gujarat, where he immersed himself in an environment of scholarship, discipline, spirituality, and service. Seeking deeper understanding, he continued his advanced Islamic studies at Al-Jame-atul-Islamia Raunahi, Uttar Pradesh, where he successfully completed the prestigious Dars-e-Nizami curriculum.
                </p>
              </div>
              <ul className="hc-check-list hc-mt-6 text-white">
                <li>Quranic Sciences & Hadith Studies</li>
                <li>Fiqh (Islamic Jurisprudence)</li>
                <li>Islamic Theology & Arabic Literature</li>
                <li>Islamic History & Classical Scholarship</li>
              </ul>
              <hr className="hc-divider" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
              <div className="story-article light-text">
                <p>
                  Driven by an unwavering commitment to excellence, he traveled to Egypt in 2004 to pursue higher studies at the world-renowned <strong className="text-white">Al-Azhar University</strong>. For four years, he immersed himself in Arabic language studies and international scholarship, graduating with a Bachelor's Degree in Arabic Language in 2008.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM REELS */}
      <section className="reels-slider-section hc-relative">
        <div className="container hc-mb-8">
          <div className="hc-section-header center">
            <h2 className="hc-section-title text-dark">Watch & Learn</h2>
            <p className="hc-mt-2 text-secondary">A glimpse into our teachings and community moments.</p>
          </div>
        </div>
        
        <div className="reels-slider-container">
          <div className="reels-track">
            {/* First Set of 7 Reels */}
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQjqnI0E5NT/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQcHA1YEu3w/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQt-rItk8RJ/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DRKTZBJEwXE/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DRPmFTCiBFp/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DRFM89ok-Od/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQzIQKJk-sq/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            
            {/* Second Set of 7 Reels for Infinite Scroll */}
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQjqnI0E5NT/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQcHA1YEu3w/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQt-rItk8RJ/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DRKTZBJEwXE/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DRPmFTCiBFp/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DRFM89ok-Od/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
            <div className="reel-card">
              <iframe src="https://www.instagram.com/reel/DQzIQKJk-sq/embed/" scrolling="no" allowTransparency={true}></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP & SPEECH */}
      <section 
        className="section-padding hc-relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(245, 245, 245, 0.65), rgba(245, 245, 245, 0.75)), url("https://www.awazthevoice.in/upload/news/1759455694Islamic_library.webp")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
         <div className="hc-watermark hc-watermark-center" style={{ top: '20%' }}>LEADERSHIP</div>
         <div className="container">
           <div className="ac-split-grid-reverse">
              <div className="ac-card panel-dark">
                <h2 className="hc-section-title text-white">Leadership Beyond the Classroom</h2>
                <p className="hc-mt-4 text-muted">
                  Upon returning from Egypt, Sarfaraz Azhari entered a new chapter of life as a husband, father, educator, mentor, and leader. In 2008, he was appointed Principal of Darul Uloom Anwar-e-Raza, one of Gujarat's respected Islamic educational institutions.
                </p>
                <p className="hc-mt-4 text-muted">
                  Today, the institution serves hundreds of students and has produced more than 1,500 graduates and scholars. In 2021, he was entrusted with an even greater responsibility as President of the institution.
                </p>
                <div className="hc-mt-6 bg-accent" style={{ padding: '2rem', borderRadius: '16px' }}>
                  <h4 className="text-dark hc-mb-4">His leadership philosophy is built upon five pillars:</h4>
                  <ul className="hc-bullet-list text-dark" style={{ borderBottom: 'none' }}>
                    <li style={{ borderBottomColor: 'rgba(0,0,0,0.1)', color: '#1a1a1a' }}>Educational Excellence</li>
                    <li style={{ borderBottomColor: 'rgba(0,0,0,0.1)', color: '#1a1a1a' }}>Character Development</li>
                    <li style={{ borderBottomColor: 'rgba(0,0,0,0.1)', color: '#1a1a1a' }}>Leadership Formation</li>
                    <li style={{ borderBottomColor: 'rgba(0,0,0,0.1)', color: '#1a1a1a' }}>Community Service</li>
                    <li style={{ borderBottomColor: 'rgba(0,0,0,0.1)', color: '#1a1a1a' }}>Sustainable Institution Building</li>
                  </ul>
                  <p className="hc-mt-4 text-dark text-bold text-large">
                    For him, education is not merely about information. It is about transformation.
                  </p>
                </div>
              </div>

              <div className="ac-card">
                <h2 className="hc-section-title">Inspiring Hearts Through the Power of Speech</h2>
                <p className="hc-mt-4 text-secondary">
                  <b>Sarfaraz Azhari is widely respected as a speaker who bridges timeless Islamic wisdom with practical solutions for modern challenges. For over sixteen years, he has delivered thousands of lectures, seminars, workshops, conferences, and training programs.</b>
                </p>
                
                <div className="ac-stats-grid hc-mt-8">
                  <div className="ac-stat-box border-outline">
                    <div className="ac-stat-num text-accent">16+</div>
                    <div className="ac-stat-label">Years Experience</div>
                  </div>
                  <div className="ac-stat-box border-outline">
                    <div className="ac-stat-num text-accent">10K+</div>
                    <div className="ac-stat-label">Speeches Delivered</div>
                  </div>
                  <div className="ac-stat-box border-outline">
                    <div className="ac-stat-num text-accent">1K+</div>
                    <div className="ac-stat-label">Students Trained</div>
                  </div>
                  <div className="ac-stat-box border-outline">
                    <div className="ac-stat-num text-accent">100+</div>
                    <div className="ac-stat-label">Scholars Mentored</div>
                  </div>
                </div>
                
                <p className="hc-mt-8 text-dark text-medium text-bold">
                  His message consistently revolves around faith, family, leadership, character, responsibility, and positive societal contribution.
                </p>
              </div>
           </div>
         </div>
      </section>

      {/* PARENTING MISSION & GLOBAL VISION */}
      <section className="section-padding hc-relative">
        <div className="container">
           <div className="ac-banner-dark panel-dark hc-mb-12">
             <div className="ac-banner-content">
               <h2 className="text-accent">A Global Vision for Families and Humanity</h2>
               <p className="text-white hc-mt-4 text-large">
                 While cultures may differ, one truth remains universal: Strong families create strong communities. Strong communities create a stronger world.
               </p>
               <p className="text-muted hc-mt-4">
                 Sarfaraz Azhari's work has reached audiences across India, the Middle East, and Africa. His international exposure has given him a unique understanding of the challenges facing Muslim families in an increasingly complex world. This belief has shaped his growing vision of developing a global movement dedicated to family transformation, leadership development, educational empowerment, and humanitarian impact.
               </p>
             </div>
           </div>

           <div className="ac-split-grid">
              <div className="ac-card bg-secondary">
                <h2 className="hc-section-title">The Birth of a Global Parenting Mission</h2>
                <p className="hc-mt-4 text-secondary">
                  Throughout his years as an educator, principal, mentor, speaker, and father, one reality became impossible to ignore. Parents deeply loved their children. They invested in education and sacrificed for their future. Yet many families struggled with Parent-Child Relationships, Character Development, Emotional Connection, Digital Distractions, and Islamic Upbringing.
                </p>
                <p className="hc-mt-4 text-dark text-medium">
                  He realized that academic success alone could never guarantee a successful life. Children needed guidance. Families needed direction. Parents needed support.
                </p>
                <div className="ac-focus-box border-outline hc-mt-6">
                  <p className="text-accent text-bold">
                    This realization gave birth to his mission in Islamic Parenting. A mission focused not merely on raising successful children, but on raising righteous, resilient, emotionally healthy, faith-driven future leaders.
                  </p>
                </div>
              </div>

              <div className="ac-card bg-secondary">
                <h2 className="hc-section-title">Service Beyond Self</h2>
                <p className="hc-mt-4 text-secondary">
                  At the heart of Sarfaraz Azhari's work lies a deep commitment to service. He believes true leadership is measured not by influence alone, but by impact.
                </p>
                <p className="hc-mt-4 text-secondary">
                  His vision extends beyond individual families toward building stronger communities, supporting educational initiatives, nurturing future leaders, and contributing to humanitarian causes that uplift society. He envisions a world where faith inspires compassion, education empowers change, and families become catalysts for social transformation.
                </p>
                <div className="hc-flow-arrows hc-mt-6 text-dark">
                  <span>When a child is empowered, a family is strengthened.</span>
                  <span>When a family is strengthened, a community is transformed.</span>
                  <span className="text-bold text-accent">When communities are transformed, humanity moves forward.</span>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* CORE BRAND PHILOSOPHY */}
      <section className="section-padding bg-white hc-relative">
        <div className="container">
           <div className="hc-section-header center hc-mb-8">
             <h2 className="hc-section-title text-dark">Core Brand Philosophy</h2>
           </div>
           <div className="hc-serve-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem' }}>
              <div className="arch-card">
                <img src="/images/faith.png" alt="Faith - Quran" className="arch-image" />
                <div className="arch-content">
                  <h4 className="text-dark hc-mb-2">Faith</h4>
                  <p className="text-secondary text-small">Building a deep connection with Allah.</p>
                </div>
              </div>
              <div className="arch-card">
                <img src="/images/family.png" alt="Family" className="arch-image" />
                <div className="arch-content">
                  <h4 className="text-dark hc-mb-2">Family</h4>
                  <p className="text-secondary text-small">Creating strong and nurturing homes.</p>
                </div>
              </div>
              <div className="arch-card">
                <img src="/images/character.png" alt="Character - Lantern" className="arch-image" />
                <div className="arch-content">
                  <h4 className="text-dark hc-mb-2">Character</h4>
                  <p className="text-secondary text-small">Developing integrity, responsibility, and values.</p>
                </div>
              </div>
              <div className="arch-card">
                <img src="/images/leadership.png" alt="Leadership - Archway" className="arch-image" />
                <div className="arch-content">
                  <h4 className="text-dark hc-mb-2">Leadership</h4>
                  <p className="text-secondary text-small">Preparing future generations to lead with wisdom.</p>
                </div>
              </div>
              <div className="arch-card">
                <img src="/images/service.png" alt="Service - Charity" className="arch-image" />
                <div className="arch-content">
                  <h4 className="text-dark hc-mb-2">Service</h4>
                  <p className="text-secondary text-small">Using knowledge and influence to benefit humanity.</p>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* VISION 2035 & PHILOSOPHY */}
      <section className="section-padding bg-secondary hc-relative">
        <div className="hc-watermark hc-watermark-top">2035</div>
        <div className="container">
          <div className="ac-split-grid">
             <div className="ac-card panel-dark">
               <h2 className="hc-section-title text-white">Vision 2035</h2>
               <p className="hc-mt-4 text-muted hc-mb-6">Over the coming decade, Sarfaraz Azhari seeks to:</p>
               <ul className="hc-check-list text-white">
                 <li>Impact <span className="text-accent text-bold">50,000+</span> Families Worldwide</li>
                 <li>Build a Global Parenting & Family Leadership Movement</li>
                 <li>Train <span className="text-accent text-bold">1,000+</span> Parenting Mentors and Coaches</li>
                 <li>Develop International Educational Programs</li>
                 <li>Establish Global Learning Communities</li>
                 <li>Publish Transformational Educational Resources</li>
                 <li>Empower Students Through Leadership Development</li>
                 <li>Strengthen Muslim Families Across Continents</li>
                 <li>Contribute to a More Compassionate and Value-Based Society</li>
               </ul>
               <hr className="hc-divider" />
               <p className="text-accent text-large text-bold">
                 His vision is not simply to teach parenting. His vision is to inspire a generation capable of building a better future for the Ummah and humanity.
               </p>
             </div>

             <div className="ac-card">
               <h2 className="hc-section-title">Personal Philosophy</h2>
               <p className="hc-mt-4 text-dark text-large">
                 Sarfaraz Azhari firmly believes that every lasting transformation begins within the home.
               </p>
                <div 
                  className="ac-quote-large hc-mt-6 hc-mb-6"
                  onMouseEnter={() => setIsQuoteTranslated(true)}
                  onMouseLeave={() => setIsQuoteTranslated(false)}
                  onTouchStart={() => setIsQuoteTranslated(!isQuoteTranslated)}
                  style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                >
                  {isQuoteTranslated 
                    ? '"Children rarely become what they are told. They become what they consistently see."'
                    : '"بچے نصیحتوں سے کم، اور مثالوں سے زیادہ سیکھتے ہیں؛ وہ وہی بنتے ہیں جو بار بار اپنی آنکھوں کے سامنے دیکھتے ہیں"'}
                </div>
               <p className="text-secondary hc-mb-4">
                 The future of every society is being shaped today inside living rooms, dining tables, classrooms, and family conversations. That is why true change begins with parental transformation.
               </p>
               <div className="ac-focus-box bg-accent hc-mt-6">
                 <p className="text-dark">His philosophy is captured in a powerful statement:</p>
                 <h3 className="text-dark hc-mt-2">Strong Parents. Strong Families. Strong Communities. Strong Ummah.</h3>
               </div>
               <p className="hc-mt-4 text-dark text-bold">
                 And through faith, education, leadership, and service, he continues to dedicate his life to making that vision a reality.
               </p>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutContent;
