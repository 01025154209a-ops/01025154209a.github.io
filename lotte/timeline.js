const phases = Array.from(document.querySelectorAll('.phase-link'));
const panels = phases.map(link => document.getElementById(link.hash.slice(1)));

function selectPhase() {
  const requested = phases.findIndex(link => link.hash === location.hash);
  const selected = Math.max(0, requested);

  phases.forEach((link, index) => {
    if (index === selected) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
    panels[index].hidden = index !== selected;
  });
}

phases.forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    selectPhase();
    const panel = document.getElementById(link.hash.slice(1));
    if (panel.getBoundingClientRect().top > window.innerHeight - 180) {
      link.closest('nav').scrollIntoView({block: 'start'});
    }
  });
});
window.addEventListener('hashchange', selectPhase);
selectPhase();
