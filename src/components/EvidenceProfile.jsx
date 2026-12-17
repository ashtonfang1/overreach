import { LEVEL_LABELS } from '../engine/lexicon.js';
import { AlertTriangle } from './Icons.jsx';

function speciesText(source) {
  if (source.species === 'human') return 'People';
  if (source.species === 'animal') {
    const label = source.speciesLabel || 'animals';
    return label.charAt(0).toUpperCase() + label.slice(1);
  }
  if (source.species === 'in_vitro') return 'Cells or lab samples';
  return 'Not stated';
}

export default function EvidenceProfile({ audit }) {
  const { source } = audit;
  const facts = [
    { label: 'Study design', value: source.designLabel || 'Not named' },
    { label: 'Sample', value: source.sampleText || 'Not stated in passage' },
    { label: 'Population or species', value: speciesText(source) },
    { label: 'Strongest support', value: `${source.supportLevel}/5 ${LEVEL_LABELS[source.supportLevel]}` }
  ];

  return (
    <section className="card profile-card" aria-labelledby="profile-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">The passage on its own</p>
          <h3 id="profile-title">Evidence profile</h3>
        </div>
      </div>
      <div className="profile-grid">
        {facts.map((fact) => (
          <div className="fact" key={fact.label}>
            <span className="fact-label">{fact.label}</span>
            <span className="fact-value">{fact.value}</span>
          </div>
        ))}
      </div>
      {source.hasNoEffect && (
        <p className="profile-null">
          <AlertTriangle size={16} />
          The passage reports no significant effect or association.
        </p>
      )}
      <div className="profile-caveats">
        <span className="fact-label">Limits named in the passage</span>
        {source.caveats.length > 0 ? (
          source.caveats.map((caveat) => (
            <span className="caveat-chip" key={caveat.key}>
              {caveat.label}
            </span>
          ))
        ) : (
          <span className="muted-text">None named in this passage. That does not mean the study has no limits.</span>
        )}
      </div>
    </section>
  );
}
