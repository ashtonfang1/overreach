import { useEffect, useRef, useState } from 'react';
import { BookOpen, Gauge, SearchCheck, Spark, Trash } from './components/Icons.tsx';
import Logo from './components/Logo.tsx';
import type { Example } from './data/examples.ts';
import { auditClaimAndSource, verdictTone } from './engine/audit.ts';
import { buildEvidenceNote } from './engine/note.ts';
import { buildRewrite } from './engine/rewrite.ts';
import type { Verdict } from './engine/types.ts';
import { THEMES, type ThemeId, useTheme } from './hooks/useTheme.ts';
import type { RecentItem, ResultBundle, Route } from './ui-types.ts';
import { timeAgo, truncate } from './utils.ts';
import CalibrateView from './views/CalibrateView.tsx';
import EvidenceView from './views/EvidenceView.tsx';
import MethodView from './views/MethodView.tsx';

const RECENT_KEY = 'overreach.recent.v1';

const NAV = [
  { id: 'calibrate' as const, hash: '#/calibrate', label: 'Check', icon: SearchCheck },
  { id: 'evidence' as const, hash: '#/evidence', label: 'Evidence', icon: BookOpen },
  { id: 'method' as const, hash: '#/method', label: 'Method', icon: Gauge }
];

const ROUTE_BY_HASH: Record<string, Route> = {
  '#/calibrate': 'calibrate',
  '#/method': 'method',
  '#/evidence': 'evidence'
};

const TITLES: Record<Route, string> = {
  calibrate: 'Overreach: See when your sentence outruns your source.',
  method: 'Method: Overreach',
  evidence: 'Evidence: Overreach'
};

const SWATCHES: Record<ThemeId, string> = {
  cobalt: '#C9F45A',
  cherry: '#D81E4A',
  meadow: '#1E8E3E',
  grape: '#FFD43B'
};

const VERDICT_LABELS: Record<string, string> = {
  Supported: 'Supported',
  'Supported with limits': 'Supported with limits',
  'Needs hedging': 'Needs hedging',
  'Needs a check': 'Needs a check',
  Overreach: 'Overreach',
  'Contradicts source': 'Contradicts source',
  'Not enough evidence to tell': 'No clear evidence'
};

function routeFromHash(): Route {
  if (typeof window === 'undefined') return 'calibrate';
  return ROUTE_BY_HASH[window.location.hash] || 'calibrate';
}

function loadRecent(): RecentItem[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is RecentItem =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as RecentItem).claim === 'string' &&
          typeof (item as RecentItem).source === 'string' &&
          typeof (item as RecentItem).verdict === 'string'
      )
      .slice(0, 6);
  } catch {
    return [];
  }
}

function ThemeDots({
  theme,
  onChange,
  labelled = false
}: {
  theme: ThemeId;
  onChange: (theme: ThemeId) => void;
  labelled?: boolean;
}) {
  if (labelled) {
    return (
      <fieldset className="theme-card">
        <legend className="theme-card-label">Color theme</legend>
        <div className="theme-options">
          {THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`theme-option${theme === item.id ? ' is-active' : ''}`}
              aria-pressed={theme === item.id}
              onClick={() => onChange(item.id)}
              title={item.hint}
            >
              <span className="theme-swatch" style={{ background: SWATCHES[item.id] }} aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <fieldset className="theme-dots">
      <legend className="sr-only">Color theme</legend>
      {THEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`theme-dot${theme === item.id ? ' is-active' : ''}`}
          aria-pressed={theme === item.id}
          aria-label={`${item.label} theme: ${item.hint}`}
          title={`${item.label}: ${item.hint}`}
          onClick={() => onChange(item.id)}
        >
          <span style={{ background: SWATCHES[item.id] }} aria-hidden="true" />
        </button>
      ))}
    </fieldset>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);
  const [theme, setTheme] = useTheme();
  const [claim, setClaim] = useState('');
  const [source, setSource] = useState('');
  const [activeExample, setActiveExample] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ResultBundle | null>(null);
  const [recent, setRecent] = useState<RecentItem[]>(loadRecent);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/calibrate');
    }
    const onHash = () => {
      setRoute(routeFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.title = TITLES[route];
  }, [route]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
    } catch {
      // Private browsing or a full store can block writes. Recent checks are optional.
    }
  }, [recent]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const runMeasure = (claimText: string, sourceText: string, exampleId: string | null = null): boolean => {
    const cleanClaim = String(claimText || '').trim();
    const cleanSource = String(sourceText || '').trim();
    if (cleanClaim.length < 8) {
      setError('Add a complete claim sentence to check.');
      return false;
    }
    if (cleanSource.length < 25) {
      setError('Add the source passage you want to cite.');
      return false;
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setError('');
    setBusy(true);
    setActiveExample(exampleId);

    timerRef.current = window.setTimeout(() => {
      const audit = auditClaimAndSource(cleanClaim, cleanSource);
      const rewrite = buildRewrite(audit);
      const note = buildEvidenceNote(audit, rewrite);
      const ranAt = Date.now();
      const entry: RecentItem = {
        id: `${ranAt}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: ranAt,
        claim: cleanClaim,
        source: cleanSource,
        verdict: audit.verdict as Verdict,
        score: audit.score,
        gap: audit.gap
      };
      setRecent((previous) =>
        [entry, ...previous.filter((item) => !(item.claim === cleanClaim && item.source === cleanSource))].slice(0, 6)
      );
      setResult({ audit, rewrite, note, exampleId, claimRaw: cleanClaim, sourceRaw: cleanSource, ranAt });
      setBusy(false);
    }, 550);
    return true;
  };

  const handleMeasureCurrent = () => {
    runMeasure(claim, source, activeExample);
  };

  const handlePickExample = (example: Example) => {
    setClaim(example.claim);
    setSource(example.source);
    runMeasure(example.claim, example.source, example.id);
  };

  const handleLoadRecent = (item: RecentItem) => {
    setClaim(item.claim);
    setSource(item.source);
    if (route !== 'calibrate') window.location.hash = '#/calibrate';
    runMeasure(item.claim, item.source, null);
  };

  const handleClaimChange = (value: string) => {
    setClaim(value);
    setError('');
    if (activeExample) setActiveExample(null);
  };

  const handleSourceChange = (value: string) => {
    setSource(value);
    setError('');
    if (activeExample) setActiveExample(null);
  };

  const handleClear = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setBusy(false);
    setClaim('');
    setSource('');
    setActiveExample(null);
    setError('');
    setResult(null);
  };

  const handleClearRecent = () => setRecent([]);

  return (
    <div className="app-shell">
      <button type="button" className="skip-link" onClick={() => document.getElementById('main')?.focus()}>
        Skip to content
      </button>

      <aside className="sidebar" aria-label="Overreach navigation">
        <a className="brand" href="#/calibrate" aria-label="Overreach home">
          <Logo size={40} />
          <span className="brand-word">Overreach</span>
        </a>

        <nav className="side-nav" aria-label="Main">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.hash}
                className={`side-link${route === item.id ? ' is-active' : ''}`}
                aria-current={route === item.id ? 'page' : undefined}
              >
                <Icon size={20} />
                {item.label}
              </a>
            );
          })}
        </nav>

        <section className="recent-shelf" aria-labelledby="recent-title">
          <div className="recent-head">
            <h2 id="recent-title">Recent</h2>
            {recent.length > 0 && (
              <button
                type="button"
                className="icon-btn"
                onClick={handleClearRecent}
                aria-label="Clear recent checks"
                title="Clear recent checks"
              >
                <Trash size={16} />
              </button>
            )}
          </div>
          {recent.length === 0 ? (
            <div className="shelf-empty">
              <Spark size={20} />
              <span>No checks yet. Run one and it lands here.</span>
            </div>
          ) : (
            <ul className="shelf-list">
              {recent.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="shelf-item"
                    onClick={() => handleLoadRecent(item)}
                    title="Load this check again"
                  >
                    <span className={`shelf-thumb tone-${verdictTone(item.verdict)}`} aria-hidden="true">
                      {item.score}
                    </span>
                    <span className="shelf-text">
                      <span className="shelf-claim">{truncate(item.claim, 42)}</span>
                      <span className="shelf-meta">
                        {VERDICT_LABELS[item.verdict] || 'Checked'} · {timeAgo(item.createdAt)}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="shelf-footnote">Saved only in this browser.</p>
        </section>

        <ThemeDots theme={theme} onChange={setTheme} labelled />
        <p className="side-foot">Built for Syntax Hacks 2026.</p>
      </aside>

      <header className="topbar">
        <a className="brand" href="#/calibrate" aria-label="Overreach home">
          <Logo size={36} />
          <span className="brand-word">Overreach</span>
        </a>
        <ThemeDots theme={theme} onChange={setTheme} />
      </header>

      <div className="app-main">
        <main id="main" tabIndex={-1} className="main">
          {route === 'calibrate' && (
            <CalibrateView
              claim={claim}
              source={source}
              onClaimChange={handleClaimChange}
              onSourceChange={handleSourceChange}
              activeExample={activeExample}
              onPickExample={handlePickExample}
              onMeasureCurrent={handleMeasureCurrent}
              onClear={handleClear}
              error={error}
              busy={busy}
              result={result}
              recent={recent}
            />
          )}
          {route === 'method' && <MethodView />}
          {route === 'evidence' && <EvidenceView />}
        </main>

        <footer className="footer">
          <span>Overreach. Built for Syntax Hacks 2026.</span>
          <span>Reads only what you paste. No accounts, no ads, no app-side tracking.</span>
        </footer>
        <div className="nav-spacer" aria-hidden="true" />
      </div>

      <nav className="bottom-nav" aria-label="Main">
        {NAV.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={item.hash}
              className={`bottom-link${route === item.id ? ' is-active' : ''}`}
              aria-current={route === item.id ? 'page' : undefined}
            >
              <Icon size={22} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
