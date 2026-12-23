import { useMemo, useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Check, Copy, Link2, Printer } from 'lucide-react';
import type { ArticleMeta, Lang } from '../types';
import { articles } from '../data/articles';
import type { UIStrings } from '../data/ui';
import { extractHeadings, slugifyHeading } from '../utils/slug';

interface ArticleReaderViewProps {
  article: ArticleMeta;
  lang: Lang;
  t: UIStrings;
  onNavigate: (hash: string) => void;
}

function getNodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(getNodeText).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return getNodeText(props?.children);
  }
  return '';
}

function CodeBlock({
  className,
  children,
  copyLabel,
  copiedLabel,
}: {
  className?: string;
  children?: ReactNode;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : 'text';
  const codeText = String(children).replace(/\n$/, '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be restricted in some previews
    }
  };

  return (
    <div className="code-block-wrap">
      <div className="code-block-head">
        <span>{language}</span>
        <button type="button" className="copy-btn" onClick={handleCopy}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre>
        <code className={className}>{codeText}</code>
      </pre>
    </div>
  );
}

export function ArticleReaderView({
  article,
  lang,
  t,
  onNavigate,
}: ArticleReaderViewProps) {
  const [linkCopied, setLinkCopied] = useState(false);
  const content = lang === 'vi' ? article.fileVi : article.fileEn;

  const toc = useMemo(() => extractHeadings(content), [content]);
  const otherArticles = useMemo(
    () => articles.filter((a) => a.slug !== article.slug).slice(0, 2),
    [article.slug],
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="container">
      <div style={{ marginBottom: 18 }}>
        <a
          href="#/research"
          className="section-link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/research');
          }}
        >
          <ArrowLeft size={14} />
          {t.research.backToList}
        </a>
      </div>

      <div className="reader-layout">
        <article className="reader-article">
          <header className="reader-header">
            <div className="article-meta">
              <span className="tag tag-cyan">{article.category[lang]}</span>
              <span>
                {t.research.published}: {article.date}
              </span>
              {article.updated && (
                <span>
                  {t.research.updated}: {article.updated}
                </span>
              )}
              <span>
                {article.readTimeMin} {t.research.minRead}
              </span>
            </div>

            <h1 className="reader-title">{article.title[lang]}</h1>
            <p className="reader-subtitle">{article.subtitle[lang]}</p>

            <div className="tag-row">
              {article.tags.map((tag) => (
                <span key={tag} className="tag">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="reader-toolbar">
              <button type="button" className="btn btn-secondary" onClick={handleCopyLink}>
                {linkCopied ? <Check size={14} /> : <Link2 size={14} />}
                {linkCopied ? t.research.copied : t.research.copyLink}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => window.print()}
              >
                <Printer size={14} />
                {t.research.print}
              </button>
            </div>
          </header>

          <div className="prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2({ children }) {
                  const id = slugifyHeading(getNodeText(children));
                  return <h2 id={id}>{children}</h2>;
                },
                h3({ children }) {
                  const id = slugifyHeading(getNodeText(children));
                  return <h3 id={id}>{children}</h3>;
                },
                code({ className, children }) {
                  const isBlock = Boolean(className) || String(children).includes('\n');
                  if (isBlock) {
                    return (
                      <CodeBlock
                        className={className}
                        copyLabel={t.research.copyCode}
                        copiedLabel={t.research.codeCopied}
                      >
                        {children}
                      </CodeBlock>
                    );
                  }
                  return <code>{children}</code>;
                },
              }}
            >
              {content}
            </ReactMarkdown>
          </div>

          {article.citation && (
            <div className="citation-box">
              <div className="citation-label">$ {t.research.citation}</div>
              <p className="citation-text">{article.citation}</p>
            </div>
          )}

          {otherArticles.length > 0 && (
            <div style={{ marginTop: 36, paddingTop: 22, borderTop: '1px solid var(--border)' }}>
              <h3 className="panel-title" style={{ marginBottom: 14 }}>
                $ {t.research.nextArticle}
              </h3>
              <div className="two-col">
                {otherArticles.map((other) => (
                  <a
                    key={other.slug}
                    href={`#/research/${other.slug}`}
                    className="panel panel-interactive"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`#/research/${other.slug}`);
                    }}
                  >
                    <div className="article-meta" style={{ marginBottom: 6 }}>
                      <span>{other.date}</span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                      {other.title[lang]}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>

        {toc.length > 0 && (
          <aside className="toc-panel" aria-label={t.research.toc}>
            <h2 className="toc-title">{t.research.toc}</h2>
            <ul className="toc-list">
              {toc.map((item) => (
                <li
                  key={item.id}
                  className={`toc-item${item.level === 3 ? ' toc-level-3' : ''}`}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById(item.id)
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
