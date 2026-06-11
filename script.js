const slides = document.querySelectorAll('.slide');
const total  = slides.length;
let current  = 0;

const dotsContainer = document.getElementById('dots');
slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.setAttribute('aria-label', `Go to slide ${i + 1}`);
  d.onclick = () => goTo(i);
  dotsContainer.appendChild(d);
});

function syncSlideVisibility() {
  slides.forEach((s, i) => {
    s.setAttribute('aria-hidden', i !== current);
    if (i !== current) s.setAttribute('inert', '');
    else s.removeAttribute('inert');
  });
}
syncSlideVisibility();

function goTo(idx) {
  if (idx < 0 || idx >= total || idx === current) return;
  slides[current].classList.remove('active');
  slides[current].classList.add('exit');
  const prev = current;
  current = idx;
  setTimeout(() => slides[prev].classList.remove('exit'), 550);
  slides[current].classList.add('active');
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === current));
  document.getElementById('counter').textContent = `${current + 1} / ${total}`;
  document.getElementById('btnPrev').disabled = current === 0;
  document.getElementById('btnNext').disabled = current === total - 1;
  document.getElementById('progressBar').style.width = `${((current + 1) / total) * 100}%`;
  syncSlideVisibility();
  // replaceState (not location.hash) so the browser neither scrolls to the
  // slide element nor pollutes history with one entry per slide
  history.replaceState(null, '', current === 0 ? location.pathname + location.search : `#${current + 1}`);
}

function navigate(dir) { goTo(current + dir); }

function slideFromHash() {
  const n = parseInt(location.hash.slice(1), 10);
  return !isNaN(n) && n >= 1 && n <= total ? n - 1 : null;
}

document.addEventListener('keydown', e => {
  // Let Space activate a focused button/link instead of advancing the deck
  if (e.key === ' ' && e.target.closest && e.target.closest('button, a')) return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); navigate(1); }
  if (e.key === 'ArrowLeft')  { e.preventDefault(); navigate(-1); }
  if (e.key === 'Home') goTo(0);
  if (e.key === 'End')  goTo(total - 1);
  if (e.key === 'f' || e.key === 'F') {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }
});

window.addEventListener('hashchange', () => {
  const idx = slideFromHash();
  if (idx !== null && idx !== current) goTo(idx);
});

// Swipe navigation for touch devices
let touchStartX = null, touchStartY = null;
document.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });
document.addEventListener('touchend', e => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  touchStartX = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) navigate(dx < 0 ? 1 : -1);
}, { passive: true });

function copyInstall(btn) {
  const cmd = document.getElementById('installCmd').textContent.trim();
  const done = () => {
    btn.classList.add('copied');
    btn.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-check"/></svg> Copied!';
    btn.blur();
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-copy"/></svg>';
    }, 1600);
  };
  // Fallback for non-secure contexts (e.g. file://) or denied clipboard permission
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = cmd;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    done();
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(cmd).then(done).catch(fallback);
  } else {
    fallback();
  }
}

const initialSlide = slideFromHash();
if (initialSlide !== null && initialSlide !== 0) goTo(initialSlide);
else document.getElementById('progressBar').style.width = `${(1 / total) * 100}%`;
