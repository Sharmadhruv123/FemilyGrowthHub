import { useState } from 'react';
import { X } from 'lucide-react';
import './ProgramContent.css';



interface ProgramContentProps {
  setCurrentPage: (page: string) => void;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ProgramContent = (_props: ProgramContentProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showEnglishOverview, setShowEnglishOverview] = useState(false);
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
    
    // Only allow numbers for students/members and alternativeNumber
    if (e.target.name === 'students' || e.target.name === 'alternativeNumber') {
      value = value.replace(/\D/g, ''); // Strip non-digits
    }
    
    // Enforce exactly 10 digits max for alternative number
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
    <div className="program-container">
      
      {/* HERO SECTION */}
      <section className="hc-hero-section">
        <div className="hc-watermark hc-watermark-top">PROGRAMS</div>
        
        <div className="container hc-relative">
          <div className="pc-hero-card panel-dark center">
            <h1 className="hc-hero-title">
              Transformational <span className="text-accent">Programs</span>
            </h1>
            <p className="hc-hero-desc hc-mt-4 text-white" style={{ maxWidth: '800px', margin: '0 auto' }}>
              We offer specialized development programs designed to help students discover their purpose and equip parents with practical tools for raising righteous, resilient children.
            </p>
          </div>
        </div>
      </section>

      {/* PROGRAM 01: FOR STUDENTS */}
      <section 
        className="section-padding hc-relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(249, 245, 238, 0.3), rgba(249, 245, 238, 0.5)), url("/student.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="hc-watermark hc-watermark-center" style={{ zIndex: 0 }}>STUDENTS</div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pc-program-header center hc-mb-8 glass-light" style={{ padding: '2rem', borderRadius: '20px', maxWidth: '800px', margin: '0 auto 3rem auto', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div className="hc-badge">Program 01 (For Students)</div>
            <h2 className="hc-section-title hc-mt-2">THE RISE OF A LEADER™</h2>
            <h4 className="text-accent hc-mt-2 text-large">Faith • Character • Excellence • Leadership</h4>
            <p className="text-large text-dark text-italic hc-mt-4">
              "Helping Students Discover Their Purpose, Unlock Their Potential, and Lead with Faith."
            </p>
          </div>

          <div className="pc-grid-overview hc-mb-8">
            <div className="pc-overview-card bg-secondary border-outline glass-light">
              <h3 className="hc-mb-4">Program Overview</h3>
              <p className="text-secondary hc-mb-4">
                Today's students face more distractions, confusion, pressure, and uncertainty than any previous generation. Many struggle with:
              </p>
              <ul className="hc-check-list hc-mb-4 text-dark">
                <li>Lack of focus & Weak self-discipline</li>
                <li>Digital addiction & Low confidence</li>
                <li>Poor time management & Lack of purpose</li>
                <li>Academic stress & Weak Islamic identity</li>
              </ul>
              <hr className="hc-divider" />
              <div 
                className="text-dark" 
                onMouseEnter={() => setShowEnglishOverview(true)} 
                onMouseLeave={() => setShowEnglishOverview(false)}
                style={{ 
                  cursor: 'pointer', 
                  minHeight: '150px', 
                  transition: 'all 0.3s ease',
                  color: '#000',
                  fontWeight: '800',
                  textShadow: '0 0 1px rgba(0,0,0,0.2)'
                }}
              >
                {showEnglishOverview ? (
                  <p>
                    <strong>The Rise of a Leader™</strong> is a transformational student development program designed to help young Muslims build strong character, leadership skills, emotional resilience, academic excellence, and a deep connection with Allah. This program combines Islamic wisdom, personal development, leadership training, and practical life skills to prepare students for success in both Duniya and Akhirah.
                  </p>
                ) : (
                  <>
                    <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
                      <strong>رائز آف اے لیڈر™</strong> ایک انقلابی طلبہ تربیتی پروگرام ہے جو نوجوان مسلمانوں کی شخصیت سازی، قائدانہ صلاحیتوں، جذباتی مضبوطی، تعلیمی کامیابی، اور اللہ تعالیٰ کے ساتھ گہرے تعلق کو فروغ دینے کے لیے تیار کیا گیا ہے۔
                    </p>
                    <p style={{ marginBottom: '1rem', lineHeight: '1.8' }}>
                      یہ پروگرام اسلامی تعلیمات، ذاتی نشوونما، قائدانہ تربیت، اور عملی زندگی کی مہارتوں کو یکجا کرتا ہے تاکہ طلبہ کو دنیا اور آخرت دونوں میں کامیابی کے لیے تیار کیا جا سکے۔
                    </p>
                    <p style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', textAlign: 'center' }}>
                      <strong>"اپنی پہچان دریافت کریں، اپنی صلاحیتوں کو نکھاریں، اور ایمان کے ساتھ قیادت کرنا سیکھیں۔"</strong>
                    </p>
                  </>
                )}
              </div>
            </div>
            
            <div className="pc-learning-areas panel-dark">
              <h3 className="text-accent hc-mb-6">Key Learning Areas</h3>
              <div className="pc-areas-grid">
                <div className="pc-area-item">
                  <h4 className="text-white">Identity & Purpose</h4>
                  <p className="text-muted text-small">Understanding who you are, discovering your mission, building self-worth through faith.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-white">Leadership Development</h4>
                  <p className="text-muted text-small">Quranic leadership principles, becoming a role model, decision-making.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-white">Character Excellence</h4>
                  <p className="text-muted text-small">Discipline, Integrity, Respect, Accountability.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-white">Confidence & Comm.</h4>
                  <p className="text-muted text-small">Public speaking, overcoming fear, building positive relationships.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-white">Academic Success</h4>
                  <p className="text-muted text-small">Focus, goal setting, productivity, time management.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-white">Digital Discipline</h4>
                  <p className="text-muted text-small">Managing social media, avoiding distractions, creating habits.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-white">Spiritual Growth</h4>
                  <p className="text-muted text-small">Strengthening Salah, connection with Allah, living Islam.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pc-grid-details">
             <div className="pc-detail-box bg-secondary border-outline glass-light">
                <h4 className="hc-mb-4">Program Formats</h4>
                <ul className="pc-simple-list">
                  <li><strong>2-Hour Impact Session:</strong> Powerful motivational experience.</li>
                  <li><strong>Half-Day Workshop:</strong> Deep learning with activities.</li>
                  <li><strong>One-Day Intensive:</strong> Leadership deep-dive.</li>
                  <li><strong>Two-Day Bootcamp:</strong> Complete student transformation.</li>
                </ul>
             </div>
             <div className="pc-detail-box bg-secondary border-outline glass-light">
                <h4 className="hc-mb-4">Outcomes</h4>
                <ul className="hc-check-list">
                  <li>Stronger Islamic identity & greater confidence</li>
                  <li>Better discipline & leadership skills</li>
                  <li>Academic motivation & clear life direction</li>
                  <li>Practical success habits & personal action plan</li>
                </ul>
             </div>
             <div className="pc-detail-box bg-secondary border-outline glass-light">
                <h4 className="hc-mb-4">Ideal Audience</h4>
                <div className="hc-pill-container">
                  <span className="hc-tag-pill">Schools</span>
                  <span className="hc-tag-pill">Madrasas</span>
                  <span className="hc-tag-pill">Colleges</span>
                  <span className="hc-tag-pill">Youth Orgs</span>
                  <span className="hc-tag-pill">Student Conferences</span>
                </div>
             </div>
          </div>
          
          <div className="pc-cta-box panel-dark center hc-mt-8 glass-dark">
            <h3 className="text-white hc-mb-2">Build Future Leaders Today</h3>
            <p className="text-muted hc-mb-6">Equip your students with the faith, character, and leadership skills needed to thrive in the modern world.</p>
            <button className="btn-primary" onClick={() => openBookingModal('The Rise of a Leader™')}>Book The Rise of a Leader™</button>
          </div>
        </div>
      </section>

      {/* PROGRAM 02: FOR PARENTS */}
      <section 
        className="section-padding bg-secondary hc-relative"
        style={{
          backgroundImage: 'linear-gradient(rgba(245, 240, 230, 0.3), rgba(245, 240, 230, 0.5)), url("/paranting.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="hc-watermark hc-watermark-center" style={{ zIndex: 0 }}>PARENTS</div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pc-program-header center hc-mb-8 glass-light" style={{ padding: '2rem', borderRadius: '20px', maxWidth: '800px', margin: '0 auto 3rem auto', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div className="hc-badge" style={{ background: 'var(--panel-dark)', color: 'white' }}>Program 02 (For Parents)</div>
            <h2 className="hc-section-title hc-mt-2">LEGACY PARENTING™</h2>
            <h4 className="text-accent hc-mt-2 text-large">Raising Children Who Succeed in Duniya and Akhirah</h4>
            <p className="text-large text-dark text-italic hc-mt-4">
              "Transform Your Parenting. Strengthen Your Family. Build a Lasting Legacy."
            </p>
          </div>

          <div className="pc-grid-overview hc-mb-8">
            <div className="pc-overview-card panel-dark glass-dark">
              <h3 className="text-white hc-mb-4">Program Overview</h3>
              <p className="text-muted hc-mb-4">
                Every parent wants their child to succeed. But true success is more than academic achievement. True success is raising children who possess:
              </p>
              <div className="hc-pill-container hc-mb-4">
                <span className="hc-tag-pill" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>Strong faith</span>
                <span className="hc-tag-pill" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>Noble character</span>
                <span className="hc-tag-pill" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>Emotional intelligence</span>
                <span className="hc-tag-pill" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>Responsibility</span>
                <span className="hc-tag-pill" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>Leadership</span>
                <span className="hc-tag-pill" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>Compassion & Purpose</span>
              </div>
              <hr className="hc-divider" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} />
              <p className="text-accent text-bold">
                Legacy Parenting™ is a transformational family development program that equips Muslim parents with practical tools, Islamic guidance, and proven strategies for raising righteous, confident, and resilient children.
              </p>
              
              <div className="hc-mt-6 bg-secondary" style={{ padding: '1.5rem', borderRadius: '12px' }}>
                <h4 className="text-dark hc-mb-2">Challenges We Address:</h4>
                <p className="text-small text-secondary">
                  Parent-child communication gaps • Screen addiction • Lack of discipline • Emotional disconnect • Weak Islamic identity • Teenage challenges • Behavioral issues • Family conflicts • Academic pressure
                </p>
              </div>
            </div>
            
            <div className="pc-learning-areas bg-white border-outline glass-light">
              <h3 className="text-dark hc-mb-6">Key Learning Areas</h3>
              <div className="pc-areas-grid-dark">
                <div className="pc-area-item">
                  <h4 className="text-dark">The Parent As A Leader</h4>
                  <p className="text-secondary text-small">Becoming a role model, leading through example, building influence at home.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-dark">Faith-Centered Parenting</h4>
                  <p className="text-secondary text-small">Creating an Islamic environment, teaching values naturally, nurturing love for Allah.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-dark">Building Relationships</h4>
                  <p className="text-secondary text-small">Trust, communication, and emotional connection.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-dark">Positive Discipline</h4>
                  <p className="text-secondary text-small">Boundaries without anger, respect-based parenting, consistency.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-dark">Confident Children</h4>
                  <p className="text-secondary text-small">Self-esteem, responsibility, leadership habits.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-dark">Technology Challenges</h4>
                  <p className="text-secondary text-small">Managing screen addiction, social media awareness, digital boundaries.</p>
                </div>
                <div className="pc-area-item">
                  <h4 className="text-dark">Family Culture</h4>
                  <p className="text-secondary text-small">Creating traditions, building shared values, strengthening unity.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pc-grid-details">
             <div className="pc-detail-box bg-white border-outline glass-light">
                <h4 className="hc-mb-4 text-dark">Program Formats</h4>
                <ul className="pc-simple-list">
                  <li><strong>2-Hour Masterclass:</strong> Introductory parenting tools.</li>
                  <li><strong>Half-Day Workshop:</strong> Family success strategies.</li>
                  <li><strong>One-Day Summit:</strong> Parenting transformation.</li>
                  <li><strong>Two-Day Intensive:</strong> Complete legacy parenting.</li>
                </ul>
             </div>
             <div className="pc-detail-box bg-white border-outline glass-light">
                <h4 className="hc-mb-4 text-dark">Outcomes</h4>
                <ul className="hc-check-list text-dark">
                  <li>Stronger connection & communication</li>
                  <li>Practical parenting systems & Islamic culture</li>
                  <li>Reduced conflict & increased confidence</li>
                  <li>Clear family vision & long-term roadmap</li>
                </ul>
             </div>
             <div className="pc-detail-box bg-white border-outline glass-light">
                <h4 className="hc-mb-4 text-dark">Ideal Audience</h4>
                <div className="hc-pill-container">
                  <span className="hc-tag-pill">Parents</span>
                  <span className="hc-tag-pill">Schools</span>
                  <span className="hc-tag-pill">Madrasas</span>
                  <span className="hc-tag-pill">Community Orgs</span>
                  <span className="hc-tag-pill">Family Conferences</span>
                  <span className="hc-tag-pill">Islamic Centers</span>
                </div>
             </div>
          </div>
          
          <div className="pc-cta-box bg-accent center hc-mt-8">
            <h3 className="text-white hc-mb-2">The Future Of Your Family Begins Today</h3>
            <p className="text-dark hc-mb-6">The greatest legacy you will ever leave is not what you own. It is who your children become.</p>
            <button className="btn-dark" style={{ border: 'none' }} onClick={() => openBookingModal('Legacy Parenting™')}>Book Legacy Parenting™</button>
          </div>
        </div>
      </section>

      {/* BOOKING MODAL */}
      {isModalOpen && (
        <div className="booking-modal-overlay">
          <div className="booking-modal-content">
            <div className="booking-modal-header">
              <h3 className="text-dark" style={{ margin: 0 }}>Book {selectedProgram}</h3>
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
                <label>Organization Name *</label>
                <input required type="text" name="organization" value={formData.organization} onChange={handleInputChange} placeholder="School, Madrasa, or Organization" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>{selectedProgram.includes('Parenting') ? 'Number of Members *' : 'Number of Students *'}</label>
                  <input required type="text" inputMode="numeric" name="students" value={formData.students} onChange={handleInputChange} placeholder="e.g., 50" />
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
                  <label>Address *</label>
                  <input required type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="City, State" />
                </div>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={formData.message} onChange={handleInputChange} placeholder="Any specific requirements or dates?" rows={3}></textarea>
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

export default ProgramContent;
