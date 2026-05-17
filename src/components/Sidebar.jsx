import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  Award, 
  Terminal, 
  Wrench, 
  Info, 
  Mail,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'CCNA Course', path: '/ccna', icon: BookOpen },
    { name: 'CCNP Course', path: '/ccnp', icon: Award },
    { name: 'Practice Labs', path: '/labs', icon: Terminal },
    { name: 'Network Tools', path: '/tools', icon: Wrench },
    { name: 'About Us', path: '/about', icon: Info },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} style={{
      width: 'var(--sidebar-width)',
      backgroundColor: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      padding: 'calc(var(--navbar-height) + 1.5rem) 1rem 1.5rem',
      zIndex: 90,
      transition: 'transform 0.3s ease'
    }}>
      <div className="sidebar-group">
        <p style={{
          fontSize: '0.75rem',
          fontWeight: '700',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '1rem',
          paddingLeft: '0.75rem'
        }}>Learning Paths</p>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {navItems.map((item, i) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem',
                borderRadius: 'var(--radius)',
                gap: '0.75rem',
                backgroundColor: isActive ? 'var(--secondary)' : 'transparent',
                color: isActive ? 'white' : 'var(--text-secondary)',
                fontWeight: isActive ? '600' : '500',
                transition: 'all 0.2s',
                animation: 'slideIn 0.5s ease backwards',
                animationDelay: `${i * 0.1}s`
              })}
              className="sidebar-link"
            >
              <item.icon size={20} />
              <span style={{ flex: 1 }}>{item.name}</span>
              <ChevronRight size={16} opacity={0.5} />
            </NavLink>
          ))}
        </nav>
      </div>



      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) {
          .sidebar { transform: translateX(-100%); }
          .sidebar.open { transform: translateX(0); box-shadow: var(--shadow-lg); }
        }
        .sidebar-link:hover:not(.active) {
          background-color: var(--background) !important;
          color: var(--primary) !important;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}} />
    </aside>
  );
};

export default Sidebar;
