import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Gamepad2,
  Github,
  GraduationCap,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquareQuote,
  Palette,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_DATA,
  PORTFOLIO_STAGES,
  type ProjectItem,
  type SkillGroup,
  type SocialLink,
} from './data/portfolioData';

const DeadpoolScene = lazy(() => import('./components/DeadpoolScene'));

function renderSocialIcon(iconKey: SocialLink['iconKey']) {
  switch (iconKey) {
    case 'linkedin':
      return <Linkedin size={18} aria-hidden="true" />;
    case 'instagram':
      return <Instagram size={18} aria-hidden="true" />;
    case 'github':
      return <Github size={18} aria-hidden="true" />;
    case 'artstation':
      return <Layers size={18} aria-hidden="true" />;
    case 'mail':
      return <Mail size={18} aria-hidden="true" />;
    case 'phone':
      return <Phone size={18} aria-hidden="true" />;
  }
}

function SocialCard({
  social,
  alignRight = false,
  allowCopy = false,
}: {
  social: SocialLink;
  alignRight?: boolean;
  allowCopy?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const isExternal = social.url.startsWith('http');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(social.handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently.
    }
  };

  if (allowCopy) {
    return (
      <div className={alignRight ? 'dp-card dp-card-right dp-social-card-row' : 'dp-card dp-social-card-row'}>
        <a href={social.url} className="dp-social-main">
          <div className="dp-social-icon">{renderSocialIcon(social.iconKey)}</div>
          <div style={{ minWidth: 0 }}>
            <div className="dp-social-label">{social.label}</div>
            <div className="font-mono-tech dp-social-handle">{social.handle}</div>
          </div>
        </a>
        <button
          type="button"
          className="dp-copy-btn"
          data-copied={copied}
          onClick={handleCopy}
          aria-label={`Copy ${social.label}`}
        >
          {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
          <span>{copied ? 'COPIED' : 'COPY'}</span>
        </button>
      </div>
    );
  }

  return (
    <a
      href={social.url}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={alignRight ? 'dp-card dp-card-right dp-social-card' : 'dp-card dp-social-card'}
    >
      <div className="dp-social-main">
        <div className="dp-social-icon">{renderSocialIcon(social.iconKey)}</div>
        <div style={{ minWidth: 0 }}>
          <div className="dp-social-label">{social.label}</div>
          <div className="font-mono-tech dp-social-handle">{social.handle}</div>
        </div>
      </div>
      {social.isPlaceholder ? (
        <span className="dp-pill dp-pill-placeholder">PLACEHOLDER</span>
      ) : (
        <ArrowUpRight size={16} className="dp-social-arrow" aria-hidden="true" />
      )}
    </a>
  );
}

function SkillCard({
  group,
  icon,
  alignRight = false,
}: {
  group: SkillGroup;
  icon: React.ReactNode;
  alignRight?: boolean;
}) {
  return (
    <article className={alignRight ? 'dp-card dp-card-right' : 'dp-card'}>
      <div className="dp-card-header">
        {icon}
        <h3 className="dp-card-heading">{group.title}</h3>
      </div>
      <p className="dp-card-subtitle">{group.subtitle}</p>
      <ul className="dp-skill-list">
        {group.items.map((item) => (
          <li key={item.name} className="dp-skill-row">
            <span>{item.name}</span>
            <span className="font-mono-tech dp-skill-level">{item.level}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function ProjectCard({ proj, alignRight = false }: { proj: ProjectItem; alignRight?: boolean }) {
  return (
    <article className={alignRight ? 'dp-card dp-card-right' : 'dp-card'}>
      <div className="dp-project-meta">
        <span className="font-mono-tech dp-project-code">
          {proj.code} • {proj.category}
        </span>
        <span className={proj.isPlaceholder ? 'dp-pill dp-pill-placeholder' : 'dp-pill dp-pill-red font-mono-tech'}>
          {proj.status}
        </span>
      </div>
      <h3 className="dp-project-title">{proj.title}</h3>
      <p className="dp-card-body">{proj.summary}</p>
      <div className="dp-pill-row">
        {proj.tags.map((tag) => (
          <span key={tag} className="dp-pill">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function App() {
  const [stageIndex, setStageIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quipIndex, setQuipIndex] = useState<number | null>(null);
  const [pulseTrigger, setPulseTrigger] = useState(0);

  const triggerQuip = useCallback((withPulse = false) => {
    setQuipIndex((prev) => (prev === null ? 0 : (prev + 1) % PORTFOLIO_DATA.quips.length));
    if (withPulse) {
      setPulseTrigger((c) => c + 1);
    }
  }, []);

  useEffect(() => {
    if (quipIndex === null) return;
    const timer = window.setTimeout(() => {
      setQuipIndex(null);
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [quipIndex]);

  const currentStage = PORTFOLIO_STAGES[stageIndex] ?? PORTFOLIO_STAGES[0];
  const featuredProject = PORTFOLIO_DATA.projects[0];

  return (
    <div>
      <a href="#about" className="dp-skip-link">
        Skip to portfolio content
      </a>

      {/* Subtle Crimson Radial Backlight Behind Centered Model */}
      <div className="dp-center-glow" aria-hidden="true" />

      {/* Single Persistent Centered 3D Stage (Lazy-Loaded & Scroll-Choreographed) */}
      <Suspense
        fallback={
          <div className="dp-fixed-canvas" aria-hidden="true">
            <div className="dp-loader">
              <span className="dp-loader-dot" />
              <span>LOADING 3D STAGE...</span>
            </div>
          </div>
        }
      >
        <DeadpoolScene
          onScrollStageChange={setStageIndex}
          onScrollProgress={setScrollProgress}
          onModelClick={() => triggerQuip(false)}
          pulseTrigger={pulseTrigger}
        />
      </Suspense>

      {/* Top Tactical Navbar */}
      <nav className="dp-nav" aria-label="Primary Navigation">
        <div className="dp-nav-inner">
          <a href="#hero" className="dp-brand" onClick={() => setMobileMenuOpen(false)}>
            <span className="dp-emblem" aria-hidden="true">
              <span className="dp-emblem-eyes">
                <span />
                <span />
              </span>
            </span>
            <span className="font-display dp-brand-title">{PORTFOLIO_DATA.name}</span>
          </a>

          <div className="dp-nav-links">
            {PORTFOLIO_STAGES.slice(1).map((stage) => (
              <a
                key={stage.id}
                href={`#${stage.id}`}
                className="dp-nav-link"
                aria-current={stageIndex === stage.index ? 'true' : undefined}
              >
                {stage.navLabel}
              </a>
            ))}
          </div>

          <div className="dp-nav-actions">
            <a href="#contact" className="dp-btn dp-btn-primary dp-nav-cta">
              <Mail size={14} aria-hidden="true" />
              <span>Connect</span>
            </a>

            <button
              type="button"
              className="dp-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="dp-mobile-drawer">
            {PORTFOLIO_STAGES.slice(1).map((stage) => (
              <a
                key={stage.id}
                href={`#${stage.id}`}
                aria-current={stageIndex === stage.index ? 'true' : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{stage.navLabel}</span>
                <span className="font-mono-tech" style={{ fontSize: '0.72rem', color: '#f87171' }}>
                  {stage.code}
                </span>
              </a>
            ))}
          </div>
        )}

        <div className="dp-progress-track" aria-hidden="true">
          <div
            className="dp-progress-bar"
            style={{ transform: `scaleX(${Math.max(0.02, scrollProgress)})` }}
          />
        </div>
      </nav>

      {/* Bottom-Left Stage HUD (Desktop) */}
      <div className="dp-stage-hud" aria-label="Scroll stage indicator">
        <span className="font-mono-tech">{currentStage.label}</span>
        <button
          type="button"
          className="dp-stage-quip-btn"
          onClick={() => triggerQuip(true)}
          aria-label="Trigger Deadpool quip"
        >
          <MessageSquareQuote size={12} aria-hidden="true" />
          <span>QUIP</span>
        </button>
      </div>

      {/* Comic Quip Bubble (Triggered on Model Click or HUD Quip Button) */}
      {quipIndex !== null && (
        <aside className="dp-quip-floating" role="status" aria-live="polite">
          <span>{PORTFOLIO_DATA.quips[quipIndex]}</span>
          <button
            type="button"
            className="dp-quip-close"
            onClick={() => setQuipIndex(null)}
            aria-label="Dismiss quip"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </aside>
      )}

      {/* Scrollable Content Overlay Surrounding Centered 3D Model */}
      <div className="dp-overlay">
        {/* CHAPTER 0: HERO — Name on Top + 3D Character in Center */}
        <header id="hero" className="dp-hero">
          <div className="dp-hero-header">
            <div className="dp-badge-row font-mono-tech">
              <span>CSIT @ MVSREC</span>
              <span aria-hidden="true">•</span>
              <span>3D &amp; GAME DEV</span>
            </div>
            <h1 className="dp-hero-name font-display">
              VASAGIRI <span>ABHINAV</span>
            </h1>
            <p className="dp-hero-tagline">{PORTFOLIO_DATA.heroSubline}</p>
          </div>

          <div className="dp-hero-footer">
            <div className="dp-hero-actions">
              <a href="#about" className="dp-btn dp-btn-primary">
                <span>Enter Dossier</span>
                <ChevronDown size={15} aria-hidden="true" />
              </a>
              <a href="#projects" className="dp-btn dp-btn-ghost">
                <Gamepad2 size={15} aria-hidden="true" />
                <span>View Mission</span>
              </a>
            </div>
            <div className="font-mono-tech dp-hero-hint">
              Scroll to animate 3D rig • Drag center to spin • Click model for quips
            </div>
          </div>
        </header>

        {/* CHAPTERS 1–4: Left & Right Content Around Centered 3D Character */}
        <main className="dp-chapters">
          {/* CHAPTER 1: ORIGIN DOSSIER */}
          <section id="about" className="dp-chapter" aria-labelledby="heading-about">
            <div className="dp-wing">
              <div className="dp-chapter-header">
                <span className="dp-chapter-tag">CHAPTER 01</span>
                <h2 id="heading-about" className="dp-chapter-title font-display">
                  ORIGIN DOSSIER
                </h2>
              </div>

              <article className="dp-card">
                <div className="dp-card-header">
                  <GraduationCap size={20} aria-hidden="true" />
                  <h3 className="dp-card-heading">Engineering Student</h3>
                </div>
                <p className="dp-card-title-lg">{PORTFOLIO_DATA.education.institution}</p>
                <p className="dp-card-body">{PORTFOLIO_DATA.education.degree}</p>
                <div className="dp-pill-row">
                  <span className="dp-pill dp-pill-red font-mono-tech">
                    {PORTFOLIO_DATA.education.duration}
                  </span>
                  <span className="dp-pill">{PORTFOLIO_DATA.education.status}</span>
                  <span className="dp-pill">
                    <MapPin size={12} aria-hidden="true" />
                    <span>{PORTFOLIO_DATA.education.location}</span>
                  </span>
                </div>
              </article>
            </div>

            <div className="dp-center-spacer" aria-hidden="true" />

            <div className="dp-wing">
              <article className="dp-card dp-card-right">
                <div className="dp-card-header">
                  <Sparkles size={20} aria-hidden="true" />
                  <h3 className="dp-card-heading">Creative &amp; Gamer Profile</h3>
                </div>
                <p className="dp-card-body">{PORTFOLIO_DATA.bio}</p>
                <div className="dp-pill-row">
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
          <section id="skills" className="dp-chapter" aria-labelledby="heading-skills">
            <div className="dp-wing">
              <div className="dp-chapter-header">
                <span className="dp-chapter-tag">CHAPTER 02</span>
                <h2 id="heading-skills" className="dp-chapter-title font-display">
                  WEAPON WHEEL
                </h2>
              </div>

              {PORTFOLIO_DATA.skillGroups[0] && (
                <SkillCard
                  group={PORTFOLIO_DATA.skillGroups[0]}
                  icon={<Code2 size={18} aria-hidden="true" />}
                />
              )}
            </div>

            <div className="dp-center-spacer" aria-hidden="true" />

            <div className="dp-wing">
              {PORTFOLIO_DATA.skillGroups[1] && (
                <SkillCard
                  group={PORTFOLIO_DATA.skillGroups[1]}
                  icon={<Layers size={18} aria-hidden="true" />}
                  alignRight
                />
              )}

              <article className="dp-card dp-card-right">
                <div className="dp-card-header">
                  <Palette size={18} aria-hidden="true" />
                  <h3 className="dp-card-heading">CREATIVE DISCIPLINES</h3>
                </div>
                <p className="dp-card-subtitle">Visual Craft &amp; Hands-On Artistry</p>
                <ul className="dp-skill-list">
                  {PORTFOLIO_DATA.creativeDisciplines.map((item) => (
                    <li key={item.name} className="dp-skill-row">
                      <span>{item.name}</span>
                      <span className="font-mono-tech dp-skill-level">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {/* CHAPTER 3: MISSIONS & CREATIONS */}
          <section id="projects" className="dp-chapter" aria-labelledby="heading-projects">
            <div className="dp-wing">
              <div className="dp-chapter-header">
                <span className="dp-chapter-tag">CHAPTER 03</span>
                <h2 id="heading-projects" className="dp-chapter-title font-display">
                  MISSIONS &amp; ART
                </h2>
              </div>

              {featuredProject && <ProjectCard proj={featuredProject} />}
            </div>

            <div className="dp-center-spacer" aria-hidden="true" />

            <div className="dp-wing">
              {featuredProject?.features && featuredProject.features.length > 0 && (
                <article className="dp-card dp-card-right">
                  <div className="dp-card-header">
                    <Gamepad2 size={18} aria-hidden="true" />
                    <h3 className="dp-card-heading">MISSION BRIEF // KEY FEATURES</h3>
                  </div>
                  <p className="dp-card-subtitle">
                    Blender → Unreal Engine 3D Horror Investigation Pipeline
                  </p>
                  <ul className="dp-feature-list">
                    {featuredProject.features.map((feat) => (
                      <li key={feat} className="dp-feature-item">
                        <CheckCircle2 size={15} className="dp-feature-bullet" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="dp-pill-row">
                    <span className="dp-pill dp-pill-red font-mono-tech">BLENDER ASSETS</span>
                    <span className="dp-pill font-mono-tech">UNREAL ENGINE</span>
                  </div>
                </article>
              )}
            </div>
          </section>

          {/* CHAPTER 4: COMMS & LINKS */}
          <section id="contact" className="dp-chapter" aria-labelledby="heading-contact">
            <div className="dp-wing">
              <div className="dp-chapter-header">
                <span className="dp-chapter-tag">CHAPTER 04</span>
                <h2 id="heading-contact" className="dp-chapter-title font-display">
                  COMMS &amp; LINKS
                </h2>
              </div>

              {PORTFOLIO_DATA.socials.slice(0, 3).map((social) => (
                <SocialCard key={social.id} social={social} />
              ))}
            </div>

            <div className="dp-center-spacer" aria-hidden="true" />

            <div className="dp-wing">
              {PORTFOLIO_DATA.socials.slice(3).map((social) => (
                <SocialCard key={social.id} social={social} alignRight allowCopy />
              ))}

              <div className="dp-card dp-card-right dp-social-card-row">
                <div className="dp-social-main">
                  <div className="dp-social-icon">
                    <Calendar size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="dp-social-label">Date of Birth</div>
                    <div className="font-mono-tech dp-social-handle">
                      {PORTFOLIO_DATA.dateOfBirth}
                    </div>
                  </div>
                </div>
                <span className="dp-pill font-mono-tech">{PORTFOLIO_DATA.contact.location}</span>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="dp-footer">
          <div className="dp-footer-inner">
            <span>
              <strong style={{ color: '#f8fafc' }}>{PORTFOLIO_DATA.name}</strong> • MVSREC B.E. CSIT (2025–2029)
            </span>
            <a href="#hero" className="dp-footer-top">
              <span>Back to Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
