import { useEffect, useRef } from 'react';
import { HeroArt } from '../components/Art.tsx';
import CalibrationLadder from '../components/CalibrationLadder.tsx';
import Composer from '../components/Composer.tsx';
import EvidenceProfile from '../components/EvidenceProfile.tsx';
import { Info } from '../components/Icons.tsx';
import IssuesPanel from '../components/IssuesPanel.tsx';
import MarkedText from '../components/MarkedText.tsx';
import NotePanel from '../components/NotePanel.tsx';
import PracticeShelf from '../components/PracticeShelf.tsx';
import ResultHero from '../components/ResultHero.tsx';
import RewritePanel from '../components/RewritePanel.tsx';
import ScanPanel from '../components/ScanPanel.tsx';
import type { Example } from '../data/examples.ts';
import type { RecentItem, ResultBundle } from '../ui-types.ts';

type CalibrateViewProps = {
  claim: string;
  source: string;
  onClaimChange: (value: string) => void;
  onSourceChange: (value: string) => void;
  activeExample: string | null;
  onPickExample: (example: Example) => void;
  onMeasureCurrent: () => void;
  onClear: () => void;
  error: string;
  busy: boolean;
  result: ResultBundle | null;
  recent: RecentItem[];
};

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
  busy,
  result,
  recent
}: CalibrateViewProps) {
  const resultsRef = useRef<HTMLDivElement>(null);
  const ranAt = result?.ranAt || 0;

  useEffect(() => {
    if (!busy && !ranAt) return;
    const target = resultsRef.current;
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }, [busy, ranAt]);

  const stale = Boolean(result && (claim.trim() !== result.claimRaw || source.trim() !== result.sourceRaw));

  return (
    <div className="calibrate-view">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-art-tile">
          <HeroArt />
          <div className="hero-art-copy">
            <span className="chip chip-on-art">Claim calibrator</span>
            <h1 id="hero-title">Does your sentence outrun your source?</h1>
            <p>Paste both. See the gap, the words behind it, and a version the evidence can carry.</p>
          </div>
        </div>
        <Composer
          claim={claim}
          source={source}
          onClaimChange={onClaimChange}
          onSourceChange={onSourceChange}
          onSubmit={onMeasureCurrent}
          onClear={onClear}
          error={error}
          busy={busy}
        />
      </section>

      <PracticeShelf activeExample={activeExample} onPickExample={onPickExample} />

      <div ref={resultsRef} className="results-anchor">
        {busy && <ScanPanel />}

        {!busy && result && (
          <section className="results" id="results" aria-label="Calibration results">
            {stale && (
              <div className="stale-banner" role="status">
                <Info size={18} />
                <span>You edited the text after this check. Run it again to refresh the marks.</span>
                <button type="button" className="btn btn-primary btn-small" onClick={onMeasureCurrent}>
                  Measure again
                </button>
              </div>
            )}
            <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
              {`${result.audit.verdict}. Score ${result.audit.score} out of 100.`}
            </div>
            <ResultHero audit={result.audit} />
            <CalibrationLadder audit={result.audit} />
            <div className="results-two-col">
              <IssuesPanel audit={result.audit} />
              <RewritePanel rewrite={result.rewrite} />
            </div>
            <EvidenceProfile audit={result.audit} />
            <MarkedText audit={result.audit} />
            <NotePanel note={result.note} />

            {recent.length > 0 && (
              <p className="results-footnote">Saved only in this browser. No history leaves your device.</p>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
