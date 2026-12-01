import { readFileSync } from 'node:fs';
import { conceptRoutes } from './concepts.mjs';
import { agentsPage, demoPage, loremPage } from './auxiliary.mjs';
import { artwork } from './art.mjs';
import { projects } from './projects.mjs';

const reference = JSON.parse(readFileSync(new URL('./reference-content.json', import.meta.url), 'utf8'));
const escapeAttribute = (value) => value.replace(/[&"<>]/g, char => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' })[char]);
function photo(src, alt = '', className = '') {
  return `<img class="${className}" src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}" loading="lazy" decoding="async">`;
}

const linkedIn = 'https://www.linkedin.com/in/dinesh-revunuru/';
const resume = 'https://drive.google.com/file/d/1q-3PVLEd53O4HyJSeXAfk6OX-iIfHAIe/view';
const email = 'dineshrevunuru@gmail.com';
const external = ' target="_blank" rel="noopener noreferrer"';
const identity = '<a class="identity" href="/"><strong>Dinesh Revunuru</strong><span>Sr. Product Designer</span></a>';

function header(route) {
  const nav = (url, text) => `<a href="/${url}"${route === url ? ' aria-current="page"' : ''}>${text}</a>`;
  return `<header class="site-header">${identity}<nav aria-label="Main navigation">${nav('work', 'Work')}${nav('about', 'About')}<a class="social" href="${linkedIn}" aria-label="LinkedIn"${external}><b>in</b></a></nav></header>`;
}

function contacts() {
  return `<div class="actions"><a class="pill primary" href="mailto:${email}">${email}</a><a class="pill" href="${linkedIn}"${external}>LinkedIn ↗</a><a class="pill" href="${resume}"${external}>Resume ♧</a></div>`;
}

function contact(homepage = false) {
  const text = homepage
    ? 'If you are thinking about hiring<br class="contact-break"> me or would like to discuss<br class="contact-break"> a project, get in touch.'
    : 'If you are thinking about hiring me or would like to discuss a project, get in touch.';
  return `<section class="contact"><h2>${text}</h2>${contacts()}</section>`;
}

function footer(large = false) {
  const credit = 'Independent portfolio recreation';
  if (!large) return `<footer class="small-footer">${credit}</footer>`;
  return `<footer class="large-footer"><p class="footer-credit">${credit}</p><p class="footer-wordmark" aria-hidden="true">${Array.from('Designerrr', (letter, index) => `<b${index >= 7 ? ' class="loose"' : ''}>${letter}</b>`).join('')}</p></footer>`;
}

const testimonials = [
  ['Within three months we have seen our users spending more time on our app.', 'Mamta Dalmiya', 'Founder & CEO of a professional networking platform'],
  ['With his background in engineering and his passion for design, Dinesh understands and makes the work go smooth when working in cross functional teams.', 'Rohith Dhanala', 'CEO, Design Director'],
  ['I really feel like Dinesh is part of our team.', 'Anusha Kannan', 'Project Manager'],
];
const skills = [
  ['Tools I use', 'tools'], ['UX & research', 'chart'], ['Interaction & prototyping', 'health'],
  ['AI & conversation', 'chat'], ['Design systems', 'design'], ['Code', 'appointment'],
];
const wall = ['phones','health','metrics','shop','service','portal','health','chat','service','phones','jira'];

const toolLogos = [
  ['Figma','figma-color'], ['Claude','claude'], ['Cursor','cursor'],
  ['ChatGPT','chatgpt'], ['Framer','framer'], ['Gemini','googlegemini'],
  ['Miro','miro'], ['NotebookLM','notebooklm'],
];
function toolImage([name, file]) {
  return photo(`/media/sketches/tools/${file}.svg`,name,'tool-icon');
}
function skillScene(type) {
  if (type === 'tools') return `<div class="tool-fan reference-tool-fan">${[[0,3,4],[1,5,6],[2,7]].map(indices => indices.map(index => toolLogos[index])).map(group => `<span>${group.map(toolImage).join('')}</span>`).join('')}</div>`;

  if (type === 'chart') return `<div class="research-cycle">${reference.charts.map(({src,alt}) => photo(src,alt,'reference-chart')).join('')}</div>`;
  if (type === 'chat') return `<div class="chat-window skill-chat"><div class="chat-head">${photo('/media/sketches/work/hss-tara.jpg','','chat-avatar')}<div>Tara <small>AI booking assistant</small></div></div><div class="skill-chat-thread">
    <p class="skill-chat-user">I’d like to book a consultation.</p>
    <div class="skill-chat-typing" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="skill-chat-services"><p>I can help you choose a service.</p><span>Free Consultation</span><span>Hair System Service</span><span>Hair System Service + Color</span></div>
    <div class="skill-chat-calendar"><p>Pick a day and time that works for you.</p><strong>August 2027</strong><div>9　10　11　12　13</div><span>10:30 AM　　1:00 PM</span></div>
  </div></div>`;
  if (type === 'health') return `<div class="prototype-pan">${artwork(type)}<span class="prototype-pointer">➤</span></div>`;
  if (type === 'appointment') return `<div class="code-preview">${artwork(type)}<span class="code-build">✓ Build complete</span></div>`;
  if (type === 'design') return `<div class="component-cycle">${artwork(type)}<div class="component-variants"><small>◇ Button · variants</small><div><b>Primary</b><b>Secondary</b><b>Disabled</b></div><small>◇ Tokens</small><div><i></i><i></i><i></i><i></i></div></div></div>`;
  return artwork(type);
}

function home() {
  const hero = `<div class="hero-content"><h1 data-measure="H1"><span>Designed.</span><span>Built.</span></h1><p data-measure="BODY">I’m Dinesh. I build what I design, so nothing gets lost between the design file and the live page.</p><div class="actions"><a class="pill primary" href="#work" data-measure="BUTTON 01">See the work</a><a class="pill" href="/about" data-measure="BUTTON 02">About <span aria-hidden="true">→</span></a></div></div>`;
  return `<div class="hero" data-hero>
    ${header('')}${hero}
    <div class="design-overlay" aria-hidden="true"><div class="design-grid"></div><div class="ruler ruler-x"></div><div class="ruler ruler-y"></div><div class="measurements"></div><div class="inspect-guides"></div><span class="dimensions"></span></div>
    <div class="divider" aria-hidden="true"></div>
    <div class="intro-sheet" aria-hidden="true" inert><div class="intro-columns">${Array.from({ length: 12 }, (_, i) => `<i style="--column:${i}"></i>`).join('')}</div><div class="intro-ink"></div><div class="intro-boxes"></div><div class="intro-dimensions"></div><div class="intro-pointer"><svg viewBox="0 0 16 22" aria-hidden="true"><path d="M2 1.5 14 13h-5l2.3 5.6-2.7 1.1L6.4 14 2 18z" fill="#fff" stroke="#7b7b7b" stroke-width="1.2" stroke-linejoin="round"/></svg><b>Dinesh</b></div><small class="intro-caption"></small><div class="intro-edge"></div></div>
    <div class="hero-controls"><button data-side="design">Design file</button><button data-inspect aria-pressed="false">Click to inspect</button><button data-side="live">Live page</button></div>
    <aside class="inspect-panel" aria-label="Design inspector" inert>
      <div class="inspect-title"><span data-inspect-icon aria-hidden="true">#</span><div><strong data-inspect-name>Home</strong><small data-inspect-context>Frame · Page 1</small></div><button data-inspect-step="-1" aria-label="Previous layer">‹</button><button data-inspect-step="1" aria-label="Next layer">›</button><button data-inspect-close aria-label="Close inspector">−</button></div>
      <p>This page, as its design file. Pick a layer on the canvas. Click a value to copy it.</p>
      <div class="inspect-details"><strong>Layout</strong><div class="inspect-box-model"><small data-inspect-spacing>Margin</small><span data-margin="top"></span><span data-margin="left"></span><button class="inspect-size" data-inspect-size data-inspect-value></button><span data-margin="right"></span><span data-margin="bottom"></span></div><div class="inspect-values" data-inspect-position></div><small data-inspect-grid></small></div>
      <div class="inspect-details" data-typography hidden><strong>Typography</strong><div class="inspect-type"><span>Ag</span><p data-inspect-font></p></div><div class="inspect-values" data-inspect-type-values></div><p class="inspect-sample" data-inspect-sample></p></div>
      <div class="inspect-details"><strong>Colors</strong><div class="inspect-color"><i data-inspect-swatch></i><small data-inspect-color-label></small><button data-inspect-color data-inspect-value></button><small data-inspect-opacity></small></div></div>
      <div class="inspect-details"><div class="inspect-code-bar"><div><button data-inspect-language="css" aria-pressed="true">CSS</button><button data-inspect-language="tailwind" aria-pressed="false">Tailwind</button></div><button data-inspect-copy>Copy</button></div><pre data-inspect-code></pre><span class="visually-hidden" role="status" data-inspect-status></span></div>
    </aside>
    <input class="split-input" type="range" min="0" max="100" value="50" aria-label="Design file and live page comparison">
  </div><main class="home-main">
    <section class="teams"><p>Teams I’ve designed for</p><div class="teams-row">${reference.logos.map(({src,alt}) => photo(src,alt,'team-logo')).join('')}</div></section>
    <section class="selected" id="work"><div class="section-head bound"><h2>Selected work.</h2><a class="pill primary" href="/work">See all →</a></div>
      <div class="wall" tabindex="0" aria-label="Scrollable work gallery"><div class="wall-track">${[0, 1].map(i => `<div class="wall-group" ${i ? 'aria-hidden="true"' : ''}>${wall.map((type,index) => `<figure class="wall-item ${type}"><div class="wall-clip">${reference.wall[index] ? photo(reference.wall[index].src, i ? '' : reference.wall[index].alt, 'wall-image') : artwork(type)}</div>${type === 'metrics' ? '<figcaption>Figures and names changed</figcaption>' : ''}</figure>`).join('')}</div>`).join('')}</div></div>
      <button class="motion pill" data-motion aria-pressed="false">Ⅱ <span>Pause motion</span></button>
    </section>
    <section class="skills bound"><h2>Skills and tools.</h2><div class="skills-grid">${skills.map(([title,type]) => `<article class="skill" data-skill="${type}"><h3>${title}</h3><div class="skill-art">${skillScene(type)}</div></article>`).join('')}</div></section>
    <section class="testimonials bound"><h2>What people say.</h2><div>${testimonials.map(([quote, name, position]) => `<figure><blockquote>“${quote}”</blockquote><figcaption>${name}<small>${position}</small></figcaption></figure>`).join('')}</div></section>
    ${contact(true)}</main>${footer(true)}`;
}

const projectMarks = {
  'hss-app': '/media/sketches/work/hss-app/app-icon.webp',
  hss: '/media/sketches/work/hss-app/app-icon.webp',
  microsoft: '/media/sketches/logos/microsoft-mark.svg',
  'amn-healthcare': '/media/sketches/work/amn-mark.png',
  '3-stripes': '/media/sketches/work/stripes/three-stripes.png',
  adani: '/media/sketches/marks/adani.png',
  neuron7: '/media/sketches/logos/neuron7.svg',
  uniquefit: '/media/sketches/logos/uniquefit.png',
};
const previewVideos = {
  hss: '/media/case-studies/hss/service-questions.mp4',
  uniquefit: '/media/case-studies/uniquefit/videos/customization-dashboard-mobile-card.mp4',
};
function workPreview(project) {
  if (project.id === 'hss-app') return `<div class="work-phone-strip">${reference.workPhones.filter(Boolean).map(src => photo(src,'','project-phone')).join('')}</div>`;
  const src = reference.projectImages[project.id];
  const video = previewVideos[project.id];
  if (project.id === 'hss') return `<div class="work-chat-preview">${photo('/media/sketches/work/hss-tara.jpg','','chat-avatar')}<video class="reference-work reference-phone" src="${video}" muted loop playsinline preload="none" aria-label="${escapeAttribute(project.subtitle)}"></video></div>`;
  if (video) return `<video class="reference-work reference-phone" src="${video}"${src ? ` poster="${src}"` : ''} muted loop playsinline preload="none" aria-label="${escapeAttribute(project.subtitle)}"></video>`;
  if (project.id === 'microsoft') return `<div class="work-preview-pair">${photo(src,project.subtitle)}${photo('/media/sketches/work/wall/microsoft-request-help.webp','Surface request form')}</div>`;
  if (project.id === 'amn-healthcare') return `<div class="work-amn-preview">${photo(src,project.subtitle,'reference-work reference-phone')}<div class="work-amn-scenes">${[
    ['amn-bg-nurse.jpg','Passport welcome screen photo'], ['amn-jane.webp','Profile portrait'],
    ['amn-job-1.webp','Job listing'], ['amn-job-2.webp','Job listing'], ['amn-upload.jpg','Credential upload preview'],
  ].map(([file,alt]) => photo('/media/sketches/work/amn/'+file,alt)).join('')}</div></div>`;
  if (project.id === '3-stripes') return photo('/media/sketches/work/stripes/jira-backlog.webp',project.subtitle,'reference-work');
  if (src) return photo(src,project.subtitle,`reference-work${['amn-healthcare','neuron7'].includes(project.id) ? ' reference-phone' : ''}`);
  return artwork(project.art);
}

function work() {
  return `<main class="work-index"><h1>Work.</h1><ul class="projects">${projects.map((p) => `
    <li class="project">
      <a class="project-link" href="/${p.id}-case-study" aria-label="${p.name}, ${p.subtitle}">
        <div class="project-art ${p.art}"><span class="badge">${p.badge}</span><div class="project-scene">${workPreview(p)}</div></div>
        <div class="project-caption"><span class="monogram project-mark">${photo(projectMarks[p.id])}</span><div><h2>${p.name}</h2><p>${p.subtitle}</p></div>${p.locked ? '<span class="on-request">On request</span>' : ''}</div>
      </a>
      ${['phones','chat','health','jira','fashion'].includes(p.art) ? '<button class="scene-toggle" aria-label="Pause preview motion" aria-pressed="false">Ⅱ</button>' : ''}
    </li>`).join('')}</ul><section class="work-end"><h2>Get in touch.</h2>${contacts()}</section></main>${footer()}`;
}

const experience = [
  ['HS','Hair System Salons', ['Founding Product Designer','Sep 2026 to present'], ['AI Product Designer','Apr 2026 to Sep 2026']],
  ['N','Neudesic (an IBM Company)', ['User Experience Designer','May 2022 to Jul 2024']],
  ['M','Maxc Design Studio', ['Founder, Lead UX Designer','May 2021 to Apr 2022'], ['Founder, User Experience Designer','Nov 2019 to Apr 2021']],
  ['Rd.','Freelance', ['UX/UI Designer','Aug 2017 to Oct 2019']],
];
const education = [
  ['MS, Human-Computer Interaction','DePaul University, Chicago · 2024 to 2026'],
  ['B.Tech, Computer Science & Engineering','Acharya Nagarjuna University, India · 2016 to 2020'],
];
const certifications = [
  ['Human-Computer Interaction','Top 10% of course takers · IxDF'],
  ['Gestalt Principles and Visual Design','Top 10% of course takers · IxDF'],
  ['Data Visualization for Dashboards','Top 10% of course takers · IxDF'],
  ['Enterprise Design Thinking Practitioner','Certified course · IBM'],
];
const aboutMarks = {
  'Hair System Salons': '/media/sketches/marks/hss.svg',
  'Neudesic (an IBM Company)': '/media/sketches/marks/neudesic.png',
  'Maxc Design Studio': '/media/sketches/marks/maxc.svg',
  'DePaul University': '/media/sketches/marks/depaul.svg',
  'Acharya Nagarjuna University': '/media/sketches/marks/anu.png',
};

function about() {
  const pairs = (heading, rows) => `<section><h2>${heading}</h2><div class="about-pairs">${rows.map(([name, detail]) => `<div class="about-record">${photo(Object.entries(aboutMarks).find(([key]) => detail.startsWith(key))?.[1] || (detail.includes('IBM') ? '/media/certifications/ibm.png' : '/media/certifications/idf.jpg'),'','about-mark')}<div><strong>${name}</strong><span>${detail}</span></div></div>`).join('')}</div></section>`;
  const tags = (title, items) => `<h3>${title}</h3><ul class="tags">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
  return `<main class="about-page">
    <div class="about-intro">${photo('/media/hero/dinesh-about.webp','Dinesh Revunuru','avatar')}<h1>Hi, I’m Dinesh</h1>
    <p>I’m a product designer with 7+ years of experience and a background in computer science and HCI. I’m a self-driven, strategic designer who leverages attention to detail and a focus on business results to craft products across tech, healthcare, and e-commerce.</p>
    <p>At Hair System Salons, I lead design and development for the booking platform, the iOS app, and an AI booking assistant, turning complex problems into products that are simple to use and built to scale. On the side, I design, build, and ship my own products.</p>
    <div class="actions"><a class="pill primary" href="${resume}"${external}><span aria-hidden="true">▤</span> Resume</a><a class="pill" href="mailto:${email}"><span aria-hidden="true">✉︎</span> Email</a><a class="pill circle" href="${linkedIn}" aria-label="LinkedIn"${external}>in</a><a class="pill circle" href="https://github.com/dineshrevunuru" aria-label="GitHub"${external}>◆</a></div></div>
    <section><h2>Experience</h2><div class="experience">${experience.map(([symbol, company, ...roles]) => `<article>${aboutMarks[company] ? photo(aboutMarks[company],'','about-mark') : `<b class="monogram">${symbol}</b>`}<div><h3>${company}</h3>${roles.map(([role,date]) => `<p>${role}<span>${date}</span></p>`).join('')}</div></article>`).join('')}</div></section>
    ${pairs('Education',education)}${pairs('Certifications',certifications)}
    <section><h2>Skills &amp; tools</h2>
    ${tags('Design', ['Product &amp; interaction design','Prototyping','Design systems','Visual design','Accessibility','Information architecture','User flows &amp; wireframing','User research &amp; synthesis','Usability testing','Journey mapping','Conversational &amp; AI design','Storytelling &amp; presenting','Metrics &amp; A/B testing','Product strategy'])}
    ${tags('Code', ['Prototypes in code','HTML, CSS &amp; React','LLMs, AI agents &amp; evaluations'])}
    <h3>Tools</h3><div class="about-tool-logos">${[0,3,1,2,6].map(index => toolImage(toolLogos[index])).join('')}</div></section>
  </main>${footer()}`;
}

function study(p) {
  const content = reference.studies[p.id];
  const article = content?.body.length ? content.body.join('') : (p.sections || []).map(([heading, copy, art]) => `<section class="study-section"><div class="study-text"><h2>${heading}</h2><p>${copy}</p></div>${art ? `<figure class="study-art ${art}">${artwork(art)}</figure>` : ''}</section>`).join('');
  const meta = [['Client', p.client || p.name], ['Year',p.year], ['Role',p.role],['Status',p.status],['Scale',p.scale],['Outcome',p.outcome]];
  const appStore = p.id === 'hss-app' ? '<a class="pill primary" href="https://apps.apple.com/us/app/hair-system-salons/id6803756152" target="_blank" rel="noopener noreferrer">View on the App Store　↗</a>' : '';
  const studyLinks = p.id === 'hss'
    ? '<div class="actions"><a class="pill primary" href="/hss-demo">Try the assistant</a><a class="pill" href="https://www.hairsystemsalons.com" target="_blank" rel="noopener noreferrer">See it on the live site ↗</a></div>'
    : p.id === 'amn-healthcare'
      ? '<div class="actions"><a class="pill" href="https://apps.apple.com/us/app/amn-passport-healthcare-jobs/id1476101853" target="_blank" rel="noopener noreferrer">Passport on the App Store ↗</a><a class="pill" href="https://www.amnhealthcare.com/technology/workforce/vendor-management-systems/" target="_blank" rel="noopener noreferrer">ShiftWise Flex ↗</a></div>'
      : '';
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const opening = p.id === 'uniquefit'
    ? `<section class="fashion-open"><h1>${p.title}</h1><div><article><h2>Project overview</h2><p>${p.intro[0]}</p><h2>Client</h2>${photo('/media/case-studies/uniquefit/client-logo.png','Unique Fit','fashion-mark')}</article><article><h2>My role</h2><strong>${p.role}</strong><p>User research, information architecture, wireframing, visual design and usability testing.</p></article><article><h2>Duration</h2><p>${p.year}</p></article></div></section>`
    : `<section class="study-open"><dl>${meta.filter(([,v]) => v).map(([key,value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl><div><h1>${p.title}</h1>${content?.intro?.length ? content.intro.join('') : p.intro.map(text => `<p>${text}</p>`).join('')}${appStore}${studyLinks}</div></section>`;
  const extraPreview = p.id === '3-stripes'
    ? `<figure class="reference-figure">${photo('/media/sketches/work/stripes/jira-backlog.webp','Jira backlog used in the project')}</figure>`
    : '';
  const pauseChat = p.id === 'hss' ? '<button class="motion pill study-motion" data-study-motion aria-pressed="false">Ⅱ Pause motion</button>' : '';
  const figure = p.id === 'hss'
    ? '<figure class="study-art chat"><video src="/media/case-studies/hss/booking-flow.mp4" poster="/media/sketches/work/posters/hss-booking-flow-at.jpg" controls playsinline preload="none" aria-label="Booking flow"></video></figure>'
    : `<figure class="study-art ${p.art}">${artwork(p.art)}</figure>`;
  const locked = `<section class="locked ${p.art}"><div class="locked-art" aria-hidden="true">${artwork(p.art)}</div><form data-lock><span class="lock-label">LOCKED</span><h2>This case study is locked</h2><p>It is here for hiring teams, with a password shared on request.</p><label for="study-password">Password</label><div class="lock-field"><input id="study-password" type="password" required autocomplete="off"><button class="pill primary" type="submit">Unlock</button></div><p class="lock-message" role="status"></p><a href="mailto:${email}?subject=${encodeURIComponent('Password for the ' + p.name + ' case study')}">Ask for the password</a></form></section>`;
  return `<main class="case-study" data-study="${p.id}">${opening}${p.locked ? article + locked : (content?.hasHero ? '' : figure) + pauseChat + article + extraPreview}<nav class="study-nav" aria-label="Case study navigation"><a class="pill primary" href="/${next.id}-case-study">Next: ${next.name} →</a><a class="pill" href="/work">All work</a></nav>${contact()}</main>${footer()}`;
}

export const routes = {
  '': { title: 'Dinesh Revunuru — Independent portfolio study', render: home },
  work: { title: 'Work — Portfolio study', render: work },
  ...conceptRoutes,
  lorem: { title: 'Lorem — Portfolio conversation demo', render: loremPage, standalone: true },
  agents: { title: 'Portfolio dossier — Independent recreation', render: agentsPage, standalone: true },
  'hss-demo': { title: 'Tara — Sandbox demo', render: demoPage, standalone: true },
  about: { title: 'About — Portfolio study', render: about },
  ...Object.fromEntries(projects.map(p => [`${p.id}-case-study`, { title: `${p.name} — Portfolio study`, render: () => study(p) }])),
};

export function renderPage(route, page) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${page.title}</title><link rel="icon" href="/media/icon.png"><link rel="apple-touch-icon" href="/media/apple-icon.png"><link rel="preload" href="/media/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/styles.css"><script src="/interactions.js" defer></script></head><body>${route && !page.standalone ? header(route) : ''}${page.render()}</body></html>\n`;
}
