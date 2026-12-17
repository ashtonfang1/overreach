import { EXAMPLES, type Example, PRACTICE_DISCLOSURE } from '../data/examples.ts';
import { ExampleArt } from './Art.tsx';

type PracticeShelfProps = {
  activeExample: string | null;
  onPickExample: (example: Example) => void;
};

export default function PracticeShelf({ activeExample, onPickExample }: PracticeShelfProps) {
  return (
    <section className="shelf" aria-labelledby="shelf-title">
      <div className="shelf-head">
        <div>
          <h2 id="shelf-title">Start from a cover</h2>
          <p className="panel-sub">Five synthetic passages. Tap one to see its check.</p>
        </div>
      </div>
      <fieldset className="shelf-grid">
        <legend className="sr-only">Practice examples</legend>
        {EXAMPLES.map((example) => (
          <button
            key={example.id}
            type="button"
            className={`cover-card${activeExample === example.id ? ' is-active' : ''}`}
            aria-pressed={activeExample === example.id}
            onClick={() => onPickExample(example)}
          >
            <span className="cover-art">
              <ExampleArt id={example.id} />
            </span>
            <span className="cover-meta">
              <span className="cover-label">{example.label}</span>
              <span className="cover-title">{example.title}</span>
            </span>
          </button>
        ))}
      </fieldset>
      <p className="shelf-note">{PRACTICE_DISCLOSURE}</p>
    </section>
  );
}
