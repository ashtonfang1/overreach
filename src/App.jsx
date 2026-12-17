import { useEffect, useState } from 'react';
import Logo from './components/Logo.jsx';
import CalibrateView from './views/CalibrateView.jsx';
import MethodView from './views/MethodView.jsx';
import EvidenceView from './views/EvidenceView.jsx';
import { auditClaimAndSource } from './engine/audit.js';
import { buildRewrite } from './engine/rewrite.js';
import { buildEvidenceNote } from './engine/note.js';

const RECENT_KEY = 'overreach.recent.v1';
const NAV = [
  { id: 'calibrate', hash: '#/calibrate', index: '01', label: 'Calibrate' },
  { id: 'method', hash: '#/method', index: '02', label: 'Method' },
  { id: 'evidence', hash: '#/evidence', index: '03', label: 'Evidence' }
];
const ROUTE_BY_HASH = { '#/calibrate': 'calibrate', '#/method': 'method', '#/evidence': 'evidence' };
const TITLES = {
  calibrate: 'Overreach: See when your sentence outruns your source.',
  method: 'Method: Overreach',
  evidence: 'Evidence: Overreach'
};

function routeFromHash() {
  if (typeof window === 'undefined') return 'calibrate';
  return ROUTE_BY_HASH[window.location.hash] || 'calibrate';
}

function loadRecent() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(RECENT_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.claim === 'string' && typeof item.source === 'string' && item.verdict)
      .slice(0, 6);
  } catch {
    return [];
  }
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash);
  const [claim, setClaim] = useState('');
  const [source, setSource] = useState('');
  const [activeExample, setActiveExample] = useState(null);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [recent, setRecent] = useState(loadRecent);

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
    document.title = TITLES[route] || TITLES.calibrate;
  }, [route]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
    } catch {
      // Private browsing or a full store can block writes. Recent checks are optional.
    }
  }, [recent]);

  const runMeasure = (claimText, sourceText, exampleId = null) => {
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

    const audit = auditClaimAndSource(cleanClaim, cleanSource);
    const rewrite = buildRewrite(audit);
    const note = buildEvidenceNote(audit, rewrite);
    const ranAt = Date.now();
    const entry = {
      id: `${ranAt}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: ranAt,
      claim: cleanClaim,
      source: cleanSource,
      verdict: audit.verdict,
      score: audit.score,
      gap: audit.gap
    };

    setRecent((previous) =>
      [entry, ...previous.filter((item) => !(item.claim === cleanClaim && item.source === cleanSource))].slice(0, 6)
    );
    setResult({ audit, rewrite, note, exampleId, claimRaw: cleanClaim, sourceRaw: cleanSource, ranAt });
    setError('');
    return true;
  };

  const handleMeasureCurrent = () => {
    runMeasure(claim, source, activeExample);
  };

  const handlePickExample = (example) => {
    setClaim(example.claim);
    setSource(example.source);
    setActiveExample(example.id);
    runMeasure(example.claim, example.source, example.id);
  };

  const handleLoadRecent = (item) => {
    setClaim(item.claim);
    setSource(item.source);
    setActiveExample(null);
    runMeasure(item.claim, item.source, null);
  };

  const handleClaimChange = (value) => {
    setClaim(value);
    setError('');
    if (activeExample) setActiveExample(null);
  };

  const handleSourceChange = (value) => {
    setSource(value);
    setError('');
    if (activeExample) setActiveExample(null);
  };

  const handleClear = () => {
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

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#/calibrate" aria-label="Overreach home">
            <Logo size={38} />
            <span className="brand-word">
              overreach<span className="brand-dot">.</span>
            </span>
          </a>
          <nav className="main-nav" aria-label="Main">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={item.hash}
                className={`nav-link${route === item.id ? ' is-active' : ''}`}
                aria-current={route === item.id ? 'page' : undefined}
              >
                <span className="nav-index" aria-hidden="true">
                  {item.index}
                </span>
                {item.label}
              </a>
            ))}
          </nav>
          <span className="local-pill" title="No text leaves your browser.">
            <span className="local-dot" aria-hidden="true" />
            Runs locally
          </span>
        </div>
      </header>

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
            result={result}
            recent={recent}
            onLoadRecent={handleLoadRecent}
            onClearRecent={handleClearRecent}
          />
        )}
        {route === 'method' && <MethodView />}
        {route === 'evidence' && <EvidenceView />}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>Overreach. Built for Syntax Hacks 2026.</span>
          <span>Reads only what you paste. No accounts, no tracking, no network calls.</span>
        </div>
      </footer>
    </div>
  );
}
