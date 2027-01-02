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

  function setActive(post) {
    active?.tick.classList.remove('is-active');
    active?.card.classList.remove('is-active');
    active = post;
    if (!post) return;
    post.tick.classList.add('is-active');
    const title = document.createElement('span');
    title.textContent = post.card.querySelector('.post-link').textContent;
    label.replaceChildren(post.card.querySelector('time').cloneNode(true), title);
    label.href = post.tick.href;
    label.style.setProperty('--x', `${post.tick.offsetLeft}px`);
    // The card stands out only if the reader can see it.
    const { top, bottom } = post.card.getBoundingClientRect();
    post.card.classList.toggle('is-active', canHover && (top + bottom) / 2 < innerHeight);
  }

  function select(event) {
    canHover = event.pointerType === 'mouse';
    const distance = ({ tick }) => Math.abs(tick.getBoundingClientRect().left - event.clientX);
    const nearest = posts.reduce((best, post) => (distance(post) < distance(best) ? post : best));
    if (nearest !== active) setActive(nearest);
  }

  ticks.addEventListener('pointerdown', select);
  ticks.addEventListener('pointermove', select);
  // A mouse shows the post and opens it with a click. A finger selects the post, and the label stays as the link to it.
  ticks.addEventListener('pointerleave', () => canHover && setActive(null));
  ticks.addEventListener('click', (event) => canHover || event.preventDefault());
  // The browser cancels a touch that becomes a scroll.
  ticks.addEventListener('pointercancel', () => setActive(null));
  ticks.addEventListener('dragstart', (event) => event.preventDefault());
  // The browser can show this page again as it was when the reader comes back from the post.
  window.addEventListener('pagehide', () => setActive(null));
})();
