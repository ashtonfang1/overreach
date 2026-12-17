import { ArrowRight, Check, Copy, Info } from './Icons.jsx';
import { useCopyFeedback } from '../hooks/useCopyFeedback.js';
import { copyToClipboard } from '../utils.js';

export default function RewriteCard({ rewrite }) {
  const [copied, flash] = useCopyFeedback(rewrite.sentence);

  const handleCopy = async () => {
    const ok = await copyToClipboard(rewrite.sentence);
    if (ok) flash();
  };

  const showCaveat = !rewrite.sentence.toLowerCase().includes(rewrite.caveat.toLowerCase());

  return (
    <section className="card rewrite-card" aria-labelledby="rewrite-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">{rewrite.supported ? 'No change needed' : 'Same point, calibrated'}</p>
          <h3 id="rewrite-title">Calibrated wording</h3>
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
          <Info size={15} />
          <span>{rewrite.caveat}</span>
        </p>
      )}

      {rewrite.edits.length > 0 && (
        <div className="edits">
          <h4>Edits and why</h4>
          <ol>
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
        </div>
      )}

      <p className="draft-note">
        This is a draft, not a verdict on whether the study is right. Always read the full paper before you cite it.
      </p>
    </section>
  );
}
