// Section navigation and progress bar for posts. Built from the post's own <h2>s.
(() => {
  const content = document.querySelector('.post-content');
  const rail = document.querySelector('.section-rail');
  const list = document.querySelector('.section-list');
  const button = document.querySelector('.section-button');
  const buttonLabel = button.querySelector('span');
  const menu = document.querySelector('.section-menu');
  const bar = document.querySelector('.reading-progress');
  const sections = [...content.querySelectorAll('h2[id]')].filter((heading) => heading.id !== 'tldr');
  if (!sections.length) return;

  function buildLinks(container) {
    const ol = document.createElement('ol');
    const links = sections.map((heading) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const label = document.createElement('span');
      link.href = `#${heading.id}`;
      label.textContent = heading.textContent;
      link.append(label);
      item.append(link);
      ol.append(item);
      return link;
    });
    container.append(ol);
    container.hidden = false;
    return links;
  }

  const railLinks = buildLinks(rail);
  const trackedLinks = [railLinks, buildLinks(menu)];
  buildLinks(list);

  // The rail is a ruler: each section has a long tick, and each block of its text a short one.
  const blocks = new Map();
  let item;
  for (const block of content.children) {
    const index = sections.indexOf(block);
    if (index >= 0) {
      item = railLinks[index].parentElement;
      blocks.set(railLinks[index], block);
    } else if (item) {
      const tick = document.createElement('i');
      item.append(tick);
      blocks.set(tick, block);
    }
  }
  for (const { parentElement: section } of railLinks) {
    section.style.setProperty('--ticks', section.childElementCount);
  }

  // Browsers without popover support keep only the list at the top.
  if (!('popover' in menu)) {
    button.remove();
    menu.remove();
  }

  function updateRuler() {
    // The ticks of the blocks on the screen stand out, like the thumb of a scrollbar.
    const seen = [...blocks.values()].map((block) => {
      const { top, bottom, height } = block.getBoundingClientRect();
      const visible = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
      const share = visible / Math.max(1, Math.min(height, window.innerHeight));
      return Math.min(1, Math.max(0, share)).toFixed(2);
    });
    [...blocks.keys()].forEach((tick, index) => tick.style.setProperty('--seen', seen[index]));

    // Whole pixels keep the ticks sharp. A long post or a low window brings them closer.
    const space = Math.floor((window.innerHeight - 160) / blocks.size);
    rail.style.setProperty('--tick', `${Math.min(7, Math.max(3, space))}px`);
  }

  let queued = false;
  let lastY = window.scrollY;
  let scrollingUp = false;

  function update() {
    queued = false;
    // A section becomes current when its heading reaches the upper third.
    const readingLine = window.innerHeight / 3;
    const tops = sections.map((heading) => heading.getBoundingClientRect().top);
    const start = tops[0] - readingLine;
    const end = content.getBoundingClientRect().bottom - window.innerHeight;
    const finished = end <= 0;
    const reading = start <= 0;

    if (rail.offsetHeight) updateRuler();
    const progress = finished ? 1 : reading ? -start / (end - start) : 0;
    bar.style.transform = `scaleX(${progress})`;

    // Before the first section, the rail is a list of labels. Then it becomes the ruler.
    rail.classList.toggle('is-ruler', reading);
    const passed = tops.filter((top) => top <= readingLine).length;
    const current = finished ? sections.length - 1 : passed - 1;
    for (const links of trackedLinks) {
      links.forEach((link, index) => {
        if (index === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    // The button covers text, so it shows only when the reader scrolls up.
    const moved = window.scrollY - lastY;
    if (Math.abs(moved) > 8) {
      scrollingUp = moved < 0;
      lastY = window.scrollY;
    }
    button.classList.toggle('is-visible', reading && !finished && scrollingUp);
    if (reading) buttonLabel.textContent = sections[current].textContent;
  }

  function queueUpdate() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  // The tick at the pointer grows, and the label of its section moves next to it.
  let active = null;
  let pressY = 0;
  let dragging = false;
  let dragged = false;

  function setActive(tick) {
    if (active) active.classList.remove('is-active');
    active = tick;
    if (!tick) return;
    tick.classList.add('is-active');
    const row = [...tick.parentElement.children].indexOf(tick);
    tick.parentElement.style.setProperty('--row', row);
  }

  // While the reader drags, the page follows the active tick with a short delay.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function follow(lastTime) {
    requestAnimationFrame((time) => {
      if (!dragging) return;
      const distance = blocks.get(active).getBoundingClientRect().top - 48;
      const ease = reducedMotion.matches ? 1 : 1 - Math.exp(Math.min(0, lastTime - time) / 70);
      window.scrollBy({ top: distance * ease, behavior: 'instant' });
      follow(time);
    });
  }

  rail.addEventListener('pointerdown', (event) => {
    pressY = event.clientY;
    dragged = false;
  });
  rail.addEventListener('pointermove', (event) => {
    // Look at the middle of the rail. At its edge, the scrollbar of some browsers covers the ticks.
    const { top, right, bottom, left } = rail.getBoundingClientRect();
    const y = Math.min(bottom - 1, Math.max(top + 1, event.clientY));
    const tick = document.elementFromPoint((left + right) / 2, y)?.closest('.section-rail a, .section-rail i');
    if (!tick) return;
    setActive(tick);
    const pulled = event.buttons === 1 && Math.abs(event.clientY - pressY) > 4;
    if (pulled && !dragging && rail.classList.contains('is-ruler')) {
      dragging = dragged = true;
      rail.setPointerCapture(event.pointerId);
      follow(performance.now());
    }
  });
  rail.addEventListener('lostpointercapture', (event) => {
    // A touch also captures the tick itself. Only the capture by the rail is a drag.
    if (event.target !== rail) return;
    dragging = false;
    blocks.get(active).scrollIntoView();
  });
  rail.addEventListener('pointerleave', () => setActive(null));
  rail.addEventListener('dragstart', (event) => event.preventDefault());
  rail.addEventListener('click', (event) => {
    // The release after a drag is not a click. A click from the keyboard has no detail.
    if (dragged && event.detail) event.preventDefault();
    else if (event.target.matches('i')) blocks.get(event.target).scrollIntoView();
  });

  menu.addEventListener('click', () => menu.hidePopover());
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  // Late images and fonts, or an opened section list, move the headings.
  new ResizeObserver(queueUpdate).observe(document.body);
  update();
})();
