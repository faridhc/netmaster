import { Target, Users, MapPin } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const About = () => {
  useScrollReveal();
  return (
    <div className="about-page">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>About NetMaster Academy</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Your premier destination for network engineering excellence.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
        <section className="card reveal">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Target color="var(--primary)" />
            <h2 style={{ fontSize: '1.5rem' }}>Our Mission</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            To provide accessible, high-quality, and practical networking education that bridges the gap between theory and industry requirements. 
            We believe that mastering the fundamentals of routing, switching, and security is the key to a successful career in IT infrastructure.
          </p>
        </section>

        <section className="card reveal">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Users color="var(--primary)" />
            <h2 style={{ fontSize: '1.5rem' }}>Our Team</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            Founded by a group of CCIE-certified engineers and technical educators, NetMaster Academy brings decades of real-world experience to your screen. 
            Our instructors have designed and managed massive enterprise networks for Fortune 500 companies.
          </p>
        </section>
      </div>

      <section className="reveal" style={{ marginTop: '4rem' }}>
        <h2 style={{ marginBottom: '2rem' }}>The Roadmap</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', padding: '2rem 0' }}>
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '2px', backgroundColor: 'var(--border)', zIndex: 0 }}></div>
          
          {[
            { title: 'CCNA', desc: 'Fundamentals', icon: 'BookOpen' },
            { title: 'CCNP', desc: 'Advanced Routing', icon: 'Award' },
            { title: 'Security', desc: 'Defense', icon: 'Shield' },
            { title: 'Cloud', desc: 'Modern Infra', icon: 'Globe' }
          ].map((item, i) => (
            <div key={i} style={{ position: 'relative', zIndex: 1, backgroundColor: 'var(--background)', padding: '1rem', textAlign: 'center' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem' }}>{i + 1}</div>
              <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.title}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
