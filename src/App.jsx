import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import CCNA from './pages/CCNA';
import CCNP from './pages/CCNP';
import Lesson from './pages/Lesson';
import Tools from './pages/Tools';
import Labs from './pages/Labs';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/*" element={<AppShell />} />
      </Routes>
    </Router>
  );
}

function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
      <div className="app-container">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ccna" element={<CCNA />} />
            <Route path="/ccnp" element={<CCNP />} />
            <Route path="/lesson/:id" element={<Lesson />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div 
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
              zIndex: 85,
              backdropFilter: 'blur(2px)'
            }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>
  );
}

export default App;
