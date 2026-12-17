import { LEVEL_LABELS } from '../engine/lexicon.ts';
import type { AuditResult } from '../engine/types.ts';
import { AlertTriangle, FlaskIcon, Gauge, LayersIcon, Users } from './Icons.tsx';

function speciesText(source: AuditResult['source']): string {
  if (source.species === 'human') return 'People';
  if (source.species === 'animal') {
    const label = source.speciesLabel || 'animals';
    return label.charAt(0).toUpperCase() + label.slice(1);
  }
  if (source.species === 'in_vitro') return 'Cells or lab samples';
  return 'Not stated';
}

export default function EvidenceProfile({ audit }: { audit: AuditResult }) {
  const { source } = audit;
  const facts = [
    { label: 'Study design', value: source.designLabel || 'Not named', icon: <LayersIcon size={20} /> },
    { label: 'Sample', value: source.sampleText || 'Not stated in passage', icon: <Users size={20} /> },
    { label: 'Population or species', value: speciesText(source), icon: <FlaskIcon size={20} /> },
    {
      label: 'Strongest support',
      value: `${source.supportLevel}/5 ${LEVEL_LABELS[source.supportLevel]}`,
      icon: <Gauge size={20} />
    }
  ];

  return (
    <section className="panel profile-panel" aria-labelledby="profile-title">
      <div className="panel-head">
        <div>
          <h3 id="profile-title">Evidence profile</h3>
          <p className="panel-sub">The passage on its own</p>
        </div>
      </div>
      <div className="profile-grid">
        {facts.map((fact) => (
          <div className="fact" key={fact.label}>
            <span className="fact-icon" aria-hidden="true">
              {fact.icon}
            </span>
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
