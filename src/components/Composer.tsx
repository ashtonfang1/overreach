import type { FormEvent, KeyboardEvent } from 'react';
import { AlertTriangle, ArrowRight, Lock } from './Icons.tsx';

type ComposerProps = {
  claim: string;
  source: string;
  onClaimChange: (value: string) => void;
  onSourceChange: (value: string) => void;
  onSubmit: () => void;
  onClear: () => void;
  error: string;
  busy: boolean;
};

export default function Composer({
  claim,
  source,
  onClaimChange,
  onSourceChange,
  onSubmit,
  onClear,
  error,
  busy
}: ComposerProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      onSubmit();
    }
  };

  return (
    <section className="composer panel" aria-labelledby="workbench-title">
      <div className="panel-head">
        <div>
          <h2 id="workbench-title">Check a sentence</h2>
          <p className="panel-sub">Paste a claim and its source passage</p>
        </div>
        <span className="local-pill" title="No text leaves your browser.">
          <Lock size={14} />
          Local
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <div className="field-head">
            <label htmlFor="claim-input">Your sentence</label>
            <span className="char-count">{claim.length}</span>
          </div>
          <textarea
            id="claim-input"
            name="claim"
            rows={3}
            value={claim}
            onChange={(event) => onClaimChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Energy drinks cause anxiety in teenagers."
            spellCheck="true"
            aria-describedby="claim-help"
          />
          <p id="claim-help" className="field-help">
            Plain text. One claim works best.
          </p>
        </div>

        <div className="field">
          <div className="field-head">
            <label htmlFor="source-input">Source passage</label>
            <span className="char-count">{source.length}</span>
          </div>
          <textarea
            id="source-input"
            name="source"
            rows={5}
            value={source}
            onChange={(event) => onSourceChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Paste the abstract or results paragraph. Include the study design and sample if they appear."
            spellCheck="true"
            aria-describedby="source-help"
          />
          <p id="source-help" className="field-help">
            Abstract, results paragraph, or press release.
          </p>
        </div>

        {error && (
          <p className="form-error" role="alert">
            <AlertTriangle size={18} />
            <span>{error}</span>
          </p>
        )}

        <div className="composer-actions">
          <button type="button" className="btn btn-ghost btn-small" onClick={onClear} disabled={!claim && !source}>
            Clear
          </button>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Checking...' : 'Measure the gap'}
            {!busy && <ArrowRight size={18} />}
          </button>
        </div>
        <p className="key-hint">
          <kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>Enter</kbd> to measure. Nothing leaves this page.
        </p>
      </form>
    </section>
  );
}
