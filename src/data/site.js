// Site-wide settings. Setting "draft" to true asks search engines not to list the site.
export const site = {
  url: 'https://dryehu.com',
  draft: false,
  analytics: 'G-RCXLR1DYJY', // Google Analytics measurement ID; leave empty to turn tracking off
  name: 'Ye Hu',
  description: 'Ye Hu is Professor of Marketing at the C. T. Bauer College of Business, University of Houston. Research, teaching, books, and free marketing videos.',
};

export const email = 'yehu@uh.edu';

export const links = {
  scholar: 'https://scholar.google.com/citations?user=E73N7H0AAAAJ&hl=en',
  orcid: 'https://orcid.org/0000-0003-1213-8501',
  linkedin: 'https://www.linkedin.com/in/yehu4ps/',
  youtube: 'https://www.youtube.com/@yehu4ps',
  github: 'https://github.com/yehugit',
};

const list = (id) => `https://www.youtube.com/playlist?list=${id}`;
export const textbook = 'https://www.amazon.com/dp/B0HQBSD7PY';
export const vibeBook = 'https://link.amazon/B0emuDHpP';
export const playlists = {
  intro: list('PL5jUE3nEkgvW6ZNBFJvv1TFOCBcBJXG6v'),
  analytics: list('PL5jUE3nEkgvVYaz7esB8y5150UDR-HJaw'),
  pricing: list('PL5jUE3nEkgvW2Xwh_x1cKJ_AK5laVAsKN'),
  stories: list('PLDGP009yqwfk'),
};

export const honors = [
  ['2026-2029', 'Fulbright Specialist Roster, US Department of State'],
  ['2025', 'Bauer Research Star'],
  ['2017', 'Highest Teaching Evaluation at the Bauer College of Business, Spring (Pricing Strategy)'],
  ['2016', 'Bauer G.R.E.A.T. Excellence in Teaching Award, best instructor voted by the Woodlands I Global Energy Management Executive MBA class'],
  ['2015-', 'Robinson Fellowship, Bauer College of Business'],
  ['2014', 'Best Paper, American Marketing Association Advanced Research Techniques Forum'],
  ['2013', 'Excellence in Reviewing, Journal of Interactive Marketing'],
  ['2012', 'Lucile and Leroy Melcher Excellence in Research Award, C. T. Bauer College of Business'],
  ['2008', 'Best Paper Award, Journal of Advertising Research'],
  ['2006', 'Research Grant, Purdue Center of International Business Education and Research'],
  ['2005, 2007', 'Krannert Distinguished Teacher, Purdue University, Spring'],
  ['2005', 'Finalist, Paul E. Green Award'],
  ['2003', 'AMA-Sheth Doctoral Consortium Fellow, University of Minnesota'],
];

export const workingPapers = [
  { title: 'Online Shopping Search: Mobile vs. Non-Mobile', authors: ['Jiang Qian', 'Rex Du', 'Ye Hu'],
    pdf: 'https://bauer.uh.edu/yehu/papers/paper-qian-du-hu-2023-mobile-non-mobile-search.pdf', ssrn: 'https://doi.org/10.2139/ssrn.7202359' },
  { title: 'On Testing Moderation Effects in Experiments Using Logistic Regression', authors: ['James D. Hess', 'Ye Hu', 'Edward Blair'],
    pdf: 'https://bauer.uh.edu/yehu/papers/paper-hess-hu-blair-2025-moderation-logistic-regression.pdf', ssrn: 'https://doi.org/10.2139/ssrn.2393725' },
];
