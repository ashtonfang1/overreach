import { WorkbenchArt } from '../components/Art.tsx';
import { ArrowRight, LayersIcon, ScaleIcon, SearchCheck, Spark } from '../components/Icons.tsx';
import { EVIDENCE_LIMITS } from '../data/citations.ts';
import { LEVEL_DESCRIPTIONS, LEVEL_LABELS } from '../engine/lexicon.ts';

const LEVEL_EXAMPLES: Record<number, string> = {
  1: 'The survey describes 1,200 students.',
  2: 'X was associated with Y.',
  3: 'X may increase Y.',
  4: 'X causes Y.',
  5: 'X proves Y.'
};

const STEPS = [
  {
    title: 'Read the claim',
    body: 'The engine finds strength cues (causal verbs, cautious causal verbs, certainty words), scope words, population words, numbers, and quoted text. The strongest cue sets the claim level from 1 to 5.'
  },
  {
    title: 'Profile the passage',
    body: 'It looks for the study design, sample size and group, species, finding language, no-effect language, and any caveat the authors admit. The design sets a ceiling, and caveats can lower it.'
  },
  {
    title: 'Compare with rules',
    body: 'Each mismatch becomes an issue with a severity and a plain explanation. A causal verb from a survey is one rule. A jump from mice to people is another. A missing number or quote is a third.'
  },
  {
    title: 'Draft and explain',
    body: 'The rewrite uses templates tied to what the passage actually says: design, sample, species, and careful verbs. Every change lists the words it replaced and the reason. It never invents a statistic.'
  }
];

const STEP_ICONS = [
  <SearchCheck size={24} key="read" />,
  <LayersIcon size={24} key="profile" />,
  <ScaleIcon size={24} key="compare" />,
  <Spark size={24} key="draft" />
];

const RULES = [
  {
    title: 'Design sets the ceiling',
    body: 'Randomized trials and reviews of randomized trials can reach Causes (level 4). Observational studies top out at Associates (level 2), unless cautious prediction is the point. Qualitative work, case reports, commentary, and unclear passages sit at Mentions (level 1).'
  },
  {
    title: 'Association is not causation',
    body: 'Words like associated with, linked to, and correlated with describe a link. Verbs like causes, reduces, prevents, and improves claim cause and effect. A cautious cause is still a cause, so "may cause" is flagged too.'
  },
  {
    title: 'Caveats lower the ceiling',
    body: 'If the passage says it cannot establish cause and effect, support is capped at Associates. Preliminary or small studies are capped at Predicts. An explicit no-effect finding caps support at Mentions and turns a positive claim into Contradicts source.'
  },
  {
    title: 'Species and samples do not stretch',
    body: 'An animal or cell study cannot support a claim about people. A narrow sample cannot support a word like everyone. A general word like people gets narrowed to the group the study enrolled.'
  },
  {
    title: 'Quotes must be exact',
    body: 'Text in quotation marks is matched against the passage. Missing words trigger a high issue. A close paraphrase loses its quotation marks. The rewrite uses a visible placeholder instead of inventing a quote.'
  },
  {
    title: 'Numbers must appear',
    body: 'Numbers and percentages in the claim are compared with numbers in the passage. If one is absent, the rewrite marks it as [number not in passage] so it gets checked against the full paper. The engine never supplies a replacement number.'
  }
];

export default function MethodView() {
  return (
    <div className="static-view">
      <section className="page-hero split-hero" aria-labelledby="method-title">
        <div className="page-art">
          <WorkbenchArt />
        </div>
        <div className="page-hero-copy">
          <span className="chip">Method</span>
          <h1 id="method-title">How Overreach reads a sentence.</h1>
          <p>
            No model, no guessing, no app-side network calls. A small set of transparent rules compares the strength of
            your wording with what the study design in the passage can carry.
          </p>
          <a href="#/calibrate" className="btn btn-primary">
            Try the check <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <section className="panel levels-panel" aria-labelledby="levels-title">
        <div className="panel-head">
          <div>
            <h2 id="levels-title">The strength ladder</h2>
            <p className="panel-sub">Five levels, from a mention to proof</p>
          </div>
        </div>
        <ol className="level-list">
          {[1, 2, 3, 4, 5].map((level) => (
            <li className="level-item" key={level}>
              <span className="level-badge">{level}</span>
              <div className="level-body">
                <h3>
                  {LEVEL_LABELS[level]}
                  <span className="level-example">{LEVEL_EXAMPLES[level]}</span>
                </h3>
                <p>{LEVEL_DESCRIPTIONS[level]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="steps-title">
        <div className="section-heading">
          <h2 id="steps-title">Four steps, all local</h2>
          <p className="panel-sub">From pasted text to a checked draft</p>
        </div>
        <ol className="step-list">
          {STEPS.map((step, index) => (
            <li className="panel step-tile" key={step.title}>
              <span className="step-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="step-icon" aria-hidden="true">
                {STEP_ICONS[index]}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="rules-title">
        <div className="section-heading">
          <h2 id="rules-title">Rules the engine follows</h2>
          <p className="panel-sub">Transparent by design</p>
        </div>
        <div className="rule-grid">
          {RULES.map((rule) => (
            <article className="rule-tile" key={rule.title}>
              <h3>{rule.title}</h3>
              <p>{rule.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel limits-callout" aria-labelledby="method-limits-title">
        <div>
          <h2 id="method-limits-title">What it does not do</h2>
          <ul className="limit-list">
            {EVIDENCE_LIMITS.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>
        <a href="#/calibrate" className="btn btn-primary">
          Try the check <ArrowRight size={18} />
        </a>
      </section>
    </div>
  );
}
