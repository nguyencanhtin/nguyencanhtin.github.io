import { useState } from 'react';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import type { Lang, Theme } from '../types';
import { profile } from '../data/profile';
import type { UIStrings } from '../data/ui';

interface NavbarProps {
  lang: Lang;
  theme: Theme;
  route: string;
  t: UIStrings;
  onNavigate: (hash: string) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function Navbar({
  lang,
  theme,
  route,
  t,
  onNavigate,
  onToggleLang,
  onToggleTheme,
  onOpenPalette,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home, target: '#/' },
    { id: 'research', label: t.nav.research, target: '#/research' },
    { id: 'projects', label: t.nav.projects, target: '#/#projects' },
    { id: 'about', label: t.nav.about, target: '#/#about' },
    { id: 'contact', label: t.nav.contact, target: '#/#contact' },
  ];

  const handleLinkClick = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a
          href="#/"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#/');
          }}
        >
          <span className="brand-dots" aria-hidden="true">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </span>
          <span>
            <span className="brand-prompt">{profile.username}</span>
            <span className="brand-host">@{profile.hostname}</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => {
            const isActive =
              (item.id === 'home' && route === '/') ||
              (item.id === 'research' && route.startsWith('/research'));
            return (
              <a
                key={item.id}
                href={item.target}
                className={`nav-link${isActive ? ' active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.target);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label="Open command palette"
          >
            <Terminal size={14} />
            <span className="cmd-label">cmd</span>
            <span className="kbd">Ctrl+K</span>
          </button>

          <button
            type="button"
            className="lang-toggle"
            onClick={onToggleLang}
            aria-label="Switch language"
          >
            {lang === 'vi' ? 'VI' : 'EN'}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.target}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.target);
              }}
            >
              $ {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
