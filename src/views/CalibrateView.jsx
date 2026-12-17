import { useEffect, useRef } from 'react';
import { EXAMPLES, PRACTICE_DISCLOSURE } from '../data/examples.js';
import { verdictTone } from '../engine/audit.js';
import { AlertTriangle, ArrowRight, Check, Clock, Info, Trash } from '../components/Icons.jsx';
import ResultHeader from '../components/ResultHeader.jsx';
import CalibrationLadder from '../components/CalibrationLadder.jsx';
import IssuesCard from '../components/IssuesCard.jsx';
import RewriteCard from '../components/RewriteCard.jsx';
import EvidenceProfile from '../components/EvidenceProfile.jsx';
import MarkedCard from '../components/MarkedCard.jsx';
import NoteCard from '../components/NoteCard.jsx';
import { timeAgo, truncate } from '../utils.js';

export default function CalibrateView({
  claim,
  source,
  onClaimChange,
  onSourceChange,
  activeExample,
  onPickExample,
  onMeasureCurrent,
  onClear,
  error,
  result,
  recent,
  onLoadRecent,
  onClearRecent
}) {
  const resultsRef = useRef(null);
  const ranAt = result?.ranAt || 0;

  useEffect(() => {
    if (!ranAt) return;
    const target = resultsRef.current;
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, [ranAt]);

  const stale = Boolean(result && (claim.trim() !== result.claimRaw || source.trim() !== result.sourceRaw));

  const handleSubmit = (event) => {
    event.preventDefault();
    onMeasureCurrent();
  };

  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      onMeasureCurrent();
    }
  };

  return (
    <div className="calibrate-view">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            Claim calibration for student writers
          </p>
          <h1 id="hero-title">
            See when your sentence <em>outruns</em> your source.
          </h1>
          <p className="hero-sub">
            Paste one claim and the passage you want to cite. Overreach shows the gap, points to the words that cause
            it, and drafts a version the evidence can carry.
          </p>
          <div className="hero-points">
            <span className="hero-point">
              <Check size={15} /> Runs in your browser
            </span>
            <span className="hero-point">
              <Check size={15} /> No account or API key
            </span>
            <span className="hero-point">
              <Check size={15} /> Explains every change
            </span>
          </div>
        </div>

        <aside className="hero-preview" aria-hidden="true">
          <div className="preview-card">
            <div className="preview-top">
              <span className="mono-tag">Example check</span>
              <span className="preview-score">62/100</span>
            </div>
            <p className="preview-claim">&ldquo;Energy drinks cause anxiety in teenagers.&rdquo;</p>
            <div className="mini-ladder">
              <div className="mini-row">
                <span>Claim</span>
                <div className="mini-track">
                  <span className="mini-bar claim" style={{ width: '80%' }} />
                </div>
                <b>Causes</b>
              </div>
              <div className="mini-row">
                <span>Source</span>
                <div className="mini-track">
                  <span className="mini-bar source" style={{ width: '40%' }} />
                </div>
                <b>Associates</b>
              </div>
            </div>
            <div className="preview-foot">
              <span className="stamp">Overreach</span>
              <span className="preview-gap">2 levels too strong</span>
            </div>
            <p className="preview-rewrite">
              <span>Draft</span>
              &ldquo;Energy drinks were associated with anxiety in teenagers.&rdquo;
            </p>
          </div>
        </aside>
      </section>

      <section className="workbench card" aria-labelledby="workbench-title">
        <div className="workbench-top">
          <div>
            <p className="eyebrow">The workbench</p>
            <h2 id="workbench-title">Check a sentence against its source</h2>
          </div>
          <button
            type="button"
            className="text-btn"
            onClick={onClear}
            disabled={!claim && !source && !result}
          >
            Clear workbench
          </button>
        </div>

        <div className="example-strip">
          <span className="example-label">Practice examples</span>
          <div className="example-list" role="group" aria-label="Practice examples">
            {EXAMPLES.map((example) => (
              <button
                key={example.id}
                type="button"
                className={`example-chip${activeExample === example.id ? ' is-active' : ''}`}
                aria-pressed={activeExample === example.id}
                onClick={() => onPickExample(example)}
              >
                <span className="chip-kicker">{example.label}</span>
                <span className="chip-title">{example.title}</span>
              </button>
            ))}
          </div>
          <p className="example-note">{PRACTICE_DISCLOSURE}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="editors">
            <div className="editor-panel">
              <div className="editor-head">
                <label htmlFor="claim-input">
                  <span className="field-num">01</span> Your sentence
                </label>
                <span className="field-hint">The claim you want to write</span>
              </div>
              <textarea
                id="claim-input"
                name="claim"
                rows={4}
                value={claim}
                onChange={(event) => onClaimChange(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Energy drinks cause anxiety in teenagers."
                spellCheck="true"
                aria-describedby="claim-help"
              />
              <div className="editor-foot">
                <span id="claim-help">Plain text. One claim works best.</span>
                <span className="char-count">{claim.length} chars</span>
              </div>
            </div>

            <div className="editor-panel">
              <div className="editor-head">
                <label htmlFor="source-input">
                  <span className="field-num">02</span> Source passage
                </label>
                <span className="field-hint">The text you want to cite</span>
              </div>
              <textarea
                id="source-input"
                name="source"
                rows={6}
                value={source}
                onChange={(event) => onSourceChange(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Paste the abstract, results paragraph, or press release here. Include the study design and sample if they appear."
                spellCheck="true"
                aria-describedby="source-help"
              />
              <div className="editor-foot">
                <span id="source-help">Abstract, results paragraph, or press release.</span>
                <span className="char-count">{source.length} chars</span>
              </div>
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              <AlertTriangle size={16} />
              <span>{error}</span>
            </p>
          )}

          <div className="workbench-actions">
            <p className="key-hint">
              <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>Enter</kbd> to measure. Nothing leaves this page.
            </p>
            <button type="submit" className="btn btn-primary">
              Measure the gap <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </section>

      {recent.length > 0 && (
        <section className="recent" aria-labelledby="recent-title">
          <div className="recent-head">
            <h2 id="recent-title">
              <Clock size={16} /> Recent checks
            </h2>
            <button type="button" className="text-btn" onClick={onClearRecent}>
              <Trash size={14} /> Clear history
            </button>
          </div>
          <div className="recent-list">
            {recent.map((item) => (
              <button
                key={item.id}
                type="button"
                className="recent-item"
                onClick={() => onLoadRecent(item)}
                title="Load this check again"
              >
                <span className={`verdict-dot tone-${verdictTone(item.verdict)}`} aria-hidden="true" />
                <span className="recent-claim">{truncate(item.claim, 68)}</span>
                <span className="recent-meta">
                  {item.score}/100, {timeAgo(item.createdAt)}
                </span>
              </button>
            ))}
          </div>
          <p className="recent-note">Saved only in this browser. No history leaves your device.</p>
        </section>
      )}

      {result && (
        <section className="results" id="results" aria-label="Calibration results" ref={resultsRef}>
          {stale && (
            <div className="stale-banner" role="status">
              <Info size={16} />
              <span>You edited the text after this check. Run it again to refresh the marks.</span>
              <button type="button" className="btn btn-primary btn-small" onClick={onMeasureCurrent}>
                Measure again
              </button>
            </div>
          )}
          <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {`${result.audit.verdict}. Score ${result.audit.score} out of 100.`}
          </div>
          <ResultHeader audit={result.audit} />
          <CalibrationLadder audit={result.audit} />
          <div className="result-grid">
            <IssuesCard audit={result.audit} />
            <RewriteCard rewrite={result.rewrite} />
          </div>
          <EvidenceProfile audit={result.audit} />
          <MarkedCard audit={result.audit} />
          <NoteCard note={result.note} />
        </section>
      )}
    </div>
  );
}
