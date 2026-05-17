import React from 'react';
import { Link } from 'react-router-dom';
import { ccnpTopics } from '../data/topics';
import * as Icons from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CCNP = () => {
  useScrollReveal();
  return (
    <div className="course-page">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>CCNP Enterprise</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px' }}>
          Advance your networking career with the Cisco Certified Network Professional (CCNP) curriculum. 
          Focus on enterprise-scale networking, advanced routing protocols, and complex network design.
        </p>
      </header>

      <div className="grid-cols-3">
        {ccnpTopics.map((topic, index) => {
          const Icon = Icons[topic.icon] || Icons.Award;
          return (
            <Link key={topic.id} to={`/lesson/${topic.id}`} className="card reveal" style={{
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
              transition: 'all 0.2s ease',
              animationDelay: `${index * 0.1}s`
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                backgroundColor: 'rgba(0, 80, 115, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
                marginBottom: '1.25rem'
              }}>
                <Icon size={20} />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: '600' }}>ADVANCED MODULE 0{index + 1}</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{topic.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>{topic.description}</p>
              <div style={{
                marginTop: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--primary)',
                fontWeight: '600',
                fontSize: '0.9rem'
              }}>
                Explore Advanced Topics <Icons.ArrowRight size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CCNP;
