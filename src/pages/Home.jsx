import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Award, Shield, ArrowRight, Play } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Home = () => {
  useScrollReveal();
  return (
    <div className="home-page">
      <header className="hero reveal" style={{
        padding: '4rem 0',
        borderBottom: '1px solid var(--border)',
        marginBottom: '4rem'
      }}>
        <div style={{ maxWidth: '800px' }}>
          <span className="badge badge-blue" style={{ marginBottom: '1.5rem' }}>E-Learning Platform</span>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
            Master Networking from <span style={{ color: 'var(--secondary)' }}>CCNA</span> to <span style={{ color: 'var(--secondary)' }}>CCNP</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Empowering the next generation of network engineers with high-quality, 
            industry-standard training. Structured lessons, hands-on labs, and real-world scenarios.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/ccna" className="btn btn-primary" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>
              Start Learning <ArrowRight size={20} />
            </Link>
            <Link to="/labs" className="btn btn-outline" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>
              Explore Labs <Play size={18} />
            </Link>
          </div>
        </div>
      </header>

      <section className="tracks-section reveal" style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Learning Tracks</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div className="card reveal" style={{ animationDelay: '0.1s' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(0, 188, 235, 0.1)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <BookOpen size={24} />
            </div>
            <h3 style={{ marginBottom: '0.75rem' }}>CCNA Associate</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              Build a strong foundation in networking, from IP addressing to routing fundamentals and VLANs.
            </p>
            <Link to="/ccna" style={{ color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View Curriculum <ArrowRight size={16} />
            </Link>
          </div>

          <div className="card reveal" style={{ animationDelay: '0.2s' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(0, 80, 115, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Award size={24} />
            </div>
            <h3 style={{ marginBottom: '0.75rem' }}>CCNP Professional</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              Master advanced routing (BGP, OSPF), enterprise design, and complex network architectures.
            </p>
            <Link to="/ccnp" style={{ color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View Curriculum <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-section reveal" style={{
        backgroundColor: 'var(--primary)',
        color: 'white',
        borderRadius: 'var(--radius-lg)',
        padding: '3rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '2rem',
        textAlign: 'center'
      }}>
        <div>
          <h4 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' }}>50+</h4>
          <p style={{ opacity: 0.8 }}>Video Lessons</p>
        </div>
        <div>
          <h4 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' }}>20+</h4>
          <p style={{ opacity: 0.8 }}>Guided Labs</p>
        </div>
        <div>
          <h4 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' }}>10k+</h4>
          <p style={{ opacity: 0.8 }}>Students</p>
        </div>
        <div>
          <h4 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '0.5rem' }}>98%</h4>
          <p style={{ opacity: 0.8 }}>Success Rate</p>
        </div>
      </section>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .stats-section { grid-template-columns: repeat(2, 1fr) !important; }
          .hero h1 { font-size: 2.5rem !important; }
        }
      `}} />
    </div>
  );
};

export default Home;
