import type { Rewrite } from '../engine/types.ts';
import { useCopyFeedback } from '../hooks/useCopyFeedback.ts';
import { copyToClipboard } from '../utils.ts';
import { ArrowRight, Check, Copy, Info } from './Icons.tsx';

export default function RewritePanel({ rewrite }: { rewrite: Rewrite }) {
  const [copied, flash] = useCopyFeedback(rewrite.sentence);

  const handleCopy = async () => {
    const ok = await copyToClipboard(rewrite.sentence);
    if (ok) flash();
  };

  const showCaveat = !rewrite.sentence.toLowerCase().includes(rewrite.caveat.toLowerCase());

  return (
    <section className="panel rewrite-panel" aria-labelledby="rewrite-title">
      <div className="panel-head">
        <div>
          <h3 id="rewrite-title">Calibrated wording</h3>
          <p className="panel-sub">{rewrite.supported ? 'No change needed' : 'Same point, careful wording'}</p>
        </div>
        <button type="button" className="btn btn-ghost btn-small" onClick={handleCopy} aria-live="polite">
          {copied ? (
            <>
              <Check size={16} /> Copied
            </>
          ) : (
            <>
              <Copy size={16} /> Copy sentence
            </>
          )}
        </button>
      </div>

      <blockquote className={`rewrite-quote${rewrite.supported ? ' is-supported' : ''}`}>
        <p>{rewrite.sentence}</p>
      </blockquote>

      {showCaveat && (
        <p className="rewrite-caveat">
          <Info size={16} />
          <span>{rewrite.caveat}</span>
        </p>
      )}

      {rewrite.edits.length > 0 && (
        <details className="edits-details">
          <summary>
            {rewrite.edits.length} edit{rewrite.edits.length === 1 ? '' : 's'} explained
          </summary>
          <ol className="edit-list">
            {rewrite.edits.map((edit, index) => (
              <li key={`${edit.from}-${index}`}>
                <div className="edit-change">
                  <code>{edit.from}</code>
                  <ArrowRight size={14} />
                  <code className="edit-to">{edit.to}</code>
                </div>
                <p>{edit.why}</p>
              </li>
            ))}
          </ol>
        </details>
      )}

      <p className="draft-note">
        This is a draft, not a verdict on whether the study is right. Always read the full paper before you cite it.
      </p>
    </section>
  );
}
