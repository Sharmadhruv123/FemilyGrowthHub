import { useState } from 'react';
import './BookingContent.css';

const BookingContent = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    members: '',
    program: 'The Rise of a Leader',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    let { value } = e.target;

    // Only allow numbers for age and members
    if (name === 'age' || name === 'members') {
      value = value.replace(/\D/g, ''); // Strip non-digits
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const text = `*New Booking Inquiry*\n\n*Name:* ${formData.name}\n*Age:* ${formData.age}\n*Email:* ${formData.email}\n*Family Members:* ${formData.members}\n*Program:* ${formData.program}\n*Message:* ${formData.message}`;
    
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/919426527408?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="section-padding hc-relative">
      <div className="hc-watermark hc-watermark-center">BOOKING</div>
      <div className="container">
        <div className="booking-form-wrapper panel-dark">
          <div className="booking-header center hc-mb-8">
            <h1 className="hc-section-title text-white">Book a Program</h1>
            <p className="text-muted hc-mt-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
              Fill out the form below to inquire about our programs. Your message will be sent directly to our team via WhatsApp for a quick response.
            </p>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label htmlFor="age">Age *</label>
                <input type="text" inputMode="numeric" id="age" name="age" required value={formData.age} onChange={handleChange} placeholder="Your age" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="your@email.com" />
              </div>
              <div className="form-group">
                <label htmlFor="members">Number of Family Members *</label>
                <input type="text" inputMode="numeric" id="members" name="members" required value={formData.members} onChange={handleChange} placeholder="E.g., 4" />
              </div>
            </div>

            <div className="form-group hc-mt-6">
              <label htmlFor="program">Program of Interest *</label>
              <select id="program" name="program" required value={formData.program} onChange={handleChange}>
                <option value="The Rise of a Leader™">The Rise of a Leader™ (For Students)</option>
                <option value="Legacy Parenting™">Legacy Parenting™ (For Parents)</option>
                <option value="Online Signature Program">Online Signature Program</option>
                <option value="General Inquiry">General Mentorship / Other</option>
              </select>
            </div>

            <div className="form-group hc-mt-6">
              <label htmlFor="message">Your Message / Requirements *</label>
              <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} placeholder="Tell us about your needs or any specific questions you have..."></textarea>
            </div>

            <div className="center hc-mt-8">
              <button type="submit" className="btn-primary" style={{ width: '100%', maxWidth: '300px', fontSize: '1.1rem' }}>
                Send via WhatsApp
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '10px' }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingContent;
