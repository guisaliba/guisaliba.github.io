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

  const trackedLinks = [buildLinks(rail), buildLinks(menu)];
  buildLinks(list);
  // Browsers without popover support keep only the list at the top.
  if (!('popover' in menu)) {
    button.remove();
    menu.remove();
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

    const progress = finished ? 1 : reading ? -start / (end - start) : 0;
    bar.style.transform = `scaleX(${progress})`;

    // Before the first section, the rail shows its labels as an overview.
    rail.classList.toggle('is-compact', reading);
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

  menu.addEventListener('click', () => menu.hidePopover());
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  // Late images and fonts, or an opened section list, move the headings.
  new ResizeObserver(queueUpdate).observe(document.body);
  update();
})();
