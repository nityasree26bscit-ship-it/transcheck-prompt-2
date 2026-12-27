import { ChevronDown, ChevronUp, Info, Search, Sparkles, Type, X } from 'lucide-react';
import { useState } from 'react';
import { GLOSSARY_TERMS, GUIDE_ARTICLES } from '../data/templates';
import type { TextScale } from '../types';

interface GuideScreenProps {
  textScale: TextScale;
  onChangeTextScale: (scale: TextScale) => void;
  onShowWelcome: () => void;
}

export function GuideScreen({
  textScale,
  onChangeTextScale,
  onShowWelcome,
}: GuideScreenProps) {
  const [openId, setOpenId] = useState<string>(GUIDE_ARTICLES[0].id);
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const terms = GLOSSARY_TERMS.filter((t) => {
    if (!glossaryQuery.trim()) return true;
    const q = glossaryQuery.toLowerCase();
    return t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q);
  });

  return (
    <div className="screen-pad">
      <div>
        <h1 className="page-title">Translation Guide</h1>
        <p className="page-subtitle">
          Plain-language help so anyone can prepare official translations with confidence.
        </p>
      </div>

      {/* Accessibility / Reading Comfort Card */}
      <section className="detail-summary-card" aria-label="Reading preferences">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              className="cat-icon-wrap"
              style={{ background: '#EFF6FF', color: '#1D4ED8', width: 36, height: 36 }}
            >
              <Type size={18} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>Text Size</div>
              <div style={{ fontSize: '0.78rem', color: '#64748B' }}>
                Adjust readability across the app
              </div>
            </div>
          </div>
        </div>
        <div className="segmented" role="group" aria-label="Text size">
          <button
            type="button"
            className={textScale === 'standard' ? 'active' : ''}
            onClick={() => onChangeTextScale('standard')}
            aria-pressed={textScale === 'standard'}
          >
            Standard
          </button>
          <button
            type="button"
            className={textScale === 'large' ? 'active' : ''}
            onClick={() => onChangeTextScale('large')}
            aria-pressed={textScale === 'large'}
          >
            Large Text
          </button>
        </div>
      </section>

      {/* Essential Guides */}
      <section aria-label="Essential guides">
        <h2 className="section-title" style={{ marginBottom: 10 }}>
          Essential Guides
        </h2>
        <div className="card-stack">
          {GUIDE_ARTICLES.map((article) => {
            const isOpen = openId === article.id;
            return (
              <div key={article.id} className="guide-card">
                <button
                  type="button"
                  className="guide-card-btn"
                  onClick={() => setOpenId(isOpen ? '' : article.id)}
                  aria-expanded={isOpen}
                >
                  <div style={{ minWidth: 0 }}>
                    <span className="pill brand" style={{ marginBottom: 6 }}>
                      {article.badge}
                    </span>
                    <h3 className="doc-card-title">{article.title}</h3>
                    <p className="doc-card-sub">{article.summary}</p>
                  </div>
                  <span style={{ color: '#64748B', marginTop: 4, flexShrink: 0 }}>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="guide-points">
                    {article.points.map((pt) => (
                      <div key={pt.heading} className="guide-point">
                        <h4>{pt.heading}</h4>
                        <p>{pt.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Glossary */}
      <section aria-label="Key terms glossary">
        <h2 className="section-title" style={{ marginBottom: 10 }}>
          Key Terms Glossary
        </h2>
        <div className="search-box" style={{ marginBottom: 10 }}>
          <Search size={18} className="search-icon" />
          <input
            className="search-input"
            type="search"
            placeholder="Look up apostille, jurat, MRZ…"
            value={glossaryQuery}
            onChange={(e) => setGlossaryQuery(e.target.value)}
            aria-label="Search glossary terms"
          />
          {glossaryQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setGlossaryQuery('')}
              aria-label="Clear glossary search"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <div className="card-stack">
          {terms.length === 0 ? (
            <div className="doc-card" style={{ textAlign: 'center', color: '#64748B' }}>
              No glossary terms match “{glossaryQuery}”.
            </div>
          ) : (
            terms.map((item) => (
              <div key={item.term} className="doc-card" style={{ gap: 4 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#0F172A' }}>
                  {item.term}
                </div>
                <div style={{ fontSize: '0.83rem', color: '#475569', lineHeight: 1.45 }}>
                  {item.definition}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="disclaimer-box">
        <Info size={18} style={{ flexShrink: 0, marginTop: 1, color: '#475569' }} />
        <div>
          <strong>General guidance only:</strong> Transcheck helps organize public document
          translation requirements, but exact rules vary by country and office. Always confirm
          final instructions directly with the receiving authority.
        </div>
      </div>

      <button
        type="button"
        className="btn btn-secondary btn-full"
        onClick={onShowWelcome}
      >
        <Sparkles size={16} color="#1D4ED8" /> View Welcome Screen
      </button>
    </div>
  );
}
