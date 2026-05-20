import './App.css';
import { useEffect, useState } from 'react';
import profilePhoto from './image/mypic.png';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { PROJECTS } from './projectsData';
import { EDUCATION, CERTIFICATES } from './certificatesData';
import { EXPERIENCE_INTRO, EXPERIENCE_SECTIONS } from './experienceData';
import {
  PROFILE,
  EXPERTISE,
  AWARDS,
  EXTRACURRICULAR,
  SOCIAL_WORK,
} from './profileData';

const PROJECT_STATS = [
  { id: 'python', count: 2, label: 'AI & ML project', color: '#FFD43B' },
  { id: 'ai', count: 1, label: 'AI Automation project', color: '#25d366' },
  { id: 'react', count: 1, label: 'React project', color: '#61DAFB' },
  { id: 'excel', count: 1, label: 'Professional certificate', color: '#f5c518' },
];

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M6.5 4h3l1.5 4-2 1.2a11 11 0 005.3 5.3L16.5 13l4 1.5v3a2 2 0 01-2 2A14 14 0 014 6.5a2 2 0 012-2.5z" />
    </svg>
  );
}

function IconDownload() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 4v10m0 0l4-4m-4 4l-4-4M5 18h14" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.5 8.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM4.5 10h4v10h-4V10zm6 0h3.8v1.4h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6v4.5h-4.2v-4c0-1 0-2.3-1.4-2.3-1.4 0-1.7 1.1-1.7 2.2V20H10.5V10z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.12-1.46-1.12-1.46-.92-.63.07-.62.07-.62 1.02.07 1.55 1.04 1.55 1.04.9 1.55 2.37 1.1 2.95.84.09-.66.35-1.1.64-1.35-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0112 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0012 2z" />
    </svg>
  );
}

function TechIcon({ id, color }) {
  if (id === 'flutter') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill={color} d="M14 4H4v7.5l5.5 5.5L14 12V4z" />
        <path fill={color} opacity="0.75" d="M4 20l7.5-7.5L17 20H4z" />
      </svg>
    );
  }
  if (id === 'python') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill={color} d="M12 3c-3 0-3 1.5-3 2.2V8h6V6.5H9.8c.2-.5.8-.8 2.2-.8 1.8 0 2.5.5 2.5 1.5v1.2h-3.5C8.5 8.4 7 9.5 7 12.2c0 2.4 1.2 3.5 3.8 3.5h2.2v-2.2c0-1.5.8-2.3 2.5-2.3 1.5 0 2.5.6 2.5 2v4.3c0 2.2-1.5 3.5-4.5 3.5-3.2 0-5-1.2-5-3.8V15h6v1.5c-.2.6-.9 1-2.2 1-1.6 0-2.3-.6-2.3-1.5 0-1 .7-1.5 2.3-1.5h3.5c2.8 0 4.2-1.4 4.2-3.8C19 9.3 17.2 8 14.5 8H12V6.5c0-1.8-1-2.5-3-2.5z" />
        <circle cx="9.5" cy="5.5" r="1" fill="#306998" />
        <circle cx="15" cy="17.5" r="1" fill="#FFD43B" />
      </svg>
    );
  }
  if (id === 'react') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill={color} />
        <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke={color} strokeWidth="1.2" />
        <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke={color} strokeWidth="1.2" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke={color} strokeWidth="1.2" transform="rotate(-60 12 12)" />
      </svg>
    );
  }
  if (id === 'ai') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill={color}
          d="M12 2l1.8 5.5h5.8l-4.7 3.4 1.8 5.5L12 13l-4.7 3.4 1.8-5.5L4.4 7.5h5.8L12 2z"
        />
        <circle cx="12" cy="17.5" r="2.5" fill={color} opacity="0.85" />
        <path
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          d="M12 15v-1M8 19h8"
          opacity="0.7"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" fill={color} />
      <path fill="#fff" d="M8 16V8h2.2c1.8 0 2.8 1 2.8 2.4 0 1.6-1.1 2.4-2.9 2.4H10v3H8zm2-5h.4c.9 0 1.4-.4 1.4-1.1s-.5-1.1-1.4-1.1H10v2.2z" />
    </svg>
  );
}

function SectionTitle({ children }) {
  return (
    <h1 className="section-title">
      {children}
      <span className="section-title-line" />
    </h1>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="profile">
          <img src={profilePhoto} alt={PROFILE.name} className="profile-img" />
          <h2>{PROFILE.name}</h2>
          <span className="role-badge">{PROFILE.role}</span>
        </div>

        <hr className="sidebar-divider" />

        <div className="contact-list">
          <div className="contact-item">
            <span className="contact-icon contact-icon--accent"><IconMail /></span>
            <div>
              <span className="contact-label">EMAIL</span>
              <a href={`mailto:${PROFILE.email}`} className="contact-value">
                {PROFILE.email}
              </a>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon contact-icon--accent"><IconPhone /></span>
            <div>
              <span className="contact-label">PHONE</span>
              <a href={`tel:${PROFILE.phone}`} className="contact-value">{PROFILE.phone}</a>
            </div>
          </div>
        </div>

        <div className="socials">
          {PROFILE.socials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              title={social.display}
            >
              {social.id === 'linkedin' ? <IconLinkedIn /> : <IconGitHub />}
            </a>
          ))}
        </div>
        <a
          href={PROFILE.cvDownloadUrl}
          className="cv-btn"
          target="_blank"
          rel="noreferrer"
          download="Saju_Sarker_CV.pdf"
          title="Download CV"
        >
          <span>Download CV</span>
          <IconDownload />
        </a>
      </div>
    </aside>
  );
}

function Navbar() {
  const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <nav className="navbar">
      <NavLink to="/" end className={linkClass}>About</NavLink>
      <NavLink to="/projects" className={linkClass}>Projects</NavLink>
      <NavLink to="/experience" className={linkClass}>Experience</NavLink>
      <NavLink to="/education" className={linkClass}>Education</NavLink>
      <NavLink to="/activities" className={linkClass}>Activities</NavLink>
      <NavLink to="/contact" className={linkClass}>Contact</NavLink>
    </nav>
  );
}

function About() {
  return (
    <section className="page">
      <SectionTitle>About Me</SectionTitle>

      <div className="about-text">
        <p>
          I am Saju Sarker, a Computer Science student at United International University. 
          I build practical software that combines artificial intelligence, clean web
          interfaces, and real-world problem solving.
        </p>
        <p>
          My project work spans AI automation, machine learning, and deep learning. I focus on leverage 
          these advanced fields to solve practical problems, optimize workflows, and deliver impactful 
          software solutions that bridge the gap between complex data and user-friendly design.
        </p>
        <p>
          I also focus on user experience and modern web development. I believe a great product must be easy 
          to use. That’s why I apply UX insights to build clean, responsive, and highly efficient web applications.
        </p>
        <p>
          I am motivated to keep learning, take on challenging technical problems, and create
          intelligent digital products that are efficient, reliable, and easy for people to use.
        </p>
      </div>

      <div className="stats-grid">
        {PROJECT_STATS.map((stat) => (
          <article key={stat.id} className="stat-card">
            <span className="stat-icon">
              <TechIcon id={stat.id} color={stat.color} />
            </span>
            <span className="stat-count">{stat.count}</span>
            <span className="stat-label">{stat.label}</span>
          </article>
        ))}
      </div>

      <h2 className="subsection-title">Expertise</h2>
      <div className="expertise-block">
        <h3 className="expertise-label">Domains</h3>
        <div className="skills">
          {EXPERTISE.domains.map((item) => (
            <span key={item} className="skill-tag">{item}</span>
          ))}
        </div>
      </div>
      <div className="expertise-block">
        <h3 className="expertise-label">Primary Tech Stack</h3>
        <div className="skills">
          {EXPERTISE.techStack.map((item) => (
            <span key={item} className="skill-tag skill-tag--tech">{item}</span>
          ))}
        </div>
      </div>
      <div className="expertise-block">
        <h3 className="expertise-label">Tools</h3>
        <div className="skills">
          {EXPERTISE.tools.map((item) => (
            <span key={item} className="skill-tag skill-tag--tool">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Tech icons shown at bottom-right of each project card
// -----------------------------------------------------------------------------
function ProjectTechIcon({ tech }) {
  if (tech === 'powerbi') {
    return (
      <svg className="project-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="14" width="4" height="7" fill="#f2c811" />
        <rect x="10" y="10" width="4" height="11" fill="#f2c811" />
        <rect x="17" y="5" width="4" height="16" fill="#f2c811" />
      </svg>
    );
  }
  if (tech === 'python') {
    return (
      <svg className="project-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#3776ab" d="M12 2c-2.8 0-4.5 1.2-4.5 2.5V7h7.5V6H10c.2-.6.9-1 2-1 1.6 0 2.2.5 2.2 1.4v1.1H8.5C6 8.5 5 9.8 5 12c0 2.2 1.2 3.4 3.6 3.4h2V14c0-1.4.7-2.1 2.2-2.1 1.3 0 2 .5 2 1.8v3.5c0 2-1.3 3.2-4 3.2-2.8 0-4.3-1-4.3-3.5V15h6v1.4c-.2.7-.9 1.1-2.1 1.1-1.4 0-2-.5-2-1.4 0-.9.6-1.4 2-1.4h3.2c2.4 0 3.6-1.2 3.6-3.5C19.5 9.2 18 8 15 8h-3V6.5C12 5 11 4 9 4z" />
        <path fill="#ffd43b" d="M12 22c2.8 0 4.5-1.2 4.5-2.5V17h-7.5v1H14c-.2.6-.9 1-2 1-1.6 0-2.2-.5-2.2-1.4v-1.1h5.2c2.5 0 3.5-1.3 3.5-3.4 0-2.2-1.2-3.4-3.6-3.4h-2v1.4c0 1.4-.7 2.1-2.2 2.1-1.3 0-2-.5-2-1.8v-3.5c0-2 1.3-3.2 4-3.2 2.8 0 4.3 1 4.3 3.5V9h-6V7.6c.2-.7.9-1.1 2.1-1.1 1.4 0 2 .5 2 1.4 0 .9-.6 1.4-2 1.4H9.8C7.4 9.3 6.2 10.5 6.2 12.8 6.2 15 7.7 16 10.5 16H12v1.5c0 1.5 1 2.5 3 2.5z" />
      </svg>
    );
  }
  if (tech === 'sql') {
    return (
      <svg className="project-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="8" ry="3" fill="#0078d4" />
        <path fill="#0078d4" d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6c0 1.7-3.6 3-8 3S4 7.7 4 6z" />
        <ellipse cx="12" cy="12" rx="8" ry="3" fill="#50a0e8" opacity="0.6" />
      </svg>
    );
  }
  return (
    <svg className="project-tech-icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" fill="#217346" />
      <path fill="#fff" d="M8 16V8h2c1.6 0 2.6.9 2.6 2.3 0 1.4-.9 2.2-2.4 2.2H10v3.5H8zm2-5.2h.3c.8 0 1.2-.3 1.2-1s-.4-1-1.2-1H10v2z" />
    </svg>
  );
}

function MediaViewerModal({ mediaUrl, title, mediaType, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const isPdf = mediaType === 'pdf';

  return (
    <div
      className="media-modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className={`media-modal${isPdf ? '' : ' media-modal--image'}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="media-modal-title"
      >
        <div className="media-modal-header">
          <h3 id="media-modal-title">{title}</h3>
          <button
            type="button"
            className="media-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="media-modal-body">
          {isPdf ? (
            <iframe src={mediaUrl} title={title} className="media-modal-pdf" />
          ) : (
            <img src={mediaUrl} alt={title} className="media-modal-image" />
          )}
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Reusable project card — reads data from projectsData.js
// "See My Work" opens workFile (image/PDF popup) or driveLink (external)
// -----------------------------------------------------------------------------
function ProjectCard({
  headerBg,
  headerImage,
  headerTitle,
  badgeText,
  badgeBg,
  badgeColor,
  title,
  description,
  domain,
  tools,
  tech,
  workFile,
  workType,
  driveLink,
  showMap,
}) {
  const [showWork, setShowWork] = useState(false);
  const hasWorkFile = Boolean(workFile);
  const hasDriveLink =
    driveLink &&
    !driveLink.includes('PASTE_GOOGLE_DRIVE_LINK_HERE');
  const canView = hasWorkFile || hasDriveLink;
  const hasHeaderImage = Boolean(headerImage);

  return (
    <article className="project-card">
      <div
        className={`project-card-header${showMap && !hasHeaderImage ? ' project-card-header--map' : ''}${hasHeaderImage ? ' project-card-header--image' : ''}`}
        style={{ background: headerBg }}
      >
        {hasHeaderImage && (
          <img src={headerImage} alt="" className="project-header-img" />
        )}
        {!hasHeaderImage && (
          <div className="project-header-icons" aria-hidden="true">
            <span /><span /><span />
          </div>
        )}
        <p className="project-header-title">{headerTitle}</p>
        <span
          className="project-badge"
          style={{ background: badgeBg, color: badgeColor }}
        >
          {badgeText}
        </span>
      </div>

      <div className="project-card-body">
        <h3 className="project-card-title">{title}</h3>
        {description && <p className="project-card-desc">{description}</p>}
        <p className="project-card-domain">Domain: {domain}</p>
        {tools && tools.length > 0 && (
          <div className="project-tools-wrap">
            <span className="project-tools-label">Tools used</span>
            <div className="project-tools">
              {tools.map((tool) => (
                <span key={tool} className="tag-pill">{tool}</span>
              ))}
            </div>
          </div>
        )}

        <div className="project-card-footer">
          <button
            type="button"
            className={`project-see-work${canView ? '' : ' project-see-work--disabled'}`}
            disabled={!canView}
            onClick={() => {
              if (hasWorkFile) setShowWork(true);
              else if (hasDriveLink) window.open(driveLink, '_blank', 'noreferrer');
            }}
            title={
              canView
                ? 'View project work'
                : 'Add workFile or driveLink in projectsData.js'
            }
          >
            See My Work
          </button>
          <ProjectTechIcon tech={tech} />
        </div>
      </div>

      {showWork && hasWorkFile && (
        <MediaViewerModal
          mediaUrl={workFile}
          title={title}
          mediaType={workType}
          onClose={() => setShowWork(false)}
        />
      )}
    </article>
  );
}

function Projects() {
  return (
    <section className="page projects-page">
      <SectionTitle>Projects</SectionTitle>

      {/* Grid of project cards — add/edit projects in src/projectsData.js */}
      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

function ExperienceItem({ title, role, period, organization, description, tags }) {
  return (
    <article className="experience-item">
      <div className="experience-marker" aria-hidden="true" />
      <div className="experience-content">
        <div className="experience-head">
          <h3 className="experience-title">{title}</h3>
          <span className="experience-period">{period}</span>
        </div>
        <p className="experience-role">
          {role}
          {organization ? ` · ${organization}` : ''}
        </p>
        <p className="experience-description">{description}</p>
        {tags && tags.length > 0 && (
          <div className="experience-tags">
            {tags.map((tag) => (
              <span key={tag} className="tag-pill">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function Experience() {
  return (
    <section className="page experience-page">
      <SectionTitle>Experience</SectionTitle>

      <p className="experience-intro">{EXPERIENCE_INTRO}</p>

      {EXPERIENCE_SECTIONS.map((section) => (
        <div key={section.id} className="experience-section">
          <h2 className="subsection-title">{section.title}</h2>
          {section.subtitle && (
            <p className="experience-section-subtitle">{section.subtitle}</p>
          )}
          <div className="experience-list">
            {section.items.map((item) => (
              <ExperienceItem key={item.id} {...item} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

// -----------------------------------------------------------------------------
// Education row — data from certificatesData.js → EDUCATION
// -----------------------------------------------------------------------------
function EducationItem({ level, year, institution }) {
  return (
    <article className="education-item">
      <div className="education-marker" aria-hidden="true" />
      <div className="education-content">
        <h3 className="education-level">
          {level} <span className="education-year">({year})</span>
        </h3>
        <p className="education-institution">{institution}</p>
      </div>
    </article>
  );
}

// -----------------------------------------------------------------------------
// Certificate card — data from certificatesData.js → CERTIFICATES
// pdfFile → popup viewer; credentialLink → opens external URL
// -----------------------------------------------------------------------------
function CertificateCard({ title, issuer, year, credentialLink, pdfFile }) {
  const [showPdf, setShowPdf] = useState(false);
  const hasPdf = Boolean(pdfFile);
  const hasExternalLink =
    credentialLink &&
    !credentialLink.includes('PASTE_CREDENTIAL_LINK_HERE');
  const canView = hasPdf || hasExternalLink;

  const viewButton = (
    <button
      type="button"
      className={`certificate-link${canView ? '' : ' certificate-link--disabled'}`}
      disabled={!canView}
      onClick={() => {
        if (hasPdf) setShowPdf(true);
        else if (hasExternalLink) window.open(credentialLink, '_blank', 'noreferrer');
      }}
      title={
        canView
          ? 'View certificate'
          : 'Add pdfFile or credentialLink in certificatesData.js'
      }
    >
      View Certificate
    </button>
  );

  return (
    <article className="certificate-card">
      <div className="certificate-card-main">
        <h3 className="certificate-title">{title}</h3>
        <p className="certificate-meta">
          {issuer} · {year}
        </p>
      </div>
      {viewButton}
      {showPdf && hasPdf && (
        <MediaViewerModal
          mediaUrl={pdfFile}
          title={title}
          mediaType="pdf"
          onClose={() => setShowPdf(false)}
        />
      )}
    </article>
  );
}

function ActivityCard({ title, subtitle, period, description }) {
  return (
    <article className="activity-card">
      <div className="activity-card-head">
        <h3 className="activity-card-title">{title}</h3>
        {period && <span className="activity-card-period">{period}</span>}
      </div>
      {subtitle && <p className="activity-card-subtitle">{subtitle}</p>}
      <p className="activity-card-desc">{description}</p>
    </article>
  );
}

function Activities() {
  return (
    <section className="page activities-page">
      <SectionTitle>Awards &amp; Activities</SectionTitle>

      <h2 className="subsection-title">Awards &amp; Special Mentions</h2>
      <div className="activity-list">
        {AWARDS.map((item) => (
          <ActivityCard
            key={item.id}
            title={item.title}
            subtitle={`${item.issuer} · ${item.year}`}
            description={item.description}
          />
        ))}
      </div>

      <h2 className="subsection-title activities-subtitle">Extracurricular Activities</h2>
      <div className="activity-list">
        {EXTRACURRICULAR.map((item) => (
          <ActivityCard
            key={item.id}
            title={item.club}
            subtitle={item.position}
            period={item.period}
            description={item.description}
          />
        ))}
      </div>

      <h2 className="subsection-title activities-subtitle">Social Work</h2>
      <div className="activity-list">
        {SOCIAL_WORK.map((item) => (
          <ActivityCard
            key={item.id}
            title={item.title}
            subtitle={item.organization}
            period={item.period}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="page certificates-page">
      <SectionTitle>Educational Qualifications</SectionTitle>
      <div className="education-list">
        {EDUCATION.map((item) => (
          <EducationItem key={item.id} {...item} />
        ))}
      </div>

      {/* ---------- Certificates ---------- */}
      <h2 className="subsection-title certificates-subtitle">Certificates</h2>
      <div className="certificates-list">
        {CERTIFICATES.map((cert) => (
          <CertificateCard key={cert.id} {...cert} />
        ))}
      </div>
    </section>
  );
}

const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: 'mail',
  },
  {
    id: 'phone',
    label: 'Call Me',
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone}`,
    icon: 'phone',
  },
  ...PROFILE.socials.map((social) => ({
    id: social.id,
    label: social.label,
    value: social.display,
    href: social.url,
    icon: social.id,
  })),
];

function ContactCardIcon({ type }) {
  const accent = 'var(--accent)';

  if (type === 'mail') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  }
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.8" aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M10 18h4" />
      </svg>
    );
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill={accent} aria-hidden="true">
        <path d="M6.5 8.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM4.5 10h4v10h-4V10zm6 0h3.8v1.4h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6v4.5h-4.2v-4c0-1 0-2.3-1.4-2.3-1.4 0-1.7 1.1-1.7 2.2V20H10.5V10z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill={accent} aria-hidden="true">
      <path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.12-1.46-1.12-1.46-.92-.63.07-.62.07-.62 1.02.07 1.55 1.04 1.55 1.04.9 1.55 2.37 1.1 2.95.84.09-.66.35-1.1.64-1.35-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0112 6.8c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0012 2z" />
    </svg>
  );
}

function Contact() {
  return (
    <section className="page contact-page">
      <SectionTitle>Let&apos;s Work Together!</SectionTitle>

      <p className="contact-intro">
        Feel free to get in touch. I am open to discussing new projects, collaborations,
        internships, and opportunities. Connect via email, phone, or social media below.
      </p>
      <p className="contact-location">{PROFILE.location}</p>

      <div className="contact-grid">
        {CONTACT_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="contact-card"
            target={item.id === 'email' || item.id === 'phone' ? undefined : '_blank'}
            rel={item.id === 'email' || item.id === 'phone' ? undefined : 'noreferrer'}
          >
            <span className="contact-card-icon">
              <ContactCardIcon type={item.icon} />
            </span>
            <div className="contact-card-body">
              <span className="contact-card-label">{item.label}</span>
              <span className="contact-card-value">{item.value}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-shell">
        <Sidebar />
        <main className="main-panel">
          <Navbar />
          <div className="content">
            <Routes>
              <Route path="/" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/education" element={<Education />} />
              <Route path="/certificates" element={<Education />} />
              <Route path="/activities" element={<Activities />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}
