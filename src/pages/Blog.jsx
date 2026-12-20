import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaSpinner, FaCalendarAlt, FaClock, FaArrowRight } from "react-icons/fa";
import { supabase } from "../lib/supabase";
import { Helmet } from "react-helmet-async";
import blogHero from "../assets/generated/hero-blog-8k.png";

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribeStatus("Thanks for subscribing. We'll notify you when new articles are published.");
    setEmail("");
  };

  useEffect(() => {
    async function fetchPosts() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false });

      if (!error && data) {
        setPosts(data);
      }
      setLoading(false);
    }
    fetchPosts();
  }, []);

  return (
    <main>
      <Helmet>
        <title>Founder-Friendly Technology Insights | Cognivectra Blog</title>
        <meta name="description" content="Practical articles on cloud setup, automation, SaaS building blocks, and applied AI — written for founders building scalable startups." />
        <meta name="keywords" content="Cloud Architecture, AI Automation, SaaS Development, Startup Engineering, Cognivectra Insights" />
        <meta property="og:title" content="Founder-Friendly Technology Insights | Cognivectra Blog" />
        <meta property="og:description" content="Technical deep-dives and industry perspectives for startup founders." />
        <meta property="og:url" content="https://cognivectra.com/blog" />
      </Helmet>

      {/* HERO */}
      <section className="hero-modern">
        <div className="hero-modern-inner">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="hero-badge">Insights</span>

            <h1>
              Founder-Friendly <br />
              Technology Insights
            </h1>

            <p>
              Practical articles on cloud setup, automation, SaaS building blocks,
              and applied AI — written for founders building scalable startups.
            </p>

            <div className="hero-cta">
              <Link to="/contact" className="btn">
                Talk to an Architect
              </Link>
              <Link to="/services" className="btn-outline">
                View Services
              </Link>
            </div>

            <p className="hero-subtext">
              Cloud · Automation · SaaS · AI · Startup Engineering
            </p>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="industry-visual glass-panel">
              <img src={blogHero} alt="Blog & Insights" className="w-full h-full object-cover rounded-xl" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* LOADING STATE */}
      {loading && (
        <section className="services-modern">
          <div className="services-modern-grid">
            <div className="loading-card">
              <FaSpinner className="loading-card-icon spin" />
              <p className="loading-card-text">Loading insights...</p>
            </div>
          </div>
        </section>
      )}

      {/* POSTS GRID */}
      {!loading && posts.length > 0 && (
        <section className="services-modern">
          <div className="container">
            {/* FEATURED POST */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ marginBottom: '4rem' }}
            >
              <Link to={`/blog/${posts[0].slug}`} className="blog-featured-card">
                <div style={{ position: 'relative', overflow: 'hidden', minHeight: '280px' }}>
                  <img
                    src={posts[0].image_url || blogHero}
                    alt={posts[0].title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  />
                  <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem' }}>
                    <span className="hero-badge" style={{ background: 'var(--accent-primary)', color: '#fff', marginBottom: 0 }}>Featured Insight</span>
                  </div>
                </div>
                <div style={{ padding: 'clamp(1.75rem, 3.5vw, 3rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaCalendarAlt style={{ color: 'var(--accent-light)' }} /> {new Date(posts[0].published_at || posts[0].created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FaClock style={{ color: 'var(--accent-light)' }} /> {Math.ceil((posts[0].body?.length || 500) / 1000) + 2} min read</span>
                  </div>
                  <h2 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', fontWeight: 700, lineHeight: 1.25, marginBottom: '1rem' }}>{posts[0].title}</h2>
                  <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.6 }}>{posts[0].excerpt}</p>
                  <div className="btn" style={{ alignSelf: 'flex-start' }}>
                    Read Full Article <FaArrowRight style={{ fontSize: '0.8rem' }} />
                  </div>
                </div>
              </Link>
            </motion.div>

            <div className="section-header text-left" style={{ maxWidth: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <div>
                <span className="hero-badge" style={{ marginBottom: '0.75rem' }}>Latest Publications</span>
                <h3 style={{ margin: 0 }}>Fresh Perspectives</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', fontSize: '0.95rem', margin: 0 }}>
                Technical deep-dives and strategic frameworks for enterprise scaling and AI integration.
              </p>
            </div>

            <div className="services-modern-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem', padding: 0 }}>
              {posts.slice(1).map((post, idx) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to={`/blog/${post.slug}`} className="service-modern-card glass-panel" style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    background: 'rgba(255, 255, 255, 0.01)',
                    transition: 'all 0.4s ease'
                  }}>
                    <div style={{ height: '220px', overflow: 'hidden', position: 'relative' }}>
                      <img
                        src={post.image_url || blogHero}
                        alt={post.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      <div style={{ position: 'absolute', bottom: '1rem', left: '1rem' }}>
                        <span style={{
                          background: 'rgba(15, 23, 42, 0.8)',
                          backdropFilter: 'blur(8px)',
                          color: '#fff',
                          padding: '0.4rem 0.8rem',
                          borderRadius: '6px',
                          fontSize: '0.7rem',
                          fontWeight: '700',
                          border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                          INSIGHT
                        </span>
                      </div>
                    </div>
                    <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem', fontSize: '0.75rem', color: 'var(--text-secondary)', opacity: 0.7 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FaCalendarAlt /> {new Date(post.published_at || post.created_at).toLocaleDateString()}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FaClock /> {Math.ceil((post.body?.length || 500) / 1000) + 1} min read</span>
                      </div>
                      <h4 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '1rem', lineHeight: '1.3', color: '#fff' }}>{post.title}</h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '2rem', flex: 1, lineHeight: '1.6' }}>{post.excerpt}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-light)', fontWeight: '700', fontSize: '0.9rem' }}>
                        Read Insight <FaArrowRight style={{ fontSize: '0.7rem' }} />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EMPTY STATE */}
      {!loading && posts.length === 0 && (
        <section className="services-modern">
          <div className="container" style={{ maxWidth: '760px' }}>
            <div className="glass-panel" style={{ textAlign: 'center', padding: 'clamp(2.5rem, 5vw, 4.5rem) 2rem' }}>
              <h3>New Technical Articles Coming Soon</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '500px', margin: '0.75rem auto 2rem' }}>
                We are currently crafting technical deep-dives on applied AI and SaaS engineering.
                Subscribe to be notified when we publish.
              </p>
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', maxWidth: '460px', margin: '0 auto' }}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="contact-input"
                  style={{ flex: '1 1 240px', maxWidth: '300px' }}
                />
                <button type="submit" className="btn">Notify Me</button>
              </form>
              {subscribeStatus && (
                <div className="form-status-banner" role="status" style={{ maxWidth: '460px', marginLeft: 'auto', marginRight: 'auto' }}>
                  {subscribeStatus}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* VALUE BREAK */}
      {!loading && (
        <section className="why-modern">
          <div className="why-modern-inner">
            <h3>Founder-Friendly Content</h3>

            <div className="why-modern-grid">
              <div className="why-pill">No fluff, only execution</div>
              <div className="why-pill">Real startup examples</div>
              <div className="why-pill">Architecture best practices</div>
              <div className="why-pill">Automation blueprints</div>
              <div className="why-pill">Cost-aware engineering</div>
              <div className="why-pill">AI without hype</div>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta-modern">
        <div className="container text-center">
          <h3>Want Similar Results for Your Startup?</h3>
          <p>
            Share your current platform challenges and we’ll suggest
            the smallest useful starting point.
          </p>
          <Link to="/services" className="btn">
            Explore Our Services
          </Link>
        </div>
      </section>

    </main>
  );
}
