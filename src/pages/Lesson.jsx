import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ccnaTopics, ccnpTopics } from '../data/topics';
import { lessonContent } from '../data/lessons';
import { ChevronLeft, ChevronRight, ChevronDown, CheckCircle2, Circle, BookOpen, Award } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Lesson = () => {
  const { id } = useParams();
  useScrollReveal();
  const allTopics = [...ccnaTopics, ...ccnpTopics];
  const topic = allTopics.find(t => t.id === id);
  const richLesson = lessonContent[id];

  const [openSections, setOpenSections] = useState({});
  const [activeSection, setActiveSection] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    if (richLesson) {
      const initial = {};
      richLesson.sections.forEach((s, i) => { initial[s.id] = i === 0; });
      setOpenSections(initial);
      setActiveSection(richLesson.sections[0]?.id);
    }
  }, [id]);

  // Scroll spy
  useEffect(() => {
    if (!richLesson) return;
    const handleScroll = () => {
      for (const section of richLesson.sections) {
        const el = document.getElementById(`section-${section.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top < 200 && rect.bottom > 100) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [richLesson]);

  if (!topic) return <div style={{ padding: '3rem' }}>Topic not found.</div>;

  const toggleSection = (sectionId) => {
    setOpenSections(prev => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  const handleAnswer = (index) => {
    setSelectedAnswer(index);
    const quiz = richLesson.quiz;
    if (index === quiz[currentQ].correct) setScore(s => s + 1);
    setTimeout(() => {
      if (currentQ < quiz.length - 1) {
        setCurrentQ(c => c + 1);
        setSelectedAnswer(null);
      } else {
        setQuizFinished(true);
      }
    }, 800);
  };

  // If there is no rich lesson content, fall back to basic display
  if (!richLesson) {
    return (
      <div style={{ maxWidth: '900px' }}>
        <Link to="/ccna" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
          <ChevronLeft size={16} /> Back to Course
        </Link>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{topic.title}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{topic.description}</p>
        <div style={{ marginTop: '2rem', padding: '2rem', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
          <p>Detailed lesson content for this module is coming soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="lesson-page" style={{ display: 'flex', gap: '2rem' }}>
      {/* Lesson Sidebar / Table of Contents */}
      <aside className="lesson-toc" style={{
        width: '240px',
        flexShrink: 0,
        position: 'sticky',
        top: 'calc(var(--navbar-height) + 2rem)',
        height: 'fit-content',
        maxHeight: 'calc(100vh - var(--navbar-height) - 4rem)',
        overflowY: 'auto'
      }}>
        <Link to="/ccna" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          <ChevronLeft size={14} /> Back to CCNA
        </Link>
        <p style={{ fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>Sections</p>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {richLesson.sections.map((section, i) => (
            <a
              key={section.id}
              href={`#section-${section.id}`}
              onClick={(e) => { e.preventDefault(); document.getElementById(`section-${section.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); setOpenSections(prev => ({ ...prev, [section.id]: true })); }}
              style={{
                padding: '0.5rem 0.75rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                color: activeSection === section.id ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: activeSection === section.id ? 'rgba(0, 80, 115, 0.06)' : 'transparent',
                fontWeight: activeSection === section.id ? '600' : '400',
                borderLeft: activeSection === section.id ? '3px solid var(--secondary)' : '3px solid transparent',
                transition: 'all 0.2s'
              }}
            >
              {i + 1}. {section.title}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, maxWidth: '800px' }}>
        <header className="reveal" style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <span className="badge badge-blue">{richLesson.examWeight} of Exam</span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{richLesson.sections.length} sections</span>
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{richLesson.title}</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Comprehensive coverage of all {richLesson.title} exam topics from the Cisco 200-301 CCNA blueprint.
          </p>
        </header>

        {/* Collapsible Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {richLesson.sections.map((section, i) => (
            <section
              key={section.id}
              id={`section-${section.id}`}
              className="reveal"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                transition: 'border-color 0.2s',
                borderColor: openSections[section.id] ? 'var(--secondary)' : 'var(--border)'
              }}
            >
              <button
                onClick={() => toggleSection(section.id)}
                style={{
                  width: '100%',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: openSections[section.id] ? 'rgba(0, 188, 235, 0.04)' : 'transparent',
                  borderBottom: openSections[section.id] ? '1px solid var(--border)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  <span style={{
                    width: '28px', height: '28px', borderRadius: '6px',
                    backgroundColor: openSections[section.id] ? 'var(--secondary)' : 'var(--background)',
                    color: openSections[section.id] ? 'white' : 'var(--text-muted)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.8rem', fontWeight: '700', transition: 'all 0.2s'
                  }}>{i + 1}</span>
                  {section.title}
                </span>
                <ChevronDown
                  size={18}
                  style={{
                    color: 'var(--text-muted)',
                    transform: openSections[section.id] ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.3s'
                  }}
                />
              </button>
              {openSections[section.id] && (
                <div className="lesson-body" style={{ padding: '1.5rem' }}>
                  {section.content}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Quiz Section */}
        {richLesson.quiz && (
          <section className="reveal" style={{ marginTop: '3rem', padding: '2.5rem', backgroundColor: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
            {!quizStarted ? (
              <div style={{ textAlign: 'center' }}>
                <Award size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <h2 style={{ marginBottom: '0.75rem' }}>Knowledge Check</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{richLesson.quiz.length} questions on {richLesson.title}</p>
                <button className="btn btn-primary" style={{ padding: '0.875rem 2rem' }} onClick={() => setQuizStarted(true)}>Start Quiz</button>
              </div>
            ) : !quizFinished ? (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Question {currentQ + 1} of {richLesson.quiz.length}</span>
                  <div style={{ display: 'flex', gap: '0.375rem' }}>
                    {richLesson.quiz.map((_, qi) => (
                      <div key={qi} style={{ width: '24px', height: '4px', borderRadius: '2px', backgroundColor: qi <= currentQ ? 'var(--primary)' : 'var(--border)' }} />
                    ))}
                  </div>
                </div>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', lineHeight: '1.5' }}>{richLesson.quiz[currentQ].question}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {richLesson.quiz[currentQ].options.map((opt, oi) => {
                    const isSelected = selectedAnswer === oi;
                    const isCorrect = oi === richLesson.quiz[currentQ].correct;
                    const showResult = selectedAnswer !== null;
                    let borderColor = 'var(--border)';
                    let bg = 'transparent';
                    if (showResult && isSelected && isCorrect) { borderColor = 'var(--success)'; bg = 'rgba(16, 185, 129, 0.05)'; }
                    if (showResult && isSelected && !isCorrect) { borderColor = 'var(--danger)'; bg = 'rgba(239, 68, 68, 0.05)'; }
                    if (showResult && !isSelected && isCorrect) { borderColor = 'var(--success)'; bg = 'rgba(16, 185, 129, 0.03)'; }
                    return (
                      <button
                        key={oi}
                        disabled={selectedAnswer !== null}
                        onClick={() => handleAnswer(oi)}
                        style={{
                          padding: '1rem 1.25rem', textAlign: 'left', borderRadius: 'var(--radius)',
                          border: `1px solid ${borderColor}`, backgroundColor: bg,
                          display: 'flex', alignItems: 'center', gap: '0.75rem',
                          transition: 'all 0.2s', opacity: showResult && !isSelected && !isCorrect ? 0.5 : 1,
                          cursor: selectedAnswer !== null ? 'default' : 'pointer'
                        }}
                      >
                        {showResult && isCorrect ? <CheckCircle2 size={18} color="var(--success)" /> : <Circle size={18} color={borderColor} />}
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: score >= richLesson.quiz.length * 0.6 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: score >= richLesson.quiz.length * 0.6 ? 'var(--success)' : 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', fontSize: '1.5rem', fontWeight: '700' }}>
                  {score}/{richLesson.quiz.length}
                </div>
                <h2 style={{ marginBottom: '0.75rem' }}>{score >= richLesson.quiz.length * 0.6 ? 'Great Job!' : 'Keep Studying!'}</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>You scored {score} out of {richLesson.quiz.length} ({Math.round(score / richLesson.quiz.length * 100)}%)</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                  <button className="btn btn-outline" onClick={() => { setQuizStarted(false); setQuizFinished(false); setSelectedAnswer(null); setCurrentQ(0); setScore(0); }}>Retake Quiz</button>
                  <Link to="/ccna" className="btn btn-primary">Next Module <ChevronRight size={18} /></Link>
                </div>
              </div>
            )}
          </section>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .lesson-body h4 { margin: 1.5rem 0 0.75rem; font-size: 1.1rem; color: var(--primary); font-weight: 600; }
        .lesson-body p { margin-bottom: 1rem; color: var(--text-secondary); line-height: 1.7; }
        .lesson-body ul, .lesson-body ol { margin-bottom: 1.25rem; padding-left: 1.25rem; }
        .lesson-body li { margin-bottom: 0.5rem; color: var(--text-secondary); line-height: 1.6; }
        .lesson-body ol li { list-style: decimal; }
        .lesson-body ul li { list-style: disc; }
        .lesson-body code { background: var(--background); padding: 0.15rem 0.4rem; border-radius: 4px; font-family: 'JetBrains Mono', monospace; font-size: 0.85em; }

        .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin: 1rem 0; }
        .info-card { padding: 1.25rem; border: 1px solid var(--border); border-radius: var(--radius); background: var(--background); }
        .info-card h4 { margin: 0 0 0.5rem !important; font-size: 1rem !important; color: var(--secondary) !important; }
        .info-card p { margin-bottom: 0 !important; font-size: 0.9rem; }

        .lesson-table { width: 100%; border-collapse: collapse; margin: 1rem 0 1.5rem; font-size: 0.9rem; }
        .lesson-table th { background: var(--primary); color: white; text-align: left; padding: 0.75rem 1rem; font-weight: 600; }
        .lesson-table td { padding: 0.75rem 1rem; border-bottom: 1px solid var(--border); color: var(--text-secondary); }
        .lesson-table tr:hover td { background: rgba(0, 188, 235, 0.03); }

        .warning-box { padding: 1rem 1.25rem; border-left: 4px solid var(--warning); background: rgba(245, 158, 11, 0.05); border-radius: 0 var(--radius) var(--radius) 0; margin: 1rem 0; font-size: 0.9rem; color: var(--text-secondary); }
        .tip-box { padding: 1rem 1.25rem; border-left: 4px solid var(--secondary); background: rgba(0, 188, 235, 0.05); border-radius: 0 var(--radius) var(--radius) 0; margin: 1rem 0; font-size: 0.9rem; color: var(--text-secondary); }

        .osi-layers { display: flex; flex-direction: column; gap: 0; margin: 1rem 0 1.5rem; }
        .osi-layer { display: grid; grid-template-columns: 40px 140px 1fr; padding: 0.75rem 1rem; border: 1px solid var(--border); border-bottom: none; }
        .osi-layer:last-child { border-bottom: 1px solid var(--border); border-radius: 0 0 var(--radius) var(--radius); }
        .osi-layer:first-child { border-radius: var(--radius) var(--radius) 0 0; }
        .layer-num { font-weight: 700; color: var(--primary); }
        .layer-name { font-weight: 600; color: var(--text-primary); }
        .layer-desc { font-size: 0.85rem; color: var(--text-muted); }
        .l7 { background: rgba(0, 188, 235, 0.08); }
        .l6 { background: rgba(0, 188, 235, 0.06); }
        .l5 { background: rgba(0, 188, 235, 0.04); }
        .l4 { background: rgba(0, 80, 115, 0.08); }
        .l3 { background: rgba(0, 80, 115, 0.06); }
        .l2 { background: rgba(0, 80, 115, 0.04); }
        .l1 { background: rgba(0, 80, 115, 0.02); }

        @media (max-width: 1024px) {
          .lesson-toc { display: none !important; }
          .lesson-page { flex-direction: column !important; }
        }
      `}} />
    </div>
  );
};

export default Lesson;
