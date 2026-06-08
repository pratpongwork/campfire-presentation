const slides = document.querySelectorAll('.slide');
const total  = slides.length;
let current  = 0;

const dotsContainer = document.getElementById('dots');
slides.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.onclick = () => goTo(i);
  dotsContainer.appendChild(d);
});

function goTo(idx) {
  if (idx < 0 || idx >= total) return;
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
}

function navigate(dir) { goTo(current + dir); }

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); navigate(1); }
  if (e.key === 'ArrowLeft')  { e.preventDefault(); navigate(-1); }
  if (e.key === 'Home') goTo(0);
  if (e.key === 'End')  goTo(total - 1);
});

document.getElementById('progressBar').style.width = `${(1 / total) * 100}%`;
