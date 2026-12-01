const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const hero = document.querySelector('[data-hero]');
if (hero) {
  const slider = hero.querySelector('.split-input');
  const divider = hero.querySelector('.divider');
  const overlay = hero.querySelector('.measurements');
  const inspect = hero.querySelector('[data-inspect]');
  const panel = hero.querySelector('.inspect-panel');
  const layerNames = ['Name', 'Work link', 'About link', 'LinkedIn icon', 'Heading / Display', 'Description', 'Primary button', 'Secondary button'];
  const anchors = [...hero.querySelectorAll('.identity, nav a, [data-measure]')];
  let inspectionReturnSplit = 50;
  let split = 50;
  let touchDrag;
  const intro = hero.querySelector('.intro-sheet');
  const introBoxes = intro.querySelector('.intro-boxes');
  intro.querySelector('.intro-ink').replaceChildren(
    hero.querySelector('.site-header').cloneNode(true),
    hero.querySelector('.hero-content').cloneNode(true),
  );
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
    split = Math.max(0, Math.min(100, value));
    const rounded = Math.round(split);
    if (Number(slider.value) !== rounded) slider.value = rounded;
    hero.style.setProperty('--split', split + '%');
    hero.classList.toggle('live-edge', split < .5);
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
    if (hero.classList.contains('intro-frame')) {
      introBoxes.replaceChildren(...[...overlay.children].map((box, index) => {
        const copy = box.cloneNode(false);
        copy.className = 'intro-box';
        copy.style.setProperty('--draw-delay', `${1500 + index * 108}ms`);
        return copy;
      }));
      intro.querySelector('.intro-caption').textContent = `HOME — ${hero.clientWidth} × ${hero.clientHeight}`;
    }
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
    const target = anchors[selected];
    const rect = target.getBoundingClientRect();
    const style = getComputedStyle(target);
    panel.querySelector('[data-inspect-name]').textContent = layerNames[selected];
    panel.querySelector('[data-inspect-size]').textContent = `${Math.round(rect.width)} × ${Math.round(rect.height)}`;
    panel.querySelector('[data-inspect-position]').textContent = `X　${Math.round(rect.left - origin.left)}　　Y　${Math.round(rect.top - origin.top)}`;
    panel.querySelector('[data-inspect-font]').textContent = `Inter Tight · ${style.fontSize} · ${style.fontWeight}`;
    panel.querySelector('[data-inspect-code]').textContent = `font-size: ${style.fontSize};
font-weight: ${style.fontWeight};
line-height: ${style.lineHeight};`;
    hero.querySelector('.dimensions').textContent = `Home · ${innerWidth} × ${innerHeight}`;
  }

  function toggleInspect(enabled) {
    finishIntro();
    if (enabled === hero.classList.contains('inspect')) return;
    hero.classList.remove('split-following');
    if (enabled) inspectionReturnSplit = split;
    hero.classList.toggle('inspect', enabled);
    panel.inert = !enabled;
    inspect.setAttribute('aria-pressed', String(enabled));
    slider.disabled = enabled;
    inspect.textContent = enabled ? 'Exit inspect' : 'Click to inspect';
    setSplit(enabled ? 100 : inspectionReturnSplit);
  }

  panel.querySelector('[data-inspect-close]').addEventListener('click', () => {
    toggleInspect(false);
    inspect.focus();
  });
  panel.querySelectorAll('[data-inspect-step]').forEach(button => {
    button.addEventListener('click', () => {
      selected = (selected + Number(button.dataset.inspectStep) + anchors.length) % anchors.length;
      measure();
    });
  });
  panel.querySelector('[data-inspect-copy]').addEventListener('click', async event => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(panel.querySelector('[data-inspect-code]').textContent);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Select CSS to copy';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 1500);
  });

  function setFromPointer(event) {
    const rect = hero.getBoundingClientRect();
    setSplit((event.clientX - rect.left) / rect.width * 100);
  }

  function followPointer(event) {
    if (event.pointerType !== 'mouse' || hero.matches('.intro-frame, .inspect, .split-dragging')) return;
    if (event.target.closest('.site-header')) {
      hero.classList.remove('split-following');
      setSplit(50);
      return;
    }
    const controls = inspect.getBoundingClientRect();
    if (event.clientY >= controls.top - 12 && event.clientY <= controls.bottom + 12) return;
    hero.classList.add('split-following');
    setFromPointer(event);
  }

  hero.addEventListener('pointermove', followPointer);
  hero.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || hero.matches('.intro-frame, .inspect, .split-dragging')) return;
    hero.classList.remove('split-following');
    setSplit(50);
  });
  hero.querySelector('.site-header').addEventListener('pointerenter', () => {
    if (hero.matches('.intro-frame, .inspect, .split-dragging')) return;
    hero.classList.remove('split-following');
  });

  slider.addEventListener('input', () => {
    hero.classList.remove('split-following');
    if (!hero.classList.contains('inspect')) setSplit(Number(slider.value));
  });
  divider.addEventListener('pointerdown', event => {
    hero.classList.add('split-dragging');
    divider.setPointerCapture(event.pointerId);
    setFromPointer(event);
  });
  divider.addEventListener('lostpointercapture', () => hero.classList.remove('split-dragging'));
  divider.addEventListener('pointermove', event => {
    if (divider.hasPointerCapture(event.pointerId)) setFromPointer(event);
  });
  hero.querySelector('[data-side="design"]').addEventListener('click', () => toggleInspect(true));
  hero.querySelector('[data-side="live"]').addEventListener('click', () => {
    toggleInspect(false);
    hero.classList.remove('split-following');
    setSplit(0);
  });
  inspect.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' || hero.classList.contains('inspect')) return;
    touchDrag = { id: event.pointerId, x: event.clientX, moved: false };
    inspect.setPointerCapture(event.pointerId);
  });
  inspect.addEventListener('pointermove', event => {
    if (touchDrag?.id !== event.pointerId || (!touchDrag.moved && Math.abs(event.clientX - touchDrag.x) < 6)) return;
    touchDrag.moved = true;
    hero.classList.add('split-dragging');
    setFromPointer(event);
  });
  inspect.addEventListener('pointercancel', () => { touchDrag = undefined; });
  inspect.addEventListener('lostpointercapture', () => hero.classList.remove('split-dragging'));
  inspect.addEventListener('click', () => {
    const dragged = touchDrag?.moved;
    touchDrag = undefined;
    if (!dragged) toggleInspect(!hero.classList.contains('inspect'));
  });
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
    if (event.key === 'Escape' && hero.classList.contains('inspect')) {
      toggleInspect(false);
      inspect.focus();
    }
  });
  measure();
  document.fonts.ready.then(measure);
  new ResizeObserver(measure).observe(hero);
  if (!reducedMotion.matches && !location.hash) {
    hero.classList.add('intro-frame');
    measure();
    introTimer = setTimeout(finishIntro, 4900);
    reducedMotion.addEventListener('change', event => { if (event.matches) finishIntro(); });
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
      scrollPosition = (scrollPosition + Math.min(time - previousTime, 40) * .050) % width;
      gallery.scrollLeft = scrollPosition;
    }
    previousTime = time;
    frame = requestAnimationFrame(tick);
  }

  function updateMotion() {
    control.setAttribute('aria-pressed', String(paused));
    document.querySelector('.home-main').classList.toggle('motion-paused', paused);
    control.textContent = paused ? '▶  Play motion' : 'Ⅱ  Pause motion';
    if (!frame && !paused && visible) frame = requestAnimationFrame(tick);
  }

  reducedMotion.addEventListener('change', event => {
    paused = event.matches;
    updateMotion();
  });
  control.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    control.classList.toggle('motion-visible', visible);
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

if (hero && 'IntersectionObserver' in window) {
  const scenes = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('scene-visible', entry.isIntersecting);
      if (entry.isIntersecting) entry.target.classList.remove('waiting-for-viewport');
    }
  }, { threshold: .15 });

  document.querySelectorAll('.skill, .testimonials figure, .home-main .contact > *').forEach(element => {
    if (!reducedMotion.matches && !element.matches('.skill')) {
      element.classList.add('waiting-for-viewport');
    }
    scenes.observe(element);
  });
}

const wordmark = document.querySelector('.footer-wordmark');
if (wordmark) {
  const letters = [...wordmark.children];
  const footer = wordmark.closest('footer');
  const contact = document.querySelector('.home-main .contact');
  const sizes = letters.map(() => 1);
  let glyphs = [];
  let radius = 1;
  let pointer = null;
  let frame = 0;
  let lastTime = 0;

  function paint() {
    let anchorShift = 0;
    let runningShift = 0;
    glyphs.forEach(({ left, width }, index) => {
      const stretch = width * (sizes[index] - 1);
      if (pointer !== null) anchorShift += stretch * Math.max(0, Math.min(1, (pointer - left) / width));
    });
    glyphs.forEach(({ width }, index) => {
      letters[index].style.transform = `translateX(${(runningShift - anchorShift).toFixed(2)}px) scale(${sizes[index].toFixed(4)})`;
      runningShift += width * (sizes[index] - 1);
    });
  }

  function animate(time) {
    const weight = 1 - Math.exp(-Math.min(time - lastTime || 16, 64) / 90);
    lastTime = time;
    let moving = false;
    glyphs.forEach(({ left, width }, index) => {
      const distance = pointer === null ? Infinity : Math.abs(left + width / 2 - pointer);
      const goal = distance < radius ? 1 + .42 * (.5 + .5 * Math.cos(Math.PI * distance / radius)) : 1;
      const remaining = goal - sizes[index];
      sizes[index] = Math.abs(remaining) < .0005 ? goal : sizes[index] + remaining * weight;
      moving ||= sizes[index] !== goal;
    });
    paint();
    frame = moving ? requestAnimationFrame(animate) : 0;
  }

  function updatePointer(value) {
    pointer = value;
    if (frame || reducedMotion.matches) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(animate);
  }

  function measureWordmark() {
    for (const letter of letters) letter.style.transform = '';
    glyphs = letters.map(letter => ({ left: letter.getBoundingClientRect().left, width: letter.offsetWidth }));
    radius = 1.15 * parseFloat(getComputedStyle(wordmark).fontSize);
    paint();
  }

  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    const rect = wordmark.getBoundingClientRect();
    const overWordmark = event.clientY >= rect.top - 40 && event.clientY <= rect.bottom;
    updatePointer(overWordmark && event.clientY >= contact.getBoundingClientRect().bottom ? event.clientX : null);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => updatePointer(null));
  window.addEventListener('scroll', () => { if (pointer !== null) updatePointer(null); }, { passive: true });
  reducedMotion.addEventListener('change', event => {
    if (!event.matches) return;
    cancelAnimationFrame(frame);
    frame = 0;
    pointer = null;
    sizes.fill(1);
    for (const letter of letters) letter.style.transform = '';
  });
  new ResizeObserver(measureWordmark).observe(footer);
  document.fonts.ready.then(measureWordmark);
}
