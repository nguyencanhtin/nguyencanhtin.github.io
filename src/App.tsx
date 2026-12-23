import { useEffect, useState } from 'react';
import type { Lang, Theme } from './types';
import { uiText } from './data/ui';
import { profile } from './data/profile';
import { articles } from './data/articles';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { ProfileView } from './components/ProfileView';
import { ResearchListView } from './components/ResearchListView';
import { ArticleReaderView } from './components/ArticleReaderView';

function parseHashRoute(hash: string): { path: string; anchor?: string } {
  const clean = hash.replace(/^#/, '') || '/';
  const [rawPath, anchor] = clean.split('#');
  return {
    path: rawPath.startsWith('/') ? rawPath : `/${rawPath}`,
    anchor,
  };
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('profile_lang');
    return saved === 'en' ? 'en' : 'vi';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('profile_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [hash, setHash] = useState<string>(() => window.location.hash || '#/');
  const [paletteOpen, setPaletteOpen] = useState(false);

  const t = uiText[lang];
  const { path, anchor } = parseHashRoute(hash);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('profile_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('profile_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.title = `${profile.name} — ${profile.tagline[lang]}`;
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (anchor) {
      requestAnimationFrame(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path, anchor]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (targetHash: string) => {
    window.location.hash = targetHash;
    setHash(targetHash);
    const next = parseHashRoute(targetHash);
    if (next.anchor) {
      setTimeout(() => {
        document.getElementById(next.anchor!)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  };

  const renderContent = () => {
    if (path === '/research') {
      return <ResearchListView lang={lang} t={t} onNavigate={navigate} />;
    }

    if (path.startsWith('/research/')) {
      const slug = path.replace('/research/', '').replace(/\/$/, '');
      const article = articles.find((a) => a.slug === slug);
      if (article) {
        return (
          <ArticleReaderView
            article={article}
            lang={lang}
            t={t}
            onNavigate={navigate}
          />
        );
      }
      return <ResearchListView lang={lang} t={t} onNavigate={navigate} />;
    }

    return (
      <ProfileView
        lang={lang}
        t={t}
        onNavigate={navigate}
        onOpenPalette={() => setPaletteOpen(true)}
      />
    );
  };

  return (
    <div className="app-shell">
      <Navbar
        lang={lang}
        theme={theme}
        route={path}
        t={t}
        onNavigate={navigate}
        onToggleLang={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="main-content">{renderContent()}</main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {profile.name} ({profile.username}.{profile.hostname})
          </span>
          <span>{t.footer.builtWith}</span>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        lang={lang}
        t={t}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigate}
        onSetLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
    </div>
  );
}
