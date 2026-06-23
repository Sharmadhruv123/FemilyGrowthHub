import './ContactContent.css';

const ContactContent = () => {
  return (
    <div className="contact-container">
      {/* HERO SECTION */}
      <section className="hc-hero-section islamic-pattern-dark" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="hc-watermark hc-watermark-center">CONTACT</div>
        
        <div className="container hc-relative">
          <div className="center">
            <div className="hc-badge hc-mb-4" style={{ margin: '0 auto' }}>Get In Touch</div>
            <h1 className="hc-hero-title">
              Let's Start a <span className="text-accent">Conversation</span>
            </h1>
            <p className="hc-mt-4 text-secondary text-large" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Whether you want to invite Sarfaraz Azhari to speak, enroll in a program, or seek guidance for your family, we are here to help.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT INFO & FORM */}
      <section className="section-padding bg-secondary hc-relative">
        <div className="container">
          <div className="contact-grid">
            
            {/* Left: Contact Info */}
            <div className="contact-info-card panel-dark islamic-pattern-dark">
              <h2 className="text-white hc-mb-6">Contact Information</h2>
              <p className="text-muted hc-mb-8">
                Reach out to our dedicated team. We aim to respond to all inquiries within 24-48 hours.
              </p>
              
              {/* <div className="info-item hc-mb-6">
                <h4 className="text-accent hc-mb-2">For Speaking & Events</h4>
                <p className="text-white">events@sarfarazazhari.com</p>
              </div>
              
              <div className="info-item hc-mb-6">
                <h4 className="text-accent hc-mb-2">For Academy & Programs</h4>
                <p className="text-white">academy@sarfarazazhari.com</p>
              </div>
              
              <div className="info-item hc-mb-6">
                <h4 className="text-accent hc-mb-2">General Inquiries</h4>
                <p className="text-white">info@sarfarazazhari.com</p>
              </div> */}

              <div className="info-item hc-mb-6">
                <h4 className="text-accent hc-mb-2">Address</h4>
                <p className="text-white" style={{ lineHeight: '1.8' }}>
                  Sarfaraz Azhari<br/>
                  Darul Uloom Anwar Raza<br/>
                  Navsari Gujarat<br/>
                  396-445<br/>
                  94265 27408
                </p>
                
                {/* Google Map Embed */}
                <iframe 
                  src="https://maps.google.com/maps?q=Darul%20Uloom%20Anwar%20Raza,%20Navsari,%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="220" 
                  style={{ border: 0, borderRadius: '12px', marginTop: '1.5rem' }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Darul Uloom Anwar Raza Map Location"
                ></iframe>
              </div>
              
              <hr className="hc-divider hc-mt-8 hc-mb-8" style={{ borderColor: 'var(--border-dark)' }} />
              
              {/* <h4 className="text-white hc-mb-4">Follow The Movement</h4>
              <div className="social-links">
                <a href="#" className="social-link">Instagram</a>
                <a href="#" className="social-link">YouTube</a>
                <a href="#" className="social-link">Facebook</a>
                <a href="#" className="social-link">LinkedIn</a>
              </div> */}
            </div>
            {/* Right: Contact Form */}
            <div className="contact-form-card bg-white border-outline">
              <h2 className="text-dark hc-mb-6">Send a Message</h2>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input type="text" id="firstName" placeholder="Your first name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" placeholder="Your last name" required />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="you@example.com" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject / Purpose of Inquiry</label>
                  <select id="subject" required>
                    <option value="" disabled selected>Select a subject...</option>
                    <option value="speaking">Speaking Invitation</option>
                    <option value="academy">Family Excellence Academy</option>
                    <option value="live_programs">Live Programs / Bootcamps</option>
                    <option value="consultation">Private Mentorship</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" rows={5} placeholder="How can we help you?" required></textarea>
                </div>
                
                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  Send Message
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="section-padding hc-relative">
        <div className="hc-watermark hc-watermark-center" style={{ top: '50%' }}>FAQ</div>
        <div className="container">
          <div className="hc-section-header center hc-mb-12">
            <h2 className="hc-section-title text-dark">Frequently Asked Questions</h2>
          </div>
          
          <div className="faq-grid">
            <div className="faq-item">
              <h4 className="text-dark hc-mb-2">Do you offer 1-on-1 private counseling?</h4>
              <p className="text-secondary text-small">Currently, direct mentorship is highly limited due to scheduling. However, the Family Excellence Academy provides extensive interactive Q&A sessions designed to address specific family challenges.</p>
            </div>
            <div className="faq-item">
              <h4 className="text-dark hc-mb-2">How do I invite Sarfaraz Azhari to my community?</h4>
              <p className="text-secondary text-small">Please select "Speaking Invitation" in the contact form above and provide details about your event, audience size, and proposed dates. Our team will get back to you with availability.</p>
            </div>
            <div className="faq-item">
              <h4 className="text-dark hc-mb-2">When does the next Academy cohort begin?</h4>
              <p className="text-secondary text-small">Enrollment periods open periodically. Contact our Academy team using the form above to be placed on the priority waitlist for the next intake.</p>
            </div>
            <div className="faq-item">
              <h4 className="text-dark hc-mb-2">Can organizations partner for programs?</h4>
              <p className="text-secondary text-small">Yes, we frequently partner with schools, Masajid, and community centers to deliver tailored "Rise of a Leader" and "Legacy Parenting" workshops.</p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default ContactContent;
