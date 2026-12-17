// Practice examples. All study details are synthetic and written for practice.

import type { Verdict } from '../engine/types.ts';

export interface Example {
  id: string;
  label: string;
  title: string;
  note: string;
  claim: string;
  source: string;
  expectedVerdict: Verdict;
  synthetic: boolean;
}

export const PRACTICE_DISCLOSURE =
  'Practice examples are synthetic passages written to show common calibration problems. They are not real studies.';

export const EXAMPLES: Example[] = [
  {
    id: 'energy-drinks',
    label: 'Causal leap',
    title: 'Energy drinks and anxiety',
    note: 'A cross-sectional survey with a clear limit, paired with a causal claim.',
    claim: 'Energy drinks cause anxiety in teenagers.',
    source:
      'In a cross-sectional survey of 2,140 high school students, researchers found that teenagers who drank at least two energy drinks a day were more likely to report anxiety symptoms than those who drank none. The survey cannot establish cause and effect, and the authors note that sleep habits and caffeine sensitivity were not measured.',
    expectedVerdict: 'Overreach',
    synthetic: true
  },
  {
    id: 'coffee-headaches',
    label: 'Hedged causal',
    title: 'Coffee and headaches',
    note: 'A cautious causal verb is still causal. The design can only show a link.',
    claim: 'Coffee may cause headaches in adults.',
    source:
      'In a cross-sectional survey of 900 adults, researchers found that adults who drank three or more cups of coffee a day were more likely to report frequent headaches than those who drank less. The authors note that the survey cannot establish causation.',
    expectedVerdict: 'Needs hedging',
    synthetic: true
  },
  {
    id: 'mice-to-humans',
    label: 'Species leap',
    title: 'Mice are not people',
    note: 'A mouse study with a result about humans.',
    claim: 'A new drug reverses memory loss in humans.',
    source:
      'In a study of 24 mice, researchers found that a new drug reversed memory loss in mice with brain plaques. The authors caution that the findings may not generalize to humans.',
    expectedVerdict: 'Overreach',
    synthetic: true
  },
  {
    id: 'quote-check',
    label: 'Quote check',
    title: 'Exact quote, strong trial',
    note: 'A randomized trial with an exact quote and matching number. The wording fits.',
    claim:
      'A randomized trial of 480 adults found that the reminder program "reduced missed appointments by 18%" compared with usual care.',
    source:
      'In a randomized controlled trial of 480 adults, a text-message reminder program reduced missed appointments by 18% compared with usual care. Researchers randomly assigned participants to the reminder program or to usual care.',
    expectedVerdict: 'Supported',
    synthetic: true
  },
  {
    id: 'faithful-link',
    label: 'Faithful link',
    title: 'An accurate association',
    note: 'The claim uses cautious association wording that matches a survey with a caveat.',
    claim: 'Heavy social media use was associated with shorter sleep among 1,200 college students.',
    source:
      'In a cross-sectional survey of 1,200 college students, heavy social media use was associated with 35 minutes less sleep per night, on average. The authors note that the survey cannot establish causation.',
    expectedVerdict: 'Supported with limits',
    synthetic: true
  }
];

export function getExample(id: string): Example | null {
  return EXAMPLES.find((example) => example.id === id) || null;
}
