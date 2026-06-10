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

function copyInstall(btn) {
  const cmd = document.getElementById('installCmd').textContent.trim();
  const done = () => {
    btn.classList.add('copied');
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
    btn.blur();
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = '<i class="fa-regular fa-copy"></i>';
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

document.getElementById('progressBar').style.width = `${(1 / total) * 100}%`;
