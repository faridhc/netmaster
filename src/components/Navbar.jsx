import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, User, Menu, Palette } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const themes = [
    { id: 'light', name: 'Light Theme' },
    { id: 'dark', name: 'Dark Theme' },
    { id: 'black', name: 'Black Hacker' },
    { id: 'green', name: 'Matrix Green' }
  ];

  return (
    <nav className="navbar" style={{
      height: 'var(--navbar-height)',
      backgroundColor: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 1.5rem',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="mobile-menu-btn" onClick={onMenuClick} style={{
          display: 'none',
          padding: '0.5rem'
        }}>
          <Menu size={24} />
        </button>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            backgroundColor: 'var(--primary)',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.2rem'
          }}>N</div>
          <span style={{ fontWeight: '700', fontSize: '1.25rem', letterSpacing: '-0.02em' }}>NetMaster <span style={{ color: 'var(--accent)' }}>Academy</span></span>
        </Link>
      </div>

      <div className="nav-search" style={{
        flex: 1,
        maxWidth: '500px',
        margin: '0 2rem',
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
      }}>
        <Search size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          placeholder="Search topics, labs, or commands..." 
          style={{
            width: '100%',
            padding: '0.625rem 1rem 0.625rem 2.75rem',
            backgroundColor: 'var(--background)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            fontSize: '0.9rem',
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Palette size={18} style={{ color: 'var(--text-muted)' }} />
          <select 
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            style={{
              padding: '0.25rem 0.5rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              backgroundColor: 'var(--background)',
              color: 'var(--text-primary)',
              fontSize: '0.8rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            {themes.map(t => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
        <button style={{ color: 'var(--text-muted)' }}><Bell size={20} /></button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) {
          .mobile-menu-btn { display: block !important; }
          .nav-search { display: none !important; }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
