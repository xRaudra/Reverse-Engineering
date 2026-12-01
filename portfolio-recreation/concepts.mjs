import { readFileSync } from 'node:fs';
const writing = JSON.parse(readFileSync(new URL('./reference-content.json', import.meta.url), 'utf8')).concepts;

const concepts = [
  {
    route: 'amazon-quick-delegation', prototype: 'amazon-quick-delegation/prototype',
    name: 'Amazon Quick', accent: 'violet', title: ['Let Quick do the work.', 'Keep the important decisions.'],
    role: 'Discovery research, problem framing, conversational and interaction design, React prototype',
    tools: 'React, Next.js, TypeScript',
    summary: 'What should a person see when they come back to delegated work? This concept explores the approvals and handoffs that matter in an assistant’s progress.',
    steps: [
      ['Set the limits','Prepare the operating update from the report. Keep customer information out and share only with the internal team.'],
      ['Hold a file','The report includes a customer export. Leave that file out of the attached material.'],
      ['Audience changes','An external recipient was added. Hold publication until the recipient list has been reviewed.'],
      ['Correct a figure','Review the source figure, then apply the correction to the draft.'],
      ['See the outcome','See what changed, which actions were held, and what still needs approval.'],
    ],
  },
  {
    route: 'publix-the-trip', prototype: 'publix-prototype/index',
    name: 'Publix', accent: 'green', title: ['A familiar shopping list.', 'A clearer next stop.'],
    role: 'Public research, product framing, interaction design, coded prototype',
    tools: 'HTML, CSS, JavaScript',
    summary: 'The existing shopping list sorts by aisle. The concept explores how a shopper can find a useful next stop and recover when their route changes.',
    steps: [
      ['Start with your list','Choose the entrance nearest to you and review the items for this trip.'],
      ['Focus on a stop','Collect what is available and defer items you will revisit.'],
      ['Choose another stop','Keep the items already collected when you change your route.'],
    ],
  },
  {
    route: 'indeed-match-check', prototype: 'indeed-match-check-prototype/index',
    name: 'Indeed', accent: 'blue', title: ['Before a hiring rule removes someone,','show who it removes.'],
    role: 'Product design and front-end build',
    tools: 'React, Next.js, TypeScript',
    summary: 'A job description and screening criteria can diverge. The sample workflow shows the effect of a changed rule before it is saved.',
    steps: [
      ['Edit the rule','Change the experience threshold in this fictional job listing.'],
      ['Review the effect','Compare the rule with the description and see how it affects the sample applicants.'],
      ['Resolve and save','Choose whether to align the description, keep the rule preferred, or confirm the required rule.'],
    ],
  },
  {
    route: 'mate-campaign-preflight', prototype: 'mate-prototype/index',
    name: 'Mate', accent: 'slate', title: ['I found one decision','worth slowing down.'],
    role: 'Product design and front-end build',
    tools: 'Figma, React, Next.js, TypeScript',
    summary: 'A campaign can overlap with an existing customer journey. The concept brings coverage and unresolved journeys into the review before approval.',
    steps: [
      ['Review coverage','Review the sample audience and the journeys that might overlap.'],
      ['Resolve the open journey','Choose how to handle the audience segment with unconfirmed coverage.'],
      ['Approve the campaign','Review the decision and confirm the simulated approval.'],
    ],
  },
];

function prototypeHref(concept) {
  return '/' + concept.prototype + (concept.prototype.endsWith('/index') ? '.html' : '');
}

function prototype(concept, full = false) {
  return `<section class="concept-demo ${concept.accent}" id="prototype" data-concept="${concept.accent}">
    <div class="concept-demo-heading"><div><p>Interactive concept · sample data</p><h2>${concept.name} prototype</h2></div><a href="${full ? '/' + concept.route : prototypeHref(concept)}">${full ? 'Back to the case study' : 'Open full screen ↗'}</a></div>
    <ol class="concept-steps">${concept.steps.map(([title], index) => `<li><button data-concept-step="${index}" aria-pressed="${index === 0}">${String(index + 1).padStart(2,'0')}　${title}</button></li>`).join('')}</ol>
    ${concept.steps.map(([title,copy], index) => `<article class="concept-panel" data-concept-panel ${index === 0 ? '' : 'hidden'}><h3>${title}</h3><p>${copy}</p>${prototypeControls(concept.accent,index)}</article>`).join('')}
    <div class="concept-buttons"><button class="pill" data-concept-prev disabled>← Previous</button><button class="pill primary" data-concept-next>Next →</button></div>
  </section>`;
}

function prototypeControls(accent, step) {
  if (accent === 'green') {
    const stops = [['Entrance','Produce entrance','Main entrance'], ['Items','Apples','Milk','Oats','Bread'], ['Next stop','Produce','Bakery','Dairy']];
    return `<fieldset><legend>${stops[step][0]}</legend>${stops[step].slice(1).map(label => `<label><input type="${step === 1 ? 'checkbox' : 'radio'}" name="stop-${step}"> ${label}</label>`).join('')}</fieldset>`;
  }
  if (accent === 'blue') {
    if (step === 0) return '<label class="concept-select">Minimum years of experience <select data-threshold><option>2</option><option>3</option><option>5</option></select></label>';
    if (step === 1) return '<p class="concept-note" data-impact>2 years required · 128 sample applicants eligible.</p>';
    return '<label class="concept-select">Apply as <select><option>Preferred</option><option>Required</option></select></label>';
  }
  if (accent === 'slate' && step === 1) return '<fieldset><legend>Unconfirmed journey</legend><label><input type="radio" name="overlap" checked> Hold the overlapping segment</label><label><input type="radio" name="overlap"> Include the segment</label></fieldset>';
  return '<label class="concept-check"><input type="checkbox"> Mark reviewed</label>';
}

const conceptLogos = {
  violet: '/media/logos/amazon-quick-logo.svg',
  green: '/media/logos/publix-wordmark.svg',
  blue: '/media/images/indeed-match-check/indeed-logo.svg',
  slate: '/media/logos/mate-wordmark.svg',
};
function conceptMedia(concept) {
  if (concept.accent !== 'green') return '';
  return `<figure class="reference-figure"><img src="/media/images/publix-the-trip/customer-journey.png" alt="Customer journey map" loading="lazy">${['attention','control','recovery'].map(name => `<video src="/media/images/publix-the-trip-v3/${name}-loop.mp4" aria-label="${name} prototype demo" controls playsinline preload="metadata"></video>`).join('')}</figure>`;
}
function conceptPage(concept) {
  return `<header class="concept-header"><a href="/">Rd.</a><nav><a href="/work">Work</a><a href="/resume">Resume</a></nav></header>
    <main class="concept-page"><div class="concept-intro"><p>Independent concept by Dinesh Revunuru · Unaffiliated with ${concept.name}</p><img class="concept-name concept-mark ${concept.accent}" src="${conceptLogos[concept.accent]}" alt="${concept.name}">
    <h1>${concept.title.join('<br>')}</h1>
    <div class="concept-meta"><div><b>What I did</b><p>${concept.role}</p></div><div><b>Built with</b><p>${concept.tools}</p></div><div><b>Quick link</b><p><a href="#prototype">Interactive prototype</a></p></div></div></div>
    ${prototype(concept)}<div class="concept-copy reference-section">${writing[concept.route].join('')}${conceptMedia(concept)}</div></main>
    <footer class="small-footer"><a href="/agents">For agents</a> · Independent recreation · Unaffiliated with ${concept.name}</footer>`;
}

export const conceptRoutes = Object.fromEntries(concepts.flatMap(concept => [
  [concept.route, { title: concept.name + ' — Independent concept study', render: () => conceptPage(concept), standalone: true }],
  [concept.prototype, { title: concept.name + ' — Interactive concept', render: () => `<main class="full-prototype"><h1 class="visually-hidden">${concept.name} interactive concept</h1>${prototype(concept,true)}</main>`, standalone: true }],
]));
