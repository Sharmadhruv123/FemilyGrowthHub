import { useState } from 'react';
import { X } from 'lucide-react';
import './AcademyContent.css';
import './ProgramContent.css'; // Import the modal styles

const AcademyContent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showEnglishCta, setShowEnglishCta] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    students: '',
    address: '',
    email: '',
    alternativeNumber: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let value = e.target.value;
    
    if (e.target.name === 'students' || e.target.name === 'alternativeNumber') {
      value = value.replace(/\D/g, '');
    }
    
    if (e.target.name === 'alternativeNumber' && value.length > 10) {
      value = value.slice(0, 10);
    }
    
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantityLabel = selectedProgram.includes('Parenting') ? 'Number of Members' : 'Number of Students';
    
    const text = `*New Booking Request: ${selectedProgram}*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Organization:* ${formData.organization}\n` +
      `*${quantityLabel}:* ${formData.students}\n` +
      `*Email:* ${formData.email}\n` +
      `*Alternative Number:* ${formData.alternativeNumber}\n` +
      `*Address:* ${formData.address}\n` +
      `*Message:* ${formData.message}`;
    
    const whatsappUrl = `https://wa.me/919426527408?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
    setIsModalOpen(false);
  };

  const openBookingModal = (programName: string) => {
    setSelectedProgram(programName);
    setIsModalOpen(true);
  };

  return (
    <div className="academy-container">
      
      {/* HERO SECTION */}
      <section 
        className="hc-hero-section panel-dark"
        style={{
          backgroundImage: 'linear-gradient(rgba(26, 26, 26, 0.45), rgba(26, 26, 26, 0.65)), url("/_MG_00710.jpg.jpeg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        {/* <div className="hc-watermark hc-watermark-top">ACADEMY</div> */}
        
        <div className="container hc-relative">
          <div className="ac-hero-card center">
            <div className="hc-badge hc-mb-4" style={{ margin: '0 auto' }}>ONLINE SIGNATURE PROGRAM</div>
            <h1 className="hc-hero-title text-white">
              Family Excellence <span className="text-accent">Academy™</span>
            </h1>
            <p className="hc-mt-4 text-white text-large text-bold" style={{ maxWidth: '800px', margin: '0 auto' }}>
              Building Strong Parents, Strong Children, and Strong Families for Duniya and Akhirah
            </p>
            <p className="hc-mt-4 text-muted text-medium text-italic" style={{ maxWidth: '800px', margin: '0 auto' }}>
              "A Complete Family Transformation Journey for Modern Muslim Families"
            </p>
            <div className="hc-mt-8">
              <button className="btn-primary" onClick={() => openBookingModal('Family Excellence Academy™')}>Enroll Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM VISION */}
      <section className="section-padding bg-secondary hc-relative">
        <div className="container center">
           <p className="text-large text-dark text-bold" style={{ maxWidth: '800px', margin: '0 auto' }}>
             The greatest investment you can make is not in property, business, or wealth. It is in your family.
           </p>
           <p className="hc-mt-4 text-secondary text-medium" style={{ maxWidth: '800px', margin: '0 auto' }}>
             In a rapidly changing world, Muslim families face challenges that previous generations never imagined. Children are battling distractions. Parents are struggling with communication. Families are becoming emotionally disconnected. Faith is often being replaced by confusion.
           </p>
           
           <div className="ac-focus-box bg-white border-outline hc-mt-8">
             <p className="text-dark text-medium">
               <strong>Family Excellence Academy™</strong> is a transformational online learning and mentoring experience designed to help Muslim families build stronger relationships, stronger faith, stronger character, and a stronger future.
             </p>
             <h3 className="text-accent hc-mt-4">This is not merely a parenting course. It is a family transformation movement.</h3>
           </div>
        </div>
      </section>

      {/* WHO IS THIS FOR? */}
      <section className="section-padding hc-relative">
        <div className="hc-watermark hc-watermark-center">AUDIENCE</div>
        <div className="container">
          <div className="hc-section-header center hc-mb-8">
            <h2 className="hc-section-title text-dark">Who Is This Program For?</h2>
          </div>
          
          <div className="ac-split-grid">
            <div className="ac-card bg-secondary">
              <h3 className="text-dark hc-mb-6">Parents Who Want To...</h3>
              <ul className="hc-check-list text-secondary">
                <li>Raise righteous children</li>
                <li>Strengthen family relationships</li>
                <li>Build a faith-centered home</li>
                <li>Improve communication</li>
                <li>Handle teenage challenges</li>
                <li>Create a lasting family legacy</li>
              </ul>
            </div>
            
            <div className="ac-card panel-dark">
              <h3 className="text-white hc-mb-6">Families Who Want To...</h3>
              <ul className="hc-check-list text-muted">
                <li>Grow together spiritually</li>
                <li>Develop strong values</li>
                <li>Improve emotional connection</li>
                <li>Build a positive family culture</li>
                <li>Succeed in both Duniya and Akhirah</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM FRAMEWORK (8 PILLARS) */}
      <section className="hc-relative" style={{ padding: '4rem 0 0 0', overflow: 'hidden' }}>
         <div className="hc-section-header center hc-mb-8">
             <div className="hc-badge">The Curriculum</div>
             <h2 className="hc-section-title hc-mt-2 text-dark">Program Framework</h2>
             <p className="text-secondary hc-mt-4">An 8-Pillar system for comprehensive family transformation.</p>
           </div>
           
            <div className="framework-poster">
              
              {/* Row 1 */}
              <div className="fp-text-box fp-col-left fp-row-1">
                <div className="acad-pillar-num text-accent" style={{ fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)', marginBottom: '2%' }}>PILLAR 1</div>
                <h4 className="text-dark" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.2rem)', marginBottom: '3%', lineHeight: '1.2' }}>Family Vision & Purpose</h4>
                <p className="text-secondary" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)', lineHeight: '1.3', margin: 0 }}>Defining your mission, creating culture, building a legacy mindset, and aligning goals with Islamic values.</p>
              </div>
              
              <div className="fp-text-box fp-col-right fp-row-2">
                <div className="acad-pillar-num text-accent" style={{ fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)', marginBottom: '2%' }}>PILLAR 2</div>
                <h4 className="text-dark" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.2rem)', marginBottom: '3%', lineHeight: '1.2' }}>Parenting Leadership</h4>
                <p className="text-secondary" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)', lineHeight: '1.3', margin: 0 }}>The Parent as a Leader, leading through example, building trust and influence, and developing confident parenting.</p>
              </div>

              {/* Row 2 */}
              <div className="fp-text-box fp-col-left fp-row-3">
                <div className="acad-pillar-num text-accent" style={{ fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)', marginBottom: '2%' }}>PILLAR 3</div>
                <h4 className="text-dark" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.2rem)', marginBottom: '3%', lineHeight: '1.2' }}>Parent-Child Relationships</h4>
                <p className="text-secondary" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)', lineHeight: '1.3', margin: 0 }}>Building emotional connection, effective communication, active listening, and trust-based relationships.</p>
              </div>
              
              <div className="fp-text-box fp-col-right fp-row-4">
                <div className="acad-pillar-num text-accent" style={{ fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)', marginBottom: '2%' }}>PILLAR 4</div>
                <h4 className="text-dark" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.2rem)', marginBottom: '3%', lineHeight: '1.2' }}>Character Development</h4>
                <p className="text-secondary" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)', lineHeight: '1.3', margin: 0 }}>Discipline, Respect, Gratitude, Responsibility, Integrity, and Accountability.</p>
              </div>

              {/* Row 3 */}
              <div className="fp-text-box fp-col-left fp-row-5">
                <div className="acad-pillar-num text-accent" style={{ fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)', marginBottom: '2%' }}>PILLAR 5</div>
                <h4 className="text-dark" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.2rem)', marginBottom: '3%', lineHeight: '1.2' }}>Children in the Digital Age</h4>
                <p className="text-secondary" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)', lineHeight: '1.3', margin: 0 }}>Screen addiction solutions, healthy technology habits, social media awareness, and digital discipline.</p>
              </div>
              
              <div className="fp-text-box fp-col-right fp-row-6">
                <div className="acad-pillar-num text-accent" style={{ fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)', marginBottom: '2%' }}>PILLAR 6</div>
                <h4 className="text-dark" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.2rem)', marginBottom: '3%', lineHeight: '1.2' }}>Faith-Centered Living</h4>
                <p className="text-secondary" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)', lineHeight: '1.3', margin: 0 }}>Making Islam practical at home, building love for Allah, family Salah culture, and Islamic habits.</p>
              </div>

              {/* Row 4 */}
              <div className="fp-text-box fp-col-left fp-row-7">
                <div className="acad-pillar-num text-accent" style={{ fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.5vw, 0.9rem)', marginBottom: '2%' }}>PILLAR 7</div>
                <h4 className="text-dark" style={{ fontSize: 'clamp(0.8rem, 2vw, 1.2rem)', marginBottom: '3%', lineHeight: '1.2' }}>Emotional Intelligence</h4>
                <p className="text-secondary" style={{ fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)', lineHeight: '1.3', margin: 0 }}>Understanding emotions, conflict resolution, building empathy, and creating family harmony systems.</p>
              </div>
              
              <div className="fp-text-box fp-col-right fp-row-8" style={{ 
                backgroundColor: 'rgba(212, 175, 55, 0.85)', /* Rich Golden Yellow */
                backdropFilter: 'blur(12px)', 
                borderRadius: '15px',
                border: '2px solid rgba(255, 215, 0, 0.8)',
                boxShadow: '0 10px 30px rgba(212, 175, 55, 0.4)',
                transform: 'scale(1.02)'
              }}>
                <div className="acad-pillar-num" style={{ color: '#fff', fontWeight: 'bold', fontSize: 'clamp(0.6rem, 1.2vw, 1.2rem)', marginBottom: '2%' }}>PILLAR 8</div>
                <h4 className="text-dark" style={{ color: '#000', fontSize: 'clamp(0.8rem, 1.8vw, 1.5rem)', marginBottom: '3%', lineHeight: '1.2' }}>Raising Future Leaders</h4>
                <p style={{ color: 'rgba(0,0,0,0.8)', fontSize: 'clamp(0.6rem, 1vw, 1rem)', lineHeight: '1.3', margin: 0 }}>Confidence building, leadership development, goal setting, and purpose-driven living.</p>
              </div>
              
            </div>
      </section>

      {/* PROGRAM INCLUDES & TRANSFORMATION */}
      <section className="section-padding hc-relative">
         <div className="container">
           <div className="ac-split-grid">
             <div className="ac-card panel-dark" style={{ display: 'flex', flexDirection: 'column' }}>
               <h2 className="hc-section-title text-white hc-mb-6">Program Includes</h2>
               
               <div className="acad-include-item hc-mb-4">
                 <h4 className="text-accent">Live Interactive Sessions</h4>
                 <p className="text-muted text-small">Monthly transformational sessions with Sarfaraz Azhari.</p>
               </div>
               <div className="acad-include-item hc-mb-4">
                 <h4 className="text-accent">Family Action Plans</h4>
                 <p className="text-muted text-small">Practical implementation worksheets.</p>
               </div>
               <div className="acad-include-item hc-mb-4">
                 <h4 className="text-accent">Parenting Toolkits</h4>
                 <p className="text-muted text-small">Ready-to-use family systems and templates.</p>
               </div>
               <div className="acad-include-item hc-mb-4">
                 <h4 className="text-accent">Resource Library</h4>
                 <p className="text-muted text-small">Videos, guides, checklists, and educational materials.</p>
               </div>
               <div className="acad-include-item hc-mb-4">
                 <h4 className="text-accent">Community Access</h4>
                 <p className="text-muted text-small">Private network of growth-focused Muslim families.</p>
               </div>
               <div className="acad-include-item hc-mb-6">
                 <h4 className="text-accent">Q&A Sessions</h4>
                 <p className="text-muted text-small">Direct guidance for real-life parenting challenges.</p>
               </div>

               {/* Image to fill the empty space at the bottom */}
               <div style={{ 
                 marginTop: 'auto', 
                 marginBottom: '-3.5rem', 
                 marginLeft: '-3rem', 
                 marginRight: '-3rem',
                 height: '100%',
                 minHeight: '250px',
                 position: 'relative',
                 overflow: 'hidden',
                 borderBottomLeftRadius: '24px',
                 borderBottomRightRadius: '24px'
               }}>
                 <img 
                   src="/images/family.png" 
                   alt="Happy Muslim Family" 
                   style={{
                     width: '100%',
                     height: '100%',
                     objectFit: 'cover',
                     position: 'absolute',
                     top: 0,
                     left: 0
                   }} 
                 />
                 {/* Subtle gradient overlay to blend image nicely into the dark card */}
                 <div style={{
                   position: 'absolute',
                   top: 0,
                   left: 0,
                   width: '100%',
                   height: '100%',
                   background: 'linear-gradient(to bottom, var(--dark-bg) 0%, transparent 40%)'
                 }}></div>
               </div>
             </div>
             
             <div className="ac-card bg-secondary">
               <h2 className="hc-section-title text-dark hc-mb-6">Expected Transformation</h2>
               <p className="text-secondary hc-mb-6">By the end of the program, families will:</p>
               
               <ul className="hc-check-list text-dark">
                 <li>Communicate more effectively</li>
                 <li>Build stronger emotional bonds</li>
                 <li>Create a faith-centered home</li>
                 <li>Improve children's discipline and responsibility</li>
                 <li>Reduce family conflicts</li>
                 <li>Establish positive habits</li>
                 <li>Develop a clear family vision</li>
                 <li>Build a legacy that benefits future generations</li>
               </ul>
               
               <hr className="hc-divider hc-mt-6 hc-mb-6" />
               <div className="acad-bigger-mission">
                 <h3 className="text-dark hc-mb-2">Our Bigger Mission</h3>
                 <p className="text-secondary hc-mb-4">
                   Our mission is not merely to improve parenting. Our mission is to create a generation of:
                 </p>
                 <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', fontSize: '1.05rem', fontWeight: 500 }} className="hc-mt-6 hc-mb-6">
                    <span className="text-dark">Strong Parents</span>
                    <span className="text-accent">→</span>
                    <span className="text-dark">Strong Children</span>
                    <span className="text-accent">→</span>
                    <span className="text-dark">Strong Families</span>
                    <span className="text-accent">→</span>
                    <span className="text-dark">Strong Communities</span>
                    <span className="text-accent">→</span>
                    <span className="text-accent text-bold">Strong Ummah</span>
                 </div>
                 <p className="text-dark text-bold text-large hc-mt-4">
                   Because every great society begins with a great family.
                 </p>
               </div>
             </div>
           </div>
         </div>
      </section>

      {/* CTA */}
      <section className="section-padding panel-dark center hc-relative islamic-pattern-dark">
        <div className="hc-watermark hc-watermark-center">LEGACY</div>
        <div className="container hc-relative" style={{ zIndex: 1 }}>
          <h2 className="text-white hc-section-title">Join The Family Excellence Academy™</h2>
          <p className="text-muted text-large hc-mt-4" style={{ maxWidth: '800px', margin: '1rem auto' }}>
            Become part of a growing global movement of Muslim families committed to faith, character, leadership, and lasting impact.
          </p>
          <div 
            className="ac-focus-box bg-accent hc-mt-8 hc-mb-8"
            onMouseEnter={() => setShowEnglishCta(true)}
            onMouseLeave={() => setShowEnglishCta(false)}
            style={{ 
              cursor: 'pointer', 
              transition: 'all 0.3s ease',
              minHeight: '160px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textShadow: '0 0 1px rgba(0,0,0,0.2)'
            }}
          >
            {showEnglishCta ? (
              <>
                <h3 className="text-dark">Transform Your Family.</h3>
                <h3 className="text-dark hc-mt-2">Inspire Future Generations.</h3>
                <h3 className="text-dark hc-mt-2">Build a Legacy That Lasts Beyond Your Lifetime.</h3>
              </>
            ) : (
              <>
                <h3 style={{ color: '#000', fontWeight: '800', lineHeight: '1.6' }}>اپنے خاندان کو سنواریں۔</h3>
                <h3 style={{ color: '#000', fontWeight: '800', lineHeight: '1.6' }} className="hc-mt-2">آنے والی نسلوں کے لیے مشعلِ راہ بنیں۔</h3>
                <h3 style={{ color: '#000', fontWeight: '800', lineHeight: '1.6' }} className="hc-mt-2">ایسا ورثہ قائم کریں جو آپ کی زندگی کے بعد بھی باقی رہے۔</h3>
              </>
            )}
          </div>
          <div className="center hc-mt-8">
             <button className="btn-primary" onClick={() => openBookingModal('Family Excellence Academy™')}>Enroll Now - Start Your Journey</button>
          </div>
        </div>
      </section>

      {/* BOOKING MODAL */}
      {isModalOpen && (
        <div className="booking-modal-overlay">
          <div className="booking-modal-content">
            <div className="booking-modal-header">
              <h3 className="text-dark" style={{ margin: 0 }}>Enroll in {selectedProgram}</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleBookingSubmit} className="booking-modal-form">
              <div className="form-group">
                <label>Name *</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label>Organization / School Name *</label>
                <input required type="text" name="organization" value={formData.organization} onChange={handleInputChange} placeholder="Organization (if applicable) or N/A" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Number of Family Members *</label>
                  <input required type="text" inputMode="numeric" name="students" value={formData.students} onChange={handleInputChange} placeholder="e.g., 4" />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="your@email.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Alternative Number</label>
                  <input type="text" inputMode="numeric" maxLength={10} minLength={10} name="alternativeNumber" value={formData.alternativeNumber} onChange={handleInputChange} placeholder="10-digit mobile number" />
                </div>
                <div className="form-group">
                  <label>City & State *</label>
                  <input required type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="City, State" />
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Any specific requirements or questions?" rows={3}></textarea>
              </div>
              
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Send Request via WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AcademyContent;
