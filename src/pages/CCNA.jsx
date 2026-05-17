import React from 'react';
import { Link } from 'react-router-dom';
import { ccnaTopics } from '../data/topics';
import * as Icons from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CCNA = () => {
  useScrollReveal();
  return (
    <div className="course-page">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>CCNA Routing & Switching</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '800px', marginBottom: '2rem' }}>
          This curriculum is designed to prepare you for the Cisco Certified Network Associate (CCNA) 200-301 exam. 
          Follow the modules in order to build your networking knowledge systematically.
        </p>

        <div className="reveal" style={{ 
          backgroundColor: 'var(--surface)', 
          padding: '2rem', 
          borderRadius: 'var(--radius-lg)', 
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Icons.Award size={20} color="var(--primary)" /> 200-301 Exam Breakdown
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {[
              { label: 'Network Fundamentals', value: '20%' },
              { label: 'Network Access', value: '20%' },
              { label: 'IP Connectivity', value: '25%' },
              { label: 'IP Services', value: '10%' },
              { label: 'Security Fundamentals', value: '15%' },
              { label: 'Automation & Programmability', value: '10%' }
            ].map((domain, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: '600' }}>{domain.label}</span>
                  <span style={{ color: 'var(--secondary)', fontWeight: '700' }}>{domain.value}</span>
                </div>
                <div style={{ height: '6px', backgroundColor: 'var(--background)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: domain.value, height: '100%', backgroundColor: 'var(--primary)' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="grid-cols-3">
        {ccnaTopics.map((topic, index) => {
          const Icon = Icons[topic.icon] || Icons.Book;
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
                backgroundColor: 'var(--background)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
                marginBottom: '1.25rem'
              }}>
                <Icon size={20} />
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: '600' }}>MODULE 0{index + 1}</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{topic.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>{topic.description}</p>
              <div style={{
                marginTop: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--secondary)',
                fontWeight: '600',
                fontSize: '0.9rem'
              }}>
                Start Lesson <Icons.ArrowRight size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default CCNA;
