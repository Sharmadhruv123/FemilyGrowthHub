import './Features.css';

const Features = () => {
  const topics = [
    {
      name: "Effective Communication",
      role: "Master techniques to communicate better with your children, fostering trust, respect, and open dialogue.",
      image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=300&h=300",
      offset: "0px"
    },
    {
      name: "Leading by Example",
      role: "Discover how your behavior influences your child and how to inspire them with your actions and faith.",
      image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=300&h=300",
      offset: "-40px"
    },
    {
      name: "The Power of Dua",
      role: "Learn the significance of prayer in parenting and how to build a spiritual connection with your child.",
      image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&q=80&w=300&h=300",
      offset: "-80px"
    }
  ];

  return (
    <section className="tutors-section container section-padding">
      <div className="tutors-header">
        <div className="star-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#0ea5e9" stroke="none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </div>
        <h2 className="section-title-large">What You’ll Learn In<br/>Family Growth Hub?</h2>
      </div>

      <div className="tutors-grid">
        {topics.map((tutor, index) => (
          <div className="tutor-card" key={index} style={{ marginTop: tutor.offset }}>
            <div className="tutor-image-container">
              <div className="tutor-bg-shape"></div>
              <img src={tutor.image} alt={tutor.name} className="tutor-image" />
            </div>
            <div className="tutor-info">
              <h3>{tutor.name}</h3>
              <p>{tutor.role}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="tutors-footer">
         <span className="view-all-link-bottom">View All Topics &rarr;</span>
      </div>
    </section>
  );
};

export default Features;
