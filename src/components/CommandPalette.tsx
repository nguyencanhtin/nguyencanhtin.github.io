import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import type { Lang } from '../types';
import { articles } from '../data/articles';
import { profile } from '../data/profile';
import type { UIStrings } from '../data/ui';

interface CommandPaletteProps {
  open: boolean;
  lang: Lang;
  t: UIStrings;
  onClose: () => void;
  onNavigate: (hash: string) => void;
  onSetLang: (lang: Lang) => void;
  onToggleTheme: () => void;
}

interface LogEntry {
  cmd: string;
  output: string;
}

export function CommandPalette({
  open,
  lang,
  t,
  onClose,
  onNavigate,
  onSetLang,
  onToggleTheme,
}: CommandPaletteProps) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let output = '';
    if (cmd === 'help') {
      output = [
        'help              — list available commands',
        'whoami            — jump to profile & bio',
        'ls research       — open research articles index',
        'open <slug>       — read a research article',
        'projects          — jump to featured projects',
        'contact           — jump to contact links',
        'lang vi | en      — switch interface language',
        'theme             — toggle dark / light theme',
        'clear             — clear terminal output',
      ].join('\n');
    } else if (cmd === 'whoami' || cmd === 'about') {
      onNavigate('#/#about');
      onClose();
      return;
    } else if (cmd === 'projects') {
      onNavigate('#/#projects');
      onClose();
      return;
    } else if (cmd === 'contact') {
      onNavigate('#/#contact');
      onClose();
      return;
    } else if (cmd === 'ls' && arg.toLowerCase().startsWith('research')) {
      onNavigate('#/research');
      onClose();
      return;
    } else if (cmd === 'ls') {
      output = articles.map((a) => `research/${a.slug}`).join('\n');
    } else if (cmd === 'open') {
      const target = articles.find(
        (a) => a.slug === arg || a.slug.includes(arg.toLowerCase()),
      );
      if (target) {
        onNavigate(`#/research/${target.slug}`);
        onClose();
        return;
      }
      output = `open: article "${arg}" not found. Try "ls" to view slugs.`;
    } else if (cmd === 'lang') {
      if (arg === 'vi' || arg === 'en') {
        onSetLang(arg);
        output = `Language set to ${arg.toUpperCase()}.`;
      } else {
        output = 'Usage: lang vi | lang en';
      }
    } else if (cmd === 'theme') {
      onToggleTheme();
      output = 'Theme toggled.';
    } else if (cmd === 'home') {
      onNavigate('#/');
      onClose();
      return;
    } else {
      output = `command not found: ${cmd}. Type "help" for available commands.`;
    }

    setHistory((prev) => [...prev, { cmd: trimmed, output }]);
    setInput('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="palette-modal"
        role="dialog"
        aria-modal="true"
        aria-label={t.palette.title}
        onClick={(e) => e.stopPropagation()}
      >
        <form
          className="palette-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
        >
          <Terminal size={16} color="var(--accent)" />
          <span className="mono" style={{ color: 'var(--accent)' }}>
            {profile.username}$
          </span>
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder={t.palette.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </form>

        <div className="palette-output">
          {history.length === 0 ? (
            <div style={{ color: 'var(--text-muted)' }}>
              {t.palette.welcome}
              <div style={{ marginTop: 8 }}>
                {articles.map((a) => (
                  <div key={a.slug}>
                    <button
                      type="button"
                      className="nav-link"
                      style={{ padding: '2px 0' }}
                      onClick={() => {
                        onNavigate(`#/research/${a.slug}`);
                        onClose();
                      }}
                    >
                      → open {a.slug} ({a.title[lang].slice(0, 42)}…)
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            history.map((item, idx) => (
              <div key={idx}>
                <div className="palette-entry-cmd">
                  $ {item.cmd}
                </div>
                <div className="palette-entry-res">{item.output}</div>
              </div>
            ))
          )}
        </div>

        <div className="palette-hint">
          <span>{t.palette.hint}</span>
          <span>{profile.hostname}</span>
        </div>
      </div>
    </div>
  );
}
