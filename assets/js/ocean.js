// The primary links and native About disclosure also work without scripts.
const toggle = document.querySelector('.menu');
const about = document.querySelector('.nav-group');
toggle.hidden = false;
toggle.addEventListener('click', () => {
  about.open = false;
  toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
});
function closeOutside(event) {
  if (!about.contains(event.target)) about.open = false;
}
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (about.open) {
    about.open = false;
    about.querySelector('summary').focus();
  } else if (toggle.getAttribute('aria-expanded') === 'true') {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});

const player = document.querySelector('.map-player');
if (player) {
  const map = player.querySelector('.map-window');
  const slider = player.querySelector('input');
  const control = player.querySelector('button');
  const year = player.querySelector('output');
  // Pixel bounds of the 12 panels in figure 15, one per summer from 2004–2015.
  const columns = [96, 778, 1459];
  const rows = [47, 429, 812, 1194];
  let interval;
  function showYear() {
    const index = slider.valueAsNumber - Number(slider.min);
    map.setAttribute('viewBox', [columns[index % 3], rows[Math.floor(index / 3)], 677, 299].join(' '));
    year.value = slider.value;
  }
  function pause() {
    clearInterval(interval);
    interval = null;
    control.textContent = 'Play';
  }
  control.addEventListener('click', () => {
    if (interval) return pause();
    if (slider.value === slider.max) slider.value = slider.min;
    showYear();
    control.textContent = 'Pause';
    interval = setInterval(() => {
      slider.stepUp();
      showYear();
      if (slider.value === slider.max) pause();
    }, 1000);
  });
  slider.addEventListener('input', () => { pause(); showYear(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  showYear();
  player.hidden = false;
}

const filters = document.querySelector('.filters');
if (filters) {
  const search = filters.querySelector('input');
  const year = filters.querySelector('select');
  const results = document.querySelector('.results');
  const groups = document.querySelectorAll('.group');
  const normalize = text => text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const catalog = Array.from(document.querySelectorAll('.paper'), article => ({
    article,
    text: normalize(article.textContent + ' ' + article.dataset.authors),
    year: article.querySelector('.stamp').textContent.trim()
  }));

  function filterPapers() {
    const terms = normalize(search.value).split(' ');
    let count = 0;
    for (const paper of catalog) {
      const match = (!year.value || year.value === paper.year)
        && terms.every(term => paper.text.includes(term));
      paper.article.hidden = !match;
      if (match) count++;
    }
    groups.forEach(group => { group.hidden = !group.querySelector('.paper:not([hidden])'); });
    results.textContent = count
      ? count + (count === 1 ? ' publication' : ' publications')
      : 'No matching publications. Try a different keyword or year.';
    results.hidden = !year.value && !search.value;
  }
  search.addEventListener('input', filterPapers);
  year.addEventListener('change', filterPapers);
  filters.querySelector('.reset').addEventListener('click', () => {
    search.value = year.value = '';
    filterPapers();
    search.focus();
  });
  filters.hidden = false;
  filterPapers();
}
