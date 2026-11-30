import { useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Code2,
  Github,
  GraduationCap,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  Palette,
  Phone,
  Sparkles,
} from 'lucide-react';
import { DeadpoolScene } from './components/DeadpoolScene';
import { PORTFOLIO_DATA, type SocialLink } from './data/portfolioData';

function renderSocialIcon(iconKey: SocialLink['iconKey']) {
  switch (iconKey) {
    case 'linkedin':
      return <Linkedin size={18} />;
    case 'instagram':
      return <Instagram size={18} />;
    case 'github':
      return <Github size={18} />;
    case 'artstation':
      return <Layers size={18} />;
    case 'mail':
      return <Mail size={18} />;
    case 'phone':
      return <Phone size={18} />;
  }
}

function SocialCard({ social, alignRight = false }: { social: SocialLink; alignRight?: boolean }) {
  const isExternal = social.url.startsWith('http');
  return (
    <a
      href={social.url}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={alignRight ? 'dp-card dp-card-right' : 'dp-card'}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            display: 'grid',
            placeItems: 'center',
            background: 'rgba(220, 38, 38, 0.18)',
            color: '#f87171',
            flexShrink: 0,
          }}
        >
          {renderSocialIcon(social.iconKey)}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{social.label}</div>
          <div
            className="font-mono-tech"
            style={{
              fontSize: '0.75rem',
              color: '#94a3b8',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {social.handle}
          </div>
        </div>
      </div>
      {social.isPlaceholder && <span className="dp-pill dp-pill-placeholder">PLACEHOLDER</span>}
    </a>
  );
}

export default function App() {
  const [stageIndex, setStageIndex] = useState(0);

  return (
    <div>
      {/* Subtle Crimson Radial Backlight Behind Centered Model */}
      <div className="dp-center-glow" aria-hidden="true" />

      {/* Single Persistent Centered 3D Stage (Scroll-Choreographed) */}
      <DeadpoolScene onScrollStageChange={setStageIndex} />

      {/* Top Tactical Navbar */}
      <nav className="dp-nav">
        <div className="dp-nav-inner">
          <a href="#hero" className="dp-brand">
            <span className="dp-emblem" aria-hidden="true">
              <span className="dp-emblem-eyes">
                <span />
                <span />
              </span>
            </span>
            <div>
              <div className="font-display" style={{ fontSize: '1.08rem', lineHeight: 1 }}>
                {PORTFOLIO_DATA.name}
              </div>
            </div>
          </a>

          <div className="dp-nav-links">
            <a href="#about" style={{ color: stageIndex === 1 ? '#ef4444' : undefined }}>
              01. Dossier
            </a>
            <a href="#skills" style={{ color: stageIndex === 2 ? '#ef4444' : undefined }}>
              02. Arsenal
            </a>
            <a href="#projects" style={{ color: stageIndex === 3 ? '#ef4444' : undefined }}>
              03. Missions
            </a>
            <a href="#contact" style={{ color: stageIndex === 4 ? '#ef4444' : undefined }}>
              04. Comms
            </a>
          </div>

          <a href="#contact" className="dp-btn dp-btn-primary" style={{ padding: '0.45rem 0.9rem' }}>
            <Mail size={14} />
            <span>Connect</span>
          </a>
        </div>
      </nav>

      {/* Scrollable Content Overlay Surrounding Centered 3D Model */}
      <div className="dp-overlay">
        {/* CHAPTER 0: HERO — Name on Top + 3D Head in Center */}
        <header id="hero" className="dp-hero">
          <div className="dp-hero-header">
            <h1 className="dp-hero-name font-display">
              VASAGIRI <span>ABHINAV</span>
            </h1>
          </div>

          <div className="dp-hero-footer">
            <a href="#about" className="dp-btn dp-btn-primary">
              <span>Enter Dossier</span>
              <ChevronDown size={15} />
            </a>
            <div
              className="font-mono-tech"
              style={{
                fontSize: '0.72rem',
                color: '#94a3b8',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              Scroll to animate 3D rig • Drag center to spin • Click model for quips
            </div>
          </div>
        </header>

        {/* CHAPTERS 1–4: Left & Right Content Around Centered 3D Character */}
        <main className="dp-chapters">
          {/* CHAPTER 1: ORIGIN DOSSIER */}
          <section id="about" className="dp-chapter">
            <div className="dp-wing">
              <div>
                <h2 className="dp-chapter-title font-display">ORIGIN DOSSIER</h2>
              </div>

              <article className="dp-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: '#f87171',
                    marginBottom: '0.65rem',
                  }}
                >
                  <GraduationCap size={20} />
                  <h3 style={{ margin: 0, fontSize: '1.02rem', textTransform: 'uppercase' }}>
                    Engineering Student
                  </h3>
                </div>
                <p style={{ margin: '0 0 0.35rem', fontWeight: 700, fontSize: '1.02rem' }}>
                  {PORTFOLIO_DATA.education.institution}
                </p>
                <p style={{ margin: '0 0 0.7rem', color: '#cbd5e1', fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {PORTFOLIO_DATA.education.degree}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  <span className="dp-pill dp-pill-red font-mono-tech">
                    {PORTFOLIO_DATA.education.duration}
                  </span>
                  <span className="dp-pill">{PORTFOLIO_DATA.education.status}</span>
                </div>
              </article>
            </div>

            <div className="dp-center-spacer" />

            <div className="dp-wing">
              <article className="dp-card dp-card-right">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: '#f87171',
                    marginBottom: '0.65rem',
                  }}
                >
                  <Sparkles size={20} />
                  <h3 style={{ margin: 0, fontSize: '1.02rem', textTransform: 'uppercase' }}>
                    Creative & Gamer Profile
                  </h3>
                </div>
                <p style={{ margin: '0 0 0.8rem', color: '#cbd5e1', fontSize: '0.84rem', lineHeight: 1.55 }}>
                  {PORTFOLIO_DATA.bio}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {PORTFOLIO_DATA.roles.map((role) => (
                    <span key={role} className="dp-pill">
                      {role}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </section>

          {/* CHAPTER 2: WEAPON WHEEL & ARSENAL */}
          <section id="skills" className="dp-chapter">
            <div className="dp-wing">
              <div>
                <h2 className="dp-chapter-title font-display">WEAPON WHEEL</h2>
              </div>

              {PORTFOLIO_DATA.skillGroups.slice(0, 2).map((group, idx) => (
                <article key={group.id} className="dp-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: '#ef4444',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {idx === 0 ? <Code2 size={18} /> : <Layers size={18} />}
                    <h3 style={{ margin: 0, fontSize: '0.96rem', letterSpacing: '0.04em' }}>
                      {group.title}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: '#94a3b8' }}>
                    {group.subtitle}
                  </p>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                    }}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          fontSize: '0.82rem',
                          paddingBottom: '0.35rem',
                          borderBottom: '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        <span>{item.name}</span>
                        <span className="font-mono-tech" style={{ fontSize: '0.7rem', color: '#fca5a5' }}>
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="dp-center-spacer" />

            <div className="dp-wing">
              {PORTFOLIO_DATA.skillGroups.slice(2).map((group) => (
                <article key={group.id} className="dp-card dp-card-right">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: '#ef4444',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Palette size={18} />
                    <h3 style={{ margin: 0, fontSize: '0.96rem', letterSpacing: '0.04em' }}>
                      {group.title}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: '#94a3b8' }}>
                    {group.subtitle}
                  </p>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                    }}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.5rem',
                          fontSize: '0.82rem',
                          paddingBottom: '0.35rem',
                          borderBottom: '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        <span>{item.name}</span>
                        <span className="font-mono-tech" style={{ fontSize: '0.7rem', color: '#fca5a5' }}>
                          {item.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              <article className="dp-card dp-card-right">
                <div className="font-mono-tech" style={{ fontSize: '0.74rem', color: '#fca5a5', marginBottom: '0.4rem' }}>
                  STUDENT ROADMAP // CSIT 2025–2029
                </div>
                <p style={{ margin: 0, fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  Currently sharpening fundamentals in Data Structures, WebGL/Three.js, and 3D character
                  pipelines. Swap any placeholder skill above once we add your exact stack!
                </p>
              </article>
            </div>
          </section>

          {/* CHAPTER 3: MISSIONS & CREATIONS */}
          <section id="projects" className="dp-chapter">
            <div className="dp-wing">
              <div>
                <h2 className="dp-chapter-title font-display">MISSIONS & ART</h2>
              </div>

              {PORTFOLIO_DATA.projects.slice(0, 2).map((proj) => (
                <article key={proj.id} className="dp-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#ef4444', fontWeight: 700 }}>
                      {proj.code} • {proj.category}
                    </span>
                    <span className={proj.isPlaceholder ? 'dp-pill dp-pill-placeholder' : 'dp-pill dp-pill-red font-mono-tech'}>
                      {proj.status}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.04rem' }}>{proj.title}</h3>
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                    {proj.summary}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {proj.tags.map((tag) => (
                      <span key={tag} className="dp-pill" style={{ fontSize: '0.7rem' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="dp-center-spacer" />

            <div className="dp-wing">
              {PORTFOLIO_DATA.projects.slice(2, 4).map((proj) => (
                <article key={proj.id} className="dp-card dp-card-right">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#ef4444', fontWeight: 700 }}>
                      {proj.code} • {proj.category}
                    </span>
                    <span className={proj.isPlaceholder ? 'dp-pill dp-pill-placeholder' : 'dp-pill dp-pill-red font-mono-tech'}>
                      {proj.status}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 0.45rem', fontSize: '1.04rem' }}>{proj.title}</h3>
                  <p style={{ margin: '0 0 0.75rem', fontSize: '0.84rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                    {proj.summary}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {proj.tags.map((tag) => (
                      <span key={tag} className="dp-pill" style={{ fontSize: '0.7rem' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* CHAPTER 4: COMMS & SOCIAL PLACEHOLDERS */}
          <section id="contact" className="dp-chapter">
            <div className="dp-wing">
              <div>
                <h2 className="dp-chapter-title font-display">COMMS & LINKS</h2>
              </div>

              {PORTFOLIO_DATA.socials.slice(0, 3).map((social) => (
                <SocialCard key={social.id} social={social} />
              ))}
            </div>

            <div className="dp-center-spacer" />

            <div className="dp-wing">
              {PORTFOLIO_DATA.socials.slice(3).map((social) => (
                <SocialCard key={social.id} social={social} alignRight />
              ))}
              <div
                className="dp-card dp-card-right"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    display: 'grid',
                    placeItems: 'center',
                    background: 'rgba(220, 38, 38, 0.18)',
                    color: '#f87171',
                    flexShrink: 0,
                  }}
                >
                  <Calendar size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Date of Birth</div>
                  <div className="font-mono-tech" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    {PORTFOLIO_DATA.dateOfBirth}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
