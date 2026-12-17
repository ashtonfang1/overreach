import { Check, Copy, Download } from './Icons.jsx';
import { useCopyFeedback } from '../hooks/useCopyFeedback.js';
import { copyToClipboard, downloadText } from '../utils.js';

export default function NoteCard({ note }) {
  const [copied, flash] = useCopyFeedback(note);

  const handleCopy = async () => {
    const ok = await copyToClipboard(note);
    if (ok) flash();
  };

  const handleDownload = () => {
    downloadText('overreach-evidence-note.md', note);
  };

  return (
    <section className="card note-card" aria-labelledby="note-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">Take it with you</p>
          <h3 id="note-title">Evidence note</h3>
        </div>
        <div className="note-actions">
          <button type="button" className="btn btn-ghost btn-small" onClick={handleCopy} aria-live="polite">
            {copied ? (
              <>
                <Check size={16} /> Note copied
              </>
            ) : (
              <>
                <Copy size={16} /> Copy note
              </>
            )}
          </button>
          <button type="button" className="btn btn-ghost btn-small" onClick={handleDownload}>
            <Download size={16} /> Download .md
          </button>
        </div>
      </div>
      <p className="note-sub">
        A Markdown note with the verdict, ladder levels, edits, and source passage. Keep it with your draft or share it
        with a reviewer.
      </p>
      <details className="note-details">
        <summary>Preview the note</summary>
        <pre className="note-preview">{note}</pre>
      </details>
    </section>
  );
}
