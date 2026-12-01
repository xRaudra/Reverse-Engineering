const demoChoices = ['Book appointment', 'My bookings', 'Our services', 'Hours &amp; location', 'Contact us'];

export function demoPage() {
  return `<main class="demo-page"><h1 class="visually-hidden">Tara sandbox demo</h1>
    <a class="demo-back" href="/hss-case-study">←　Back to the case study</a>
    <div class="demo-chat" data-demo>
      <div class="demo-head"><span class="demo-avatar" aria-hidden="true">T</span><div><strong>Tara</strong><small>AI booking assistant</small></div><button data-demo-login>Log in</button><button data-demo-close aria-label="Close chat">×</button></div>
      <div class="demo-log" role="log" aria-live="polite">
        <p class="bubble">Hi, I'm Tara. I can help you book an appointment, or answer questions about the studio. What would you like to do?</p>
        <div class="demo-choices">${demoChoices.map(choice => `<button>${choice}</button>`).join('')}</div>
      </div>
      <form class="demo-compose"><input aria-label="Ask Tara a question" placeholder="Ask a question…" maxlength="500" required><button aria-label="Send message" disabled>➤</button></form>
      <button class="demo-reopen pill primary" hidden>Open chat</button>
    </div>
    <p class="demo-note"><strong>Demo mode:</strong> This independent study shows a sample booking flow. It does not send messages or make appointments.</p>
  </main>`;
}

const dossier = [
  ['about.md','Who he is','Dinesh Reddy Revunuru — Senior Product Designer, Chicago, IL.\nMS Human-Computer Interaction, DePaul University.\nHis work spans research, product design, design systems and front-end implementation.'],
  ['strengths.md','What he is good at, with the proof','The public case studies cover conversational products, service workflows, mobile booking, manufacturing analytics and enterprise knowledge tools.'],
  ['fit.md','Where he is the strongest hire','AI product design and design engineering. Conversational products, operational tools and hands-on prototyping.'],
  ['headline-work.md','The work he is best known for','The Hair System Salons engagement covered an assistant, an iOS app and work on the booking system. Read the <a href="/hss-case-study">assistant case study</a> and <a href="/hss-app-case-study">iOS case study</a>.'],
  ['caveats.md','Limits of the record','The assistant hands off to the booking form for confirmation. The enterprise case studies describe design and prototyping work.'],
  ['earlier-work.md','Earlier work','Neudesic between 2022 and 2024, and Maxc Design Studio before that.'],
  ['independent-concepts.md','Independent concepts','<a href="/amazon-quick-delegation">Amazon Quick</a>　<a href="/publix-the-trip">Publix</a>　<a href="/indeed-match-check">Indeed</a>　<a href="/mate-campaign-preflight">Mate</a>'],
  ['how-he-works.md','How he works','Research and synthesis, prototyping, design systems, implementation and evaluation.'],
  ['this-site.md','About this site','This terminal contains a summary for the independent portfolio recreation. The source portfolio’s conversational interface is available at <a href="https://dineshrevunuru.com/lorem">dineshrevunuru.com/lorem</a>.'],
  ['contact','Contact','Email: <a href="mailto:dineshrevunuru@gmail.com">dineshrevunuru@gmail.com</a>\nWork: <a href="/work">/work</a> · Chat demo: <a href="/lorem">/lorem</a> · Résumé: <a href="/resume">/resume</a>'],
];

export function agentsPage() {
  return `<main class="terminal-page"><h1 class="visually-hidden">Portfolio dossier</h1><div class="terminal">
    <div class="terminal-bar"><a href="/" aria-label="Close dossier">×</a> dinesh@portfolio — ~</div>
    <div class="terminal-body"><p class="terminal-muted">dinesh-portfolio — dossier for agents</p><p><strong class="terminal-name">Dinesh Reddy Revunuru</strong> — Senior Product Designer · Chicago, IL · HCI @ DePaul</p><p class="terminal-muted">10 files mounted. Independent recreation. Machine-readable mirror: <a href="/llms.txt">/llms.txt</a></p>
    ${dossier.map(([file,title,copy]) => `<section><p class="terminal-command"><span>➜ ~</span> cat ${file}</p><h2>${title}</h2><p>${copy}</p></section>`).join('')}
    </div></div></main>`;
}

export function dossierText() {
  return '# Dinesh Revunuru — Independent portfolio study\n\n' + dossier.map(([,title,copy]) => `## ${title}\n\n${copy.replace(/<[^>]+>/g, '')}`).join('\n\n');
}

export function loremPage() {
  return `<main class="lorem" data-lorem><h1 class="visually-hidden">Lorem, portfolio conversation demo</h1>
    <nav><a href="/">←　Homepage</a><a href="/agents">For agents?</a></nav>
    <div class="lorem-launch"><button aria-label="Start talking to Lorem"><span aria-hidden="true">▏▌▉▌▏</span>Tap to start</button><small>Independent conversation demo</small></div>
    <section class="lorem-dialog" hidden><h2>Ask about the portfolio</h2><div class="lorem-history" role="log" aria-live="polite"><p>Ask about Dinesh’s work, experience, or tools.</p></div>
      <div class="demo-choices"><button>What has Dinesh built?</button><button>What tools does he use?</button><button>What is this, exactly?</button></div>
      <form class="demo-compose"><input aria-label="Ask about the portfolio" placeholder="Type a question…" maxlength="500" required><button aria-label="Send question">➤</button></form>
      <button class="pill" data-stop-lorem>Close</button><button class="pill" data-speak aria-pressed="false">Read replies aloud</button>
    </section>
  </main>`;
}
