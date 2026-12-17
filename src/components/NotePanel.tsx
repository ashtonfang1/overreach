import { useCopyFeedback } from '../hooks/useCopyFeedback.ts';
import { copyToClipboard, downloadText } from '../utils.ts';
import { Check, Copy, Download } from './Icons.tsx';

export default function NotePanel({ note }: { note: string }) {
  const [copied, flash] = useCopyFeedback(note);

  const handleCopy = async () => {
    const ok = await copyToClipboard(note);
    if (ok) flash();
  };

  const handleDownload = () => {
    downloadText('overreach-evidence-note.md', note);
  };

  return (
    <section className="panel note-panel" aria-labelledby="note-title">
      <div className="panel-head">
        <div>
          <h3 id="note-title">Evidence note</h3>
          <p className="panel-sub">Verdict, ladder, edits, and source in Markdown</p>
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
      <details className="note-details">
        <summary>Preview the note</summary>
        <pre className="note-preview">{note}</pre>
      </details>
    </section>
  );
}
