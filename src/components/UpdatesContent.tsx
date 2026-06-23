import { useState, useEffect } from 'react';
import { updateService, type UpdateItem } from '../services/updateService';
import { Image as ImageIcon } from 'lucide-react';
import './UpdatesContent.css';

const UpdatesContent = () => {
  const [updates, setUpdates] = useState<UpdateItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchUpdates() {
    try {
      const data = await updateService.getUpdates();
      setUpdates(data);
    } catch (error) {
      console.error("Failed to load updates", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUpdates();
  }, []);

  // Segregate data
  const thoughts = updates.filter(u => u.category === 'Thought');
  const events = updates.filter(u => u.category === 'Event');
  const news = updates.filter(u => u.category === 'News');

  const getMonth = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short' });
  };
  
  const getDay = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { day: '2-digit' });
  };
  
  const getYear = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric' });
  };

  return (
    <div className="updates-container">
      <section className="section-padding panel-light">
        <div className="container">
          <div className="hc-section-header center hc-mb-8">
            <div className="hc-badge hc-mb-4" style={{ margin: '0 auto' }}>LATEST INFO</div>
            <h1 className="hc-section-title text-dark">Updates & Thoughts</h1>
            <p className="text-secondary hc-mt-4" style={{ maxWidth: '700px', margin: '1rem auto' }}>
              Stay up to date with our upcoming events, latest news, and reflections from Sarfaraz Azhari.
            </p>
          </div>

          {loading ? (
            <div className="center hc-mt-8">
              <p className="text-secondary">Loading updates...</p>
            </div>
          ) : updates.length === 0 ? (
            <div className="empty-state">
              <h3 className="text-dark hc-mb-2">No updates yet</h3>
              <p className="text-secondary">Check back soon for upcoming events and new thoughts!</p>
            </div>
          ) : (
            <>
              {/* SECTION 1: THOUGHTS (Poet Style) */}
              {thoughts.length > 0 && (
                <div className="updates-section">
                  <h2 className="updates-section-title">Reflections</h2>
                  <div className="thoughts-container">
                    {thoughts.map(thought => (
                      <div key={thought.id} className="thought-card">
                        <div className="thought-text">
                          "{thought.content}"
                        </div>
                        <div className="thought-meta">
                          <span className="thought-author">— {thought.title || 'Sarfaraz Azhari'}</span>
                          <span className="thought-date">{new Date(thought.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 2: EVENTS (Ticket Style) */}
              {events.length > 0 && (
                <div className="updates-section">
                  <h2 className="updates-section-title">Upcoming Events</h2>
                  <div className="events-container">
                    {events.map(event => (
                      <div key={event.id} className="ticket-card">
                        <div className="ticket-stub">
                          <span className="ticket-date-month">{getMonth(event.date)}</span>
                          <span className="ticket-date-day">{getDay(event.date)}</span>
                          <span className="ticket-date-year">{getYear(event.date)}</span>
                          <span className="ticket-pass-label">Entry Pass</span>
                          <span className="ticket-stub-hole-top"></span>
                          <span className="ticket-stub-hole-bottom"></span>
                        </div>
                        <div className="ticket-body">
                          <div className="ticket-watermark">EVENT</div>
                          <h3 className="ticket-title">{event.title}</h3>
                          <p className="ticket-desc">{event.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 3: NEWS (Article Style) */}
              {news.length > 0 && (
                <div className="updates-section">
                  <h2 className="updates-section-title">Latest News</h2>
                  <div className="news-container">
                    {news.map(article => (
                      <div key={article.id} className="article-card">
                        <div className="article-image-container">
                          {article.imageUrl ? (
                            <img src={article.imageUrl} alt={article.title} className="article-image" />
                          ) : (
                            <div className="article-image-placeholder">
                              <ImageIcon size={48} opacity={0.5} />
                            </div>
                          )}
                        </div>
                        <div className="article-content">
                          <div className="article-meta">
                            <span className="article-category">News Article</span>
                            <span className="article-date">
                              {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </span>
                          </div>
                          <h3 className="article-title">{article.title}</h3>
                          <p className="article-desc">{article.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default UpdatesContent;
