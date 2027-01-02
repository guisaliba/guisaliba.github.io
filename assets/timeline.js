// Timeline of the posts: the post nearest to the pointer shows its title, and its card stands out.
(() => {
  const ticks = document.querySelector('.writing-timeline__ticks');
  const label = document.querySelector('.writing-timeline__label');
  const posts = [...ticks.querySelectorAll('a')].map((tick) => ({
    tick,
    card: document.querySelector(`.post-list .post-link[href="${tick.getAttribute('href')}"]`).closest('li'),
  }));
  let active = null;
  let canHover = true;
  let dragging = false;
  let dragged = false;

  // The posts on the screen stand out on the vertical ruler.
  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      const { tick } = posts.find(({ card }) => card === target);
      for (const element of [tick, target]) element.classList.toggle('is-away', intersectionRatio < 0.5);
    }
  }, { threshold: 0.5 });
  for (const { card } of posts) observer.observe(card);

  function setActive(post) {
    active?.tick.classList.remove('is-active');
    active?.card.classList.remove('is-active');
    active = post;
    if (!post) return;
    post.tick.classList.add('is-active');
    post.card.classList.toggle('is-active', canHover);
    const title = document.createElement('span');
    title.textContent = post.card.querySelector('.post-link').textContent;
    label.replaceChildren(post.card.querySelector('time').cloneNode(true), title);
    label.href = post.tick.href;
    label.style.setProperty('--x', `${post.tick.offsetLeft}px`);
    label.style.setProperty('--y', `${post.tick.offsetTop + post.tick.offsetHeight / 2}px`);
  }

  // While the reader drags on the vertical ruler, the list follows with a short delay, as in a post.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function follow(lastTime) {
    requestAnimationFrame((time) => {
      if (!dragging) return;
      const { top, bottom } = active.card.getBoundingClientRect();
      const distance = (top + bottom - window.innerHeight) / 2;
      const ease = reducedMotion.matches ? 1 : 1 - Math.exp(Math.min(0, lastTime - time) / 70);
      window.scrollBy({ top: distance * ease, behavior: 'instant' });
      follow(time);
    });
  }

  function select(event) {
    canHover = event.pointerType === 'mouse';
    const distance = ({ tick }) => {
      const { left, top, height } = tick.getBoundingClientRect();
      return Math.hypot(left - event.clientX, top + height / 2 - event.clientY);
    };
    const nearest = posts.reduce((best, post) => (distance(post) < distance(best) ? post : best));
    if (nearest === active) return;
    setActive(nearest);
    const isVertical = getComputedStyle(ticks).flexDirection === 'column-reverse';
    if (isVertical && event.buttons === 1 && !dragging) {
      dragging = dragged = true;
      ticks.setPointerCapture(event.pointerId);
      follow(performance.now());
    }
  }

  function reset() {
    dragging = false;
    setActive(null);
  }

  ticks.addEventListener('pointerdown', (event) => {
    dragged = false;
    select(event);
  });
  ticks.addEventListener('pointermove', select);
  ticks.addEventListener('lostpointercapture', (event) => {
    // A touch also captures the tick itself. Only the capture by the ruler is a drag.
    if (event.target !== ticks || !dragging) return;
    dragging = false;
    active.card.scrollIntoView({ block: 'center' });
  });
  // A mouse shows the post and opens it with a click. A finger selects the post, and the label stays as the link to it.
  ticks.addEventListener('pointerleave', () => canHover && setActive(null));
  ticks.addEventListener('click', (event) => {
    // The release after a drag is not a click.
    if (dragged || !canHover) event.preventDefault();
  });
  // The browser cancels a touch that becomes a scroll.
  ticks.addEventListener('pointercancel', reset);
  ticks.addEventListener('dragstart', (event) => event.preventDefault());
  // The browser can show this page again as it was when the reader comes back from the post.
  window.addEventListener('pagehide', reset);
})();
