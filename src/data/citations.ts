// Real, verifiable citations used on the Evidence page.

export interface Citation {
  id: string;
  authors: string;
  title: string;
  journal: string;
  year: string;
  volume: string;
  issue?: string;
  pages: string;
  doi: string;
  url: string;
  finding: string;
  whyItMatters: string;
}

export const CITATIONS: Citation[] = [
  {
    id: 'sumner-2014',
    authors: 'Sumner P, Vivian-Griffiths S, Boivin J, et al.',
    title:
      'The association between exaggeration in health related science news and academic press releases: retrospective observational study',
    journal: 'BMJ',
    year: '2014',
    volume: '349',
    pages: 'g7015',
    doi: '10.1136/bmj.g7015',
    url: 'https://doi.org/10.1136/bmj.g7015',
    finding:
      'A retrospective study of 462 press releases from 20 UK universities and 668 linked news stories found that exaggeration in news was associated with exaggeration in the press release. When press releases exaggerated causal claims, 81% of linked news stories also made causal claims that the research did not support, compared with 18% when the press release did not exaggerate.',
    whyItMatters:
      'Overstatement often enters at the summary stage, before a reader ever reaches the paper. Checking one sentence against its source is a practical place to stop the chain.'
  },
  {
    id: 'haber-2018',
    authors:
      'Haber N, Smith ER, Moscoe E, Andrews K, Audy R, Bell W, Brennan AT, Breskin A, Kane J, Karim ME, Kwan S, Shochet T, Windle A, Yamey G, Karnofsky B, Bärnighausen T',
    title:
      'Causal language and strength of inference in academic and media articles shared in social media (CLAIMS): A systematic review',
    journal: 'PLOS ONE',
    year: '2018',
    volume: '13',
    issue: '5',
    pages: 'e0196346',
    doi: '10.1371/journal.pone.0196346',
    url: 'https://doi.org/10.1371/journal.pone.0196346',
    finding:
      'A systematic review of academic and media articles shared on social media found that 34% of academic articles overstated causal language. Media articles were stronger than the academic article in 48% of cases, and 58% of media articles inaccurately reported study features.',
    whyItMatters:
      'Strength of wording is measurable and often changes between the paper, the headline, and the share. A simple gap check makes that change visible.'
  }
];

export const EVIDENCE_LIMITS: string[] = [
  'Overreach reads only the passage you paste. It cannot check the full paper, the statistics behind it, or whether the study is any good.',
  'The engine matches wording cues. Sarcasm, unusual phrasing, and fields with special conventions can confuse it.',
  'A low score means the sentence outruns the passage. It does not mean the sentence is false or that the study is wrong.',
  'The verdict labels describe calibration between one sentence and one passage. They are not a truth score.',
  'The app has no backend and sends no claim text. The hosting provider (Freebuff Sites, behind Cloudflare) may log page views through its own analytics beacon.'
];
