import './ProgramHub.css';

interface ProgramHubProps {
  setCurrentPage: (page: string) => void;
}

const ProgramHub = ({ setCurrentPage }: ProgramHubProps) => {
  return (
    <div className="hub-container">
      <section className="hc-hero-section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="hc-watermark hc-watermark-center">CHOOSE</div>
        <div className="container hc-relative">
          <div className="center hc-mb-12">
            <h1 className="hc-hero-title">Choose Your <span className="text-accent">Path</span></h1>
            <p className="hc-mt-4 text-secondary text-large">Select a program format to learn more.</p>
          </div>
          
          <div className="hub-grid">
            {/* Live Programs Card */}
            <div className="hub-card bg-white" onClick={() => setCurrentPage('programs-live')}>
              <div className="hub-card-content">
                <div className="hc-badge hc-mb-4" style={{ alignSelf: 'flex-start' }}>In-Person & Live</div>
                <h2 className="text-dark">Transformational Programs</h2>
                <p className="text-secondary hc-mt-4 text-medium">
                  Live workshops, bootcamps, and summits designed for students (The Rise of a Leader™) and parents (Legacy Parenting™).
                </p>
                <div className="hc-mt-8 hub-action">
                  <span className="text-accent text-bold">Explore Live Programs &rarr;</span>
                </div>
              </div>
            </div>

            {/* Online Academy Card */}
            <div className="hub-card panel-dark" onClick={() => setCurrentPage('academy')}>
              <div className="hub-card-content">
                <div className="hc-badge hc-mb-4" style={{ alignSelf: 'flex-start', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>Online Ecosystem</div>
                <h2 className="text-white">Family Excellence Academy™</h2>
                <p className="text-muted hc-mt-4 text-medium">
                  A comprehensive online signature program and mentoring experience designed for modern Muslim families.
                </p>
                <div className="hc-mt-8 hub-action">
                  <span className="text-accent text-bold">Explore The Academy &rarr;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramHub;
