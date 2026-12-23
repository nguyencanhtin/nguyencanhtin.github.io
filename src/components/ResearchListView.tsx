import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { Lang } from '../types';
import { articles } from '../data/articles';
import type { UIStrings } from '../data/ui';

interface ResearchListViewProps {
  lang: Lang;
  t: UIStrings;
  onNavigate: (hash: string) => void;
}

export function ResearchListView({ lang, t, onNavigate }: ResearchListViewProps) {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string>('ALL');

  const allTags = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => a.tags.forEach((tag) => set.add(tag)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchTag = activeTag === 'ALL' || article.tags.includes(activeTag);
      if (!matchTag) return false;
      if (!q) return true;
      const hay = [
        article.title[lang],
        article.subtitle[lang],
        article.category[lang],
        ...article.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, activeTag, lang]);

  return (
    <div className="container">
      <div className="cmd-line">
        <span className="prompt-symbol">$</span>
        <span>ls -lt</span>
        <span className="prompt-path">~/research/</span>
      </div>

      <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(1.8rem, 3.2vw, 2.35rem)' }}>
        {t.research.title}
      </h1>
      <p style={{ margin: '0 0 26px', color: 'var(--text-secondary)', maxWidth: '65ch' }}>
        {t.research.subtitle}
      </p>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            className="search-input"
            placeholder={t.research.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="filter-tags">
          <button
            type="button"
            className={`filter-chip${activeTag === 'ALL' ? ' active' : ''}`}
            onClick={() => setActiveTag('ALL')}
          >
            {t.research.allTags} ({articles.length})
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`filter-chip${activeTag === tag ? ' active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          {t.research.empty}
        </div>
      ) : (
        <div className="article-list">
          {filtered.map((article) => (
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
              <h2 className="article-title">{article.title[lang]}</h2>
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
      )}
    </div>
  );
}
