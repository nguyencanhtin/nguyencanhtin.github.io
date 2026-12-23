import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Globe,
  Languages,
  Linkedin,
  Mail,
  Phone,
  Terminal,
} from 'lucide-react';
import type { Lang, SocialLink } from '../types';
import { profile } from '../data/profile';
import { articles } from '../data/articles';
import type { UIStrings } from '../data/ui';

interface ProfileViewProps {
  lang: Lang;
  t: UIStrings;
  onNavigate: (hash: string) => void;
  onOpenPalette: () => void;
}

function renderSocialIcon(icon: SocialLink['icon']) {
  switch (icon) {
    case 'linkedin':
      return <Linkedin size={18} />;
    case 'mail':
      return <Mail size={18} />;
    case 'phone':
      return <Phone size={18} />;
    case 'scholar':
      return <BookOpen size={18} />;
    default:
      return <Globe size={18} />;
  }
}

export function ProfileView({
  lang,
  t,
  onNavigate,
  onOpenPalette,
}: ProfileViewProps) {
  const latestArticles = articles.slice(0, 5);

  return (
    <div className="container">
      {/* Terminal Hero */}
      <section className="terminal-window">
        <div className="terminal-header">
          <span>
            {profile.username}@{profile.hostname}: ~/erp-profile
          </span>
          <span>zsh — UTF-8</span>
        </div>
        <div className="terminal-body">
          <div className="hero-grid">
            <div>
              <div className="cmd-line">
                <span className="prompt-symbol">$</span>
                <span>cat</span>
                <span className="prompt-path">./profile.md</span>
              </div>

              <p className="hero-greeting">
                {t.hero.greeting} {profile.name} ({profile.displayName})
              </p>
              <h1 className="hero-headline">
                {profile.heroHeadline[lang]}
                <span className="cursor-blink" aria-hidden="true" />
              </h1>
              <p className="hero-tagline">{profile.tagline[lang]}</p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate('#/#experience')}
                >
                  <Briefcase size={15} />
                  {t.hero.viewExperience}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onNavigate('#/research')}
                >
                  <BookOpen size={15} />
                  {t.hero.readResearch}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onOpenPalette}
                >
                  <Terminal size={15} />
                  {t.hero.quickCmd}
                </button>
              </div>
            </div>

            <aside className="neofetch-card" aria-label="Profile system summary">
              <pre className="ascii-art">{profile.asciiBadge.join('\n')}</pre>
              <div className="kv-list">
                <div className="kv-row">
                  <span className="kv-key">{t.hero.statusLabel}</span>
                  <span className="kv-val">
                    <span className="status-dot" />
                    {profile.availability[lang]}
                  </span>
                </div>
                <div className="kv-row">
                  <span className="kv-key">{t.hero.locationLabel}</span>
                  <span className="kv-val">{profile.location[lang]}</span>
                </div>
                <div className="kv-row">
                  <span className="kv-key">{t.hero.focusLabel}</span>
                  <span className="kv-val">ERP · MES · Smart HR · Cloud · AI</span>
                </div>
                <div className="kv-row">
                  <span className="kv-key">{t.hero.articlesCount}</span>
                  <span className="kv-val">{articles.length} research notes</span>
                </div>
              </div>
            </aside>
          </div>

          {/* Metrics Strip */}
          <div className="stats-grid">
            {profile.stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <div className="stat-value mono">{stat.value}</div>
                <div className="stat-label">{stat.label[lang]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Certifications */}
      <section id="about" className="section">
        <div className="section-head">
          <h2 className="section-title">
            <span className="hash">#</span>
            {t.sections.about}
          </h2>
          <span className="mono section-cmd">whoami</span>
        </div>

        <div className="about-grid">
          <div className="panel">
            <h3 className="panel-title">$ cat bio.txt</h3>
            {profile.bio.map((p, idx) => (
              <p
                key={idx}
                className="panel-text"
                style={{ marginTop: idx > 0 ? 12 : 0 }}
              >
                {p[lang]}
              </p>
            ))}

            <div className="cert-grid">
              <div className="mini-card">
                <div className="mini-card-head">
                  <Award size={15} color="var(--accent)" />
                  <span>{t.sections.certifications}</span>
                </div>
                <ul className="mini-list">
                  {profile.certifications.map((cert, idx) => (
                    <li key={idx}>{cert[lang]}</li>
                  ))}
                </ul>
              </div>

              <div className="mini-card">
                <div className="mini-card-head">
                  <Languages size={15} color="var(--accent-cyan)" />
                  <span>Languages</span>
                </div>
                <ul className="mini-list">
                  {profile.languages.map((item, idx) => (
                    <li key={idx}>{item[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="panel">
            <h3 className="panel-title">$ ls research-focus/</h3>
            <ul className="interest-list">
              {profile.researchInterests.map((item, idx) => (
                <li key={idx}>
                  <span className="bullet-arrow">→</span>
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Pillar SAP Expertise Grid */}
      <section id="expertise" className="section">
        <div className="section-head">
          <div>
            <h2 className="section-title">
              <span className="hash">#</span>
              {t.sections.expertise}
            </h2>
            <p className="section-subtitle">{t.sections.expertiseSubtitle}</p>
          </div>
          <span className="mono section-cmd">sap --pillars</span>
        </div>

        <div className="three-col">
          {profile.expertise.map((pillar) => (
            <article key={pillar.command} className="panel panel-interactive pillar-card">
              <div className="pillar-index mono">{pillar.index}</div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <ul className="pillar-list">
                {pillar.items.map((item, idx) => (
                  <li key={idx}>
                    <span className="bullet-arrow">→</span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
              <div className="tag-row" style={{ marginTop: 'auto', paddingTop: 14 }}>
                {pillar.modules.map((mod) => (
                  <span key={mod} className="tag">
                    {mod}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Key Engagements / Projects */}
      <section id="projects" className="section">
        <div className="section-head">
          <h2 className="section-title">
            <span className="hash">#</span>
            {t.sections.projects}
          </h2>
          <span className="mono section-cmd">ls -la ~/engagements</span>
        </div>

        <div className="three-col">
          {profile.projects.map((project) => (
            <article key={project.id} className="panel panel-interactive project-card">
              <div className="project-head">
                <span className="project-name">{project.name}</span>
                <span
                  className={`tag ${
                    project.status === 'active'
                      ? 'tag-accent'
                      : project.status === 'research'
                        ? 'tag-cyan'
                        : 'tag-amber'
                  }`}
                >
                  {t.status[project.status]}
                </span>
              </div>
              <div className="project-client mono">
                {project.client} • {project.year}
              </div>
              <p className="panel-text" style={{ marginBottom: 14 }}>
                {project.summary[lang]}
              </p>
              <div className="tag-row" style={{ marginTop: 'auto' }}>
                {project.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Research Notes */}
      <section id="research" className="section">
        <div className="section-head">
          <h2 className="section-title">
            <span className="hash">#</span>
            {t.sections.featuredResearch}
          </h2>
          <a
            href="#/research"
            className="section-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/research');
            }}
          >
            {t.sections.viewAllResearch}
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="article-list">
          {latestArticles.map((article) => (
            <a
              key={article.slug}
              href={`#/research/${article.slug}`}
              className="article-card"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`#/research/${article.slug}`);
              }}
            >
              <div className="article-meta">
                <span>{article.date}</span>
                <span>•</span>
                <span className="tag tag-cyan">{article.category[lang]}</span>
                <span>•</span>
                <span>
                  {article.readTimeMin} {t.research.minRead}
                </span>
                {article.featured && (
                  <span className="tag tag-accent">{t.research.featured}</span>
                )}
              </div>
              <h3 className="article-title">{article.title[lang]}</h3>
              <p className="article-subtitle">{article.subtitle[lang]}</p>
              <div className="article-footer">
                <div className="tag-row">
                  {article.tags.map((tag) => (
                    <span key={tag} className="tag">
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="read-more">
                  {t.research.readMore}
                  <ArrowRight size={14} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Experience Timeline & Education */}
      <section id="experience" className="section">
        <div className="section-head">
          <h2 className="section-title">
            <span className="hash">#</span>
            {t.sections.experience}
          </h2>
          <span className="mono section-cmd">git log --graph</span>
        </div>

        <div className="experience-layout">
          <div className="panel">
            <div className="timeline">
              {profile.experience.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-period">{item.period}</div>
                  <h3 className="timeline-role">{item.role[lang]}</h3>
                  <div className="timeline-org">
                    {item.organization}
                    {item.location ? ` • ${item.location[lang]}` : ''}
                  </div>
                  <p className="timeline-desc">{item.description[lang]}</p>
                  {item.tags && item.tags.length > 0 && (
                    <div className="tag-row" style={{ marginTop: 8 }}>
                      {item.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="panel" style={{ alignSelf: 'start' }}>
            <h3 className="panel-title" style={{ marginBottom: 16 }}>
              $ cat education.txt
            </h3>
            <div className="timeline">
              {profile.education.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-period">{item.period}</div>
                  <h3 className="timeline-role">{item.role[lang]}</h3>
                  <div className="timeline-org">
                    {item.organization}
                    {item.location ? ` • ${item.location[lang]}` : ''}
                  </div>
                  <p className="timeline-desc">{item.description[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Callout */}
      <section id="contact" className="section">
        <div className="contact-banner">
          <div className="cmd-line" style={{ marginBottom: 12 }}>
            <span className="prompt-symbol">$</span>
            <span>ping</span>
            <span className="prompt-path">{profile.username}</span>
          </div>
          <h2 className="contact-headline">{t.sections.contactHeadline}</h2>
          <p className="contact-note">{t.sections.contactNote}</p>

          <div className="social-grid">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target={s.url.startsWith('http') ? '_blank' : undefined}
                rel={s.url.startsWith('http') ? 'noreferrer' : undefined}
                className="social-card"
              >
                <span style={{ color: 'var(--accent-cyan)' }}>
                  {renderSocialIcon(s.icon)}
                </span>
                <div>
                  <div className="social-label">{s.label}</div>
                  <div className="social-handle">{s.handle}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
