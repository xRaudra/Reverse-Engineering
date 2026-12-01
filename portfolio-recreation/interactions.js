const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const hero = document.querySelector('[data-hero]');
if (hero) {
  const slider = hero.querySelector('.split-input');
  const divider = hero.querySelector('.divider');
  const overlay = hero.querySelector('.measurements');
  const inspect = hero.querySelector('[data-inspect]');
  const anchors = [...hero.querySelectorAll('.identity, nav a, [data-measure]')];
  const captions = ['NAME', 'NAV 01', 'NAV 02', 'ICON', 'H1', 'BODY', 'BUTTON 01', 'BUTTON 02'];
  let selected = 4;
  const identifiers = [1, 2, 2, 2, 3, 4, 5, 6];
  let introTimer;

  function finishIntro() {
    clearTimeout(introTimer);
    hero.classList.remove('intro-frame');
  }

  function setSplit(value) {
    finishIntro();
    slider.value = Math.round(Math.max(0, Math.min(100, value)));
    hero.style.setProperty('--split', slider.value + '%');
  }

  function measure() {
    const origin = hero.getBoundingClientRect();
    overlay.replaceChildren(...anchors.map((anchor, index) => {
      const rect = anchor.getBoundingClientRect();
      const box = document.createElement('span');
      box.className = index === selected ? 'measure active' : 'measure';
      box.dataset.label = String(identifiers[index]);
      if (anchor.matches('.pill')) {
        box.classList.add('measure-pill');
        box.textContent = anchor.textContent;
      }
      box.dataset.wire = captions[index];
      box.dataset.size = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
      Object.assign(box.style, {
        left: `${rect.left - origin.left}px`,
        top: `${rect.top - origin.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
      });
      return box;
    }));
    for (const [axis, size] of [['x', hero.clientWidth], ['y', hero.clientHeight]]) {
      const marks = hero.querySelector('.ruler-' + axis);
      marks.replaceChildren(...Array.from({ length: Math.floor(size / 80) }, (_, index) => {
        const mark = document.createElement('i');
        const offset = (index + 1) * 80;
        mark.textContent = String(offset);
        mark.style.setProperty('--offset', offset + 'px');
        return mark;
      }));
    }
    hero.querySelector('.dimensions').textContent = `Home · ${innerWidth} × ${innerHeight}`;
  }

  function toggleInspect(enabled) {
    finishIntro();
    hero.classList.toggle('inspect', enabled);
    inspect.setAttribute('aria-pressed', String(enabled));
    inspect.textContent = enabled ? 'Exit inspect' : 'Click to inspect';
    if (enabled && Number(slider.value) < 10) setSplit(50);
  }

  slider.addEventListener('input', () => setSplit(Number(slider.value)));
  divider.addEventListener('pointerdown', event => {
    divider.setPointerCapture(event.pointerId);
    setSplit(event.clientX / hero.clientWidth * 100);
  });
  divider.addEventListener('pointermove', event => {
    if (divider.hasPointerCapture(event.pointerId)) setSplit(event.clientX / hero.clientWidth * 100);
  });
  hero.querySelector('[data-side="design"]').addEventListener('click', () => setSplit(100));
  hero.querySelector('[data-side="live"]').addEventListener('click', () => {
    toggleInspect(false);
    setSplit(0);
  });
  inspect.addEventListener('click', () => toggleInspect(!hero.classList.contains('inspect')));
  anchors.forEach((anchor, index) => {
    anchor.addEventListener('click', event => {
      if (!hero.classList.contains('inspect')) return;
      event.preventDefault();
      selected = index;
      measure();
    });
    anchor.addEventListener('pointerenter', () => {
      if (!hero.classList.contains('inspect')) return;
      selected = index;
      measure();
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleInspect(false);
  });
  measure();
  document.fonts.ready.then(measure);
  new ResizeObserver(measure).observe(hero);
  if (!reducedMotion.matches && !location.hash) {
    hero.classList.add('intro-frame');
    introTimer = setTimeout(finishIntro, 3500);
  }
}

const gallery = document.querySelector('.wall');
if (gallery) {
  const control = document.querySelector('[data-motion]');
  let paused = reducedMotion.matches;
  let visible = false;
  let dragStart;
  let previousTime = 0;
  let scrollPosition = 0;
  let frame;

  function tick(time) {
    if (paused || !visible) {
      previousTime = 0;
      frame = undefined;
      return;
    }
    if (previousTime && !dragStart && !gallery.matches(':hover, :focus-within')) {
      const width = gallery.querySelector('.wall-group').offsetWidth + 10;
      scrollPosition = (scrollPosition + Math.min(time - previousTime, 40) * .045) % width;
      gallery.scrollLeft = scrollPosition;
    }
    previousTime = time;
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    control.setAttribute('aria-pressed', String(paused));
    control.textContent = paused ? '▶  Play motion' : 'Ⅱ  Pause motion';
    if (!frame && !paused && visible) frame = requestAnimationFrame(tick);
  }

  control.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  }).observe(gallery);
  gallery.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragStart = { x: event.clientX, left: gallery.scrollLeft };
    gallery.setPointerCapture(event.pointerId);
    gallery.classList.add('dragging');
  });
  gallery.addEventListener('pointermove', event => {
    if (dragStart) gallery.scrollLeft = dragStart.left + dragStart.x - event.clientX;
  });
  gallery.addEventListener('lostpointercapture', () => {
    dragStart = undefined;
    gallery.classList.remove('dragging');
    scrollPosition = gallery.scrollLeft;
  });
  gallery.addEventListener('scroll', () => {
    if (paused || gallery.matches(':hover, :focus-within')) scrollPosition = gallery.scrollLeft;
  }, { passive: true });
  updateMotion();
}

document.querySelectorAll('.scene-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const paused = button.closest('.project').toggleAttribute('data-paused');
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Play preview motion' : 'Pause preview motion');
    button.textContent = paused ? '▶' : 'Ⅱ';
  });
});

document.querySelectorAll('[data-lock]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('input').value = '';
    form.querySelector('.lock-message').textContent = 'This recreation contains only the public preview. Use the original site to view the case study.';
  });
});

const demo = document.querySelector('[data-demo]');
if (demo) {
  const log = demo.querySelector('.demo-log');
  const form = demo.querySelector('form');
  const input = form.querySelector('input');
  const send = form.querySelector('button');
  const reopen = demo.querySelector('.demo-reopen');
  const initialContent = log.innerHTML;
  const services = ['Free Consultation', 'Hair System Service', 'Hair System Service + Color'];
  let stage = 'menu';

  function message(text, outgoing = false) {
    const bubble = document.createElement('p');
    bubble.className = outgoing ? 'bubble outgoing' : 'bubble';
    bubble.textContent = text;
    log.append(bubble);
    log.scrollTop = log.scrollHeight;
  }

  function choices(labels) {
    const row = document.createElement('div');
    row.className = 'demo-choices';
    for (const label of labels) {
      const button = document.createElement('button');
      button.textContent = label;
      row.append(button);
    }
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }

  function reply(text) {
    const normalized = text.toLowerCase();
    log.querySelectorAll('.demo-choices').forEach(row => row.remove());
    message(text, true);
    if (normalized === 'start over') {
      stage = 'menu';
      log.innerHTML = initialContent;
    } else if (stage === 'code') {
      if (normalized === '482916') {
        stage = 'menu';
        message('Demo code accepted. There are no appointments for this sample account.');
        choices(['Book appointment','Start over']);
      } else {
        message('Enter the on-screen demo code: 482916.');
        choices(['Start over']);
      }
    } else if (normalized.includes('my bookings') || normalized === 'log in') {
      stage = 'code';
      message('Enter the sample verification code 482916. No email is needed for this demo.');
      choices(['Start over']);
    } else if (normalized === 'book appointment' || normalized.includes('services') || normalized === 'book a visit') {
      stage = 'service';
      message('Choose a service to see the booking flow.');
      choices(services);
    } else if (services.includes(text)) {
      stage = 'time';
      message('Choose a sample time for ' + text + '.');
      choices(['10:30 AM','1:00 PM','3:30 PM','Start over']);
    } else if (stage === 'time' && /^(10:30 AM|1:00 PM|3:30 PM)$/.test(text)) {
      stage = 'review';
      message('Sample appointment time: ' + text + '. Review your selection before continuing.');
      choices(['Confirm demo booking','Start over']);
    } else if (stage === 'review' && normalized === 'confirm demo booking') {
      stage = 'menu';
      message('You completed the sample flow. No appointment was created.');
      choices(['Start over']);
    } else if (normalized.includes('location') || normalized.includes('hours') || normalized.includes('contact')) {
      message('Hair System Salons is in Huntington Beach, California. For current hours and contact information, visit hairsystemsalons.com.');
      choices(['Book appointment','Start over']);
    } else {
      message('A stylist can help with questions about choosing or wearing a hair system. Try a free consultation in the sample booking flow.');
      choices(['Book appointment','Our services','Start over']);
    }
  }

  log.addEventListener('click', event => {
    if (event.target.matches('button')) reply(event.target.textContent.trim());
  });
  input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value.trim()) reply(input.value.trim());
    input.value = '';
    send.disabled = true;
  });
  demo.querySelector('[data-demo-login]').addEventListener('click', () => reply('Log in'));
  demo.querySelector('[data-demo-close]').addEventListener('click', () => {
    demo.classList.add('closed');
    reopen.hidden = false;
    reopen.focus();
  });
  reopen.addEventListener('click', () => {
    demo.classList.remove('closed');
    reopen.hidden = true;
    input.focus();
  });
}

document.querySelectorAll('[data-concept]').forEach(prototype => {
  const steps = [...prototype.querySelectorAll('[data-concept-step]')];
  const panels = [...prototype.querySelectorAll('[data-concept-panel]')];
  const prev = prototype.querySelector('[data-concept-prev]');
  const next = prototype.querySelector('[data-concept-next]');
  let current = 0;

  function show(index) {
    current = index;
    steps.forEach((button, step) => button.setAttribute('aria-pressed', String(step === current)));
    panels.forEach((panel, step) => { panel.hidden = step !== current; });
    prev.disabled = current === 0;
    next.textContent = current === steps.length - 1 ? 'Restart' : 'Next →';
  }

  steps.forEach((button, index) => button.addEventListener('click', () => show(index)));
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show((current + 1) % steps.length));
  prototype.querySelector('[data-threshold]')?.addEventListener('change', event => {
    const years = Number(event.target.value);
    const count = {2:128,3:106,5:72}[years];
    prototype.querySelector('[data-impact]').textContent = `${years} years required · ${count} sample applicants eligible.`;
  });
});

const lorem = document.querySelector('[data-lorem]');
if (lorem) {
  const launch = lorem.querySelector('.lorem-launch');
  const dialog = lorem.querySelector('.lorem-dialog');
  const form = dialog.querySelector('form');
  const input = form.querySelector('input');
  const history = dialog.querySelector('.lorem-history');
  const speak = dialog.querySelector('[data-speak]');
  speak.hidden = !('speechSynthesis' in window);

  function respond(question) {
    const text = question.toLowerCase();
    let answer = 'I can answer sample questions about this portfolio. Ask about work, tools, or experience.';
    if (/work|built|project|case stud/.test(text)) {
      answer = 'The portfolio includes an iOS booking app and an AI booking assistant for Hair System Salons, plus enterprise design work. Browse the Work page for the case studies.';
    } else if (/tools|code|software/.test(text)) {
      answer = 'The About page lists Figma, React, HTML and CSS, prototyping, research and design systems.';
    } else if (/experience|education|background/.test(text)) {
      answer = 'Dinesh studied human-computer interaction at DePaul and has worked in product design across healthcare, enterprise software and e-commerce.';
    } else if (/this|lorem|voice/.test(text)) {
      answer = 'This is an independent recreation with local responses. The original Lorem is a live conversational portfolio.';
    }
    for (const value of [question, answer]) {
      const line = document.createElement('p');
      line.textContent = value;
      history.append(line);
    }
    history.scrollTop = history.scrollHeight;
    if (speak.getAttribute('aria-pressed') === 'true') {
      speechSynthesis.cancel();
      speechSynthesis.speak(new SpeechSynthesisUtterance(answer));
    }
  }

  launch.querySelector('button').addEventListener('click', () => {
    launch.hidden = true;
    dialog.hidden = false;
    input.focus();
  });
  dialog.querySelector('[data-stop-lorem]').addEventListener('click', () => {
    window.speechSynthesis?.cancel();
    dialog.hidden = true;
    launch.hidden = false;
    launch.querySelector('button').focus();
  });
  speak.addEventListener('click', () => {
    const enabled = speak.getAttribute('aria-pressed') !== 'true';
    speak.setAttribute('aria-pressed', String(enabled));
    speak.textContent = enabled ? 'Mute replies' : 'Read replies aloud';
    if (!enabled) speechSynthesis.cancel();
  });
  dialog.querySelectorAll('.demo-choices button').forEach(button => button.addEventListener('click', () => respond(button.textContent)));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value.trim()) respond(input.value.trim());
    input.value = '';
  });
}

const studyMotion = document.querySelector('[data-study-motion]');
if (studyMotion) {
  studyMotion.addEventListener('click', () => {
    const paused = studyMotion.previousElementSibling.toggleAttribute('data-paused');
    studyMotion.setAttribute('aria-pressed', String(paused));
    studyMotion.textContent = paused ? '▶ Play motion' : 'Ⅱ Pause motion';
  });
}

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting-for-viewport');
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -32px' });
  document.querySelectorAll('.about-page section, .study-section .study-art').forEach(section => {
    if (section.getBoundingClientRect().top <= innerHeight) return;
    section.classList.add('waiting-for-viewport');
    reveal.observe(section);
  });
}
