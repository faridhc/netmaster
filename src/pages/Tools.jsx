import React, { useState } from 'react';
import { Calculator, Globe, Binary, Hash } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Tools = () => {
  useScrollReveal();
  const [ip, setIp] = useState('192.168.1.1');
  const [mask, setMask] = useState('24');
  
  // Basic calculation logic for display
  const calculateSubnet = () => {
    // This is a simplified frontend representation
    return {
      network: ip.split('.').slice(0, 3).join('.') + '.0',
      broadcast: ip.split('.').slice(0, 3).join('.') + '.255',
      hosts: Math.pow(2, 32 - parseInt(mask)) - 2,
      wildcard: '0.0.0.255'
    };
  };

  const results = calculateSubnet();

  return (
    <div className="tools-page">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Network Engineering Tools</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Free utilities for network administrators and students.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <section className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Calculator className="color-primary" />
            <h2 style={{ fontSize: '1.5rem' }}>Subnet Calculator</h2>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>IP Address</label>
              <input 
                type="text" 
                value={ip} 
                onChange={(e) => setIp(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Subnet Mask (CIDR)</label>
              <select 
                value={mask} 
                onChange={(e) => setMask(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}
              >
                {[...Array(31)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>/{i + 1}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginTop: '2rem', padding: '1.5rem', backgroundColor: 'var(--background)', borderRadius: 'var(--radius)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Network Address</p>
                <p style={{ fontWeight: '600' }}>{results.network}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Broadcast Address</p>
                <p style={{ fontWeight: '600' }}>{results.broadcast}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Usable Hosts</p>
                <p style={{ fontWeight: '600' }}>{results.hosts.toLocaleString()}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Wildcard Mask</p>
                <p style={{ fontWeight: '600' }}>{results.wildcard}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Binary className="color-primary" />
            <h2 style={{ fontSize: '1.5rem' }}>IP to Binary Converter</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Quickly convert dotted-decimal IP addresses to binary representation.</p>
          
          <div style={{ padding: '1.5rem', backgroundColor: '#1e293b', borderRadius: 'var(--radius)', color: '#2dd4bf', fontFamily: 'monospace' }}>
            <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' }}>// Binary Representation of {ip}</p>
            {ip.split('.').map((octet, i) => (
              <span key={i}>{parseInt(octet).toString(2).padStart(8, '0')}{i < 3 ? '.' : ''}</span>
            ))}
          </div>
        </section>
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 900px) {
          .tools-page > div { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
};

export default Tools;
