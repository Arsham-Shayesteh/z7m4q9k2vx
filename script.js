// ===== تنظیمات =====
const START_DATE = new Date('2024-05-28T00:00:00'); // ۸ خرداد ۱۴۰۳
const PASSCODE = 'arshamAva$1';                            // رمز ورود صفحه
const fa = n => Number(n).toLocaleString('fa-IR');

const LOVE_TEXT = `سلام عشقم...
از وقتی اومدی تو زندگیم، همه‌چیز قشنگ‌تر شده.
این صفحه‌ی کوچیک، یه گوشه از دنیای بزرگیه که با تو دارم.
مرسی که هستی. مرسی که می‌خندی و دنیام روشن میشه.
قول میدم همیشه همین‌جا، همین‌قدر دوستت داشته باشم. 🌹`;

// عکس‌های واقعی
const REAL = [
  { file: 'r12.jpg', cap: '', orient: 'portrait' },
  { file: 'r2.jpg', cap: '', orient: 'portrait' },
  { file: 'r3.jpg', cap: '', orient: 'square' },
  { file: 'r5.jpg', cap: '', orient: 'portrait' },
  { file: 'r6.jpg', cap: '', orient: 'portrait' },
  { file: 'r7.jpg', cap: '', orient: 'landscape' },
  { file: 'r8.jpg', cap: '', orient: 'landscape' },
  { file: 'r1.jpg', cap: '', orient: 'portrait', pos: '50% 100%' },
  { file: 'r10.jpg', cap: '', orient: 'landscape' },
  { file: 'r11.jpg', cap: '', orient: 'landscape' },
  { file: 'r9.jpg', cap: '', orient: 'landscape' },
  { file: 'r13.jpg', cap: '', orient: 'portrait' }
];

// عکس‌های کارتونی / انیمیشنی
const ANIM = [
  { file: 'a1.jpg', cap: '', orient: 'portrait' },
  { file: 'a2.jpg', cap: '', orient: 'portrait' },
  { file: 'a4.jpg', cap: '', orient: 'portrait' },
  { file: 'a5.jpg', cap: '', orient: 'portrait' },
  { file: 'a8.jpg', cap: '', orient: 'landscape' }
];

// عکس‌های تک‌نفره
const SOLO = [
  { file: 'p1.jpg', orient: 'portrait', pos: '50% 12%' },
  { file: 'p4.jpg', orient: 'portrait', pos: '50% 10%' },
  { file: 'p5.jpg', orient: 'portrait', pos: '50% 8%' },
  { file: 'p2.jpg', orient: 'portrait', pos: '50% 8%' },
  { file: 'p9.jpg', orient: 'portrait', pos: '50% 8%' },
  { file: 'p6.jpg', orient: 'square', pos: '50% 15%' },
  { file: 'p7.jpg', orient: 'square', pos: '50% 15%' },
  { file: 'p8.jpg', orient: 'portrait', pos: '50% 12%' },
  { file: 'p3.jpg', orient: 'portrait', pos: '50% 8%' }
];
// جای‌نگهدار رنگی وقتی عکس نبود
function ph(name) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">`
    + `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">`
    + `<stop offset="0" stop-color="#ffd9e3"/><stop offset="1" stop-color="#f7a8bd"/>`
    + `</linearGradient></defs>`
    + `<rect width="800" height="800" fill="url(#g)"/>`
    + `<text x="400" y="430" font-size="140" text-anchor="middle">❤</text>`
    + `</svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}
function toPhoto(p) {
  return { src: p.file, ph: ph(p.file), cap: p.cap, orient: p.orient, pos: p.pos };
}
const REAL_P = REAL.map(toPhoto);
const ANIM_P = ANIM.map(toPhoto);
const SOLO_P = SOLO.map(toPhoto);

function imgTag(p, extra = '') {
  const style = p.pos ? `style="object-position:${p.pos}"` : '';
  return `<img class="ph-${p.orient || 'square'}" ${style} decoding="async" ${extra}`
    + ` data-src="${p.src}" data-ph="${p.ph}" src="${p.src}" alt="${p.cap}" onerror="imgRetry(this)">`;
}

// اگر اتصال قطع شد، دو بار دیگر تلاش می‌کند و بعد جای‌نگهدار نشان می‌دهد
function imgRetry(img) {
  const tries = (+img.dataset.tries || 0) + 1;
  img.dataset.tries = tries;
  if (tries <= 2) {
    const base = img.dataset.src || img.src;
    setTimeout(() => {
      img.src = base + (base.includes('?') ? '&' : '?') + 'retry=' + tries + '_' + Date.now();
    }, tries * 400);
    return;
  }
  img.onerror = null;
  img.src = img.dataset.ph;
}
window.imgRetry = imgRetry;

// ===== برنامه اصلی (بعد از ورود رمز اجرا می‌شود) =====
function startApp() {
  // بنر دو عکسی
  const bannerEl = document.getElementById('banner');
  REAL_P.slice(0, 2).forEach((p, i) => {
    const b = document.createElement('button');
    b.innerHTML = imgTag(p, 'fetchpriority="high"');
    b.onclick = () => openLb(REAL_P, i);
    bannerEl.appendChild(b);
  });

  // گرید عکس‌های واقعی (۶ قاب، بدون تکرار)
  const grid = document.getElementById('grid');
  REAL_P.slice(2, 8).forEach((p, k) => {
    const i = k + 2;
    const b = document.createElement('button');
    b.className = 'card';
    b.innerHTML = imgTag(p, 'loading="lazy"');
    b.onclick = () => openLb(REAL_P, i);
    grid.appendChild(b);
  });

  // شمارشگر زنده
  function tick() {
    let d = Date.now() - START_DATE.getTime();
    if (d < 0) d = 0;
    const s = Math.floor(d / 1000);
    const sec = s % 60, min = Math.floor(s / 60) % 60;
    const hr = Math.floor(s / 3600) % 24;
    const days = Math.floor(s / 86400);
    const yr = Math.floor(days / 365);
    const rday = days % 365;
    document.getElementById('c-sec').textContent = fa(sec);
    document.getElementById('c-min').textContent = fa(min);
    document.getElementById('c-hour').textContent = fa(hr);
    document.getElementById('c-day').textContent = fa(rday);
    document.getElementById('c-year').textContent = fa(yr);
    document.getElementById('counterLine').textContent =
      `${fa(days)} روز و ${fa(hr)} ساعت و ${fa(min)} دقیقه و ${fa(sec)} ثانیه از شروعمون گذشته ❤`;
  }
  setInterval(tick, 1000); tick();

  // آهنگ: کل فایل یک‌بار دانلود و از blob پخش می‌شود (سازگار با موبایل و Safari)
  const btn = document.getElementById('musicBtn');
  const audio = document.getElementById('bgMusic');
  let playing = false;
  let audioUrl = null;

  async function ensureAudio() {
    if (audioUrl) return;
    const res = await fetch('music.mp3', { cache: 'force-cache' });
    if (!res.ok) throw new Error('music not found');
    const blob = await res.blob();
    audioUrl = URL.createObjectURL(blob);
    audio.preload = 'auto';
    audio.src = audioUrl;
    audio.load();
  }

  btn.onclick = async () => {
    if (playing) {
      audio.pause();
      playing = false;
      btn.textContent = '▶ پخش آهنگمون';
      btn.classList.remove('playing');
      return;
    }
    try {
      btn.textContent = '⏳ در حال آماده‌سازی...';
      await ensureAudio();
      if (audio.ended) audio.currentTime = 0;
      await audio.play();
      playing = true;
      btn.textContent = '⏸ توقف آهنگ';
      btn.classList.add('playing');
    } catch (e) {
      playing = false;
      btn.textContent = '▶ پخش آهنگمون';
      btn.classList.remove('playing');
      alert('پخش آهنگ ممکن نشد. اتصال اینترنت رو چک کن و دوباره بزن.');
    }
  };
  audio.addEventListener('ended', () => {
    playing = false;
    btn.textContent = '▶ پخش آهنگمون';
    btn.classList.remove('playing');
  });

  // لایت‌باکس
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCount = document.getElementById('lbCount');
  let lbList = REAL_P, cur = 0, timer = null, sliding = false;

  function openLb(list, i) {
    lbList = list; cur = i;
    renderLb();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = '';
    stopLbSlide();
  }
  function renderLb() {
    const p = lbList[cur];
    lbImg.className = 'ph-' + (p.orient || 'square');
    lbImg.style.objectPosition = p.pos || '';
    lbImg.dataset.src = p.src;
    lbImg.dataset.ph = p.ph;
    lbImg.dataset.tries = '0';
    lbImg.onerror = () => imgRetry(lbImg);
    lbImg.src = p.src;
    const lbCap = document.getElementById('lbCap');
    lbCap.textContent = '';
    lbCap.style.display = 'none';
    lbCount.textContent = `${fa(cur + 1)} / ${fa(lbList.length)}`;
  }
  function lbGo(step) {
    cur = (cur + step + lbList.length) % lbList.length;
    renderLb();
  }
  document.getElementById('lbClose').onclick = closeLb;
  document.getElementById('lbNext').onclick = () => lbGo(1);
  document.getElementById('lbPrev').onclick = () => lbGo(-1);
  lb.onclick = e => { if (e.target === lb) closeLb(); };
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') lbGo(1);
    if (e.key === 'ArrowRight') lbGo(-1);
  });

  const lbSlideBtn = document.getElementById('lbSlide');
  function stopLbSlide() {
    clearInterval(timer);
    sliding = false;
    lbSlideBtn.textContent = '▶ اسلایدشو';
  }
  lbSlideBtn.onclick = () => {
    if (sliding) { stopLbSlide(); return; }
    sliding = true;
    lbSlideBtn.textContent = '⏸ توقف';
    timer = setInterval(() => lbGo(1), 2500);
  };

  // نوار عکس (اسکرول افقی)
  function buildStrip({ containerId, list, itemClass = 'strip-item' }) {
    const el = document.getElementById(containerId);
    el.innerHTML = '';
    list.forEach((p, i) => {
      const b = document.createElement('button');
      b.className = itemClass;
      b.innerHTML = imgTag(p, 'loading="lazy"');
      b.onclick = () => openLb(list, i);
      el.appendChild(b);
    });
  }
  const memList = REAL_P.slice(8);
  [memList[0], memList[1]] = [memList[1], memList[0]];
  buildStrip({ containerId: 'slides', list: memList, itemClass: 'mem-card' });
  buildStrip({ containerId: 'animSlides', list: ANIM_P });

  // تک‌نگاره‌ها: نوار اسکرول دستی
  const track = document.getElementById('soloTrack');
  SOLO_P.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'solo-card';
    b.innerHTML = imgTag(p, 'loading="lazy"');
    b.onclick = () => openLb(SOLO_P, i);
    track.appendChild(b);
  });

  // پنجره فصل‌ها
  const SEASONS = [
    { key: 'spring', name: 'بهار', icon: '🌸', quote: 'شکوفه‌ها هم عاشق میشن', parts: 26,
      photos: ['q1.jpg', 'q2.jpg', 'q3.jpg', 'q4.jpg'] },
    { key: 'summer', name: 'تابستان', icon: '☀️', quote: 'گرمای دستات', parts: 18,
      photos: ['u1.jpg', 'u2.jpg', 'u3.jpg', 'u4.jpg'] },
    { key: 'autumn', name: 'پاییز', icon: '🍂', quote: 'برگ‌ریزان دلم', parts: 22,
      photos: ['v1.jpg', 'v2.jpg', 'v3.jpg', 'v4.jpg'] },
    { key: 'winter', name: 'زمستان', icon: '❄️', quote: 'هوای سرد، آغوش گرم', parts: 34,
      photos: ['w1.jpg', 'w2.jpg', 'w3.jpg'] }
  ];
  const seasonModal = document.getElementById('seasonModal');
  const seasonBanner = document.getElementById('seasonBanner');
  const seasonParts = document.getElementById('seasonParts');
  const seasonTitle = document.getElementById('seasonTitle');
  const seasonGrid = document.getElementById('seasonGrid');
  const seasonCount = document.getElementById('seasonCount');
  let seasonIdx = 0;

  function showSeason(n) {
    seasonIdx = (n + SEASONS.length) % SEASONS.length;
    const s = SEASONS[seasonIdx];

    seasonBanner.className = 'season-banner ' + s.key;
    seasonBanner.querySelector('.sun').style.display = s.key === 'summer' ? 'block' : 'none';
    seasonBanner.querySelector('.snowground').style.display = s.key === 'winter' ? 'block' : 'none';
    seasonTitle.innerHTML = `${s.icon} <span>${s.name}</span>`;

    seasonParts.innerHTML = '';
    for (let k = 0; k < s.parts; k++) {
      const sp = document.createElement('span');
      sp.style.right = (Math.random() * 100) + '%';
      sp.style.animationDuration = (4 + Math.random() * 5).toFixed(1) + 's';
      sp.style.animationDelay = (-Math.random() * 8).toFixed(1) + 's';
      sp.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);
      seasonParts.appendChild(sp);
    }

    seasonGrid.innerHTML = '';
    if (s.photos.length) {
      const list = s.photos.map(f => toPhoto({ file: f, orient: 'landscape' }));
      list.forEach((p, i) => {
        const b = document.createElement('button');
        b.className = 'card';
        b.innerHTML = imgTag(p, 'loading="lazy"');
        b.onclick = () => { closeSeason(); openLb(list, i); };
        seasonGrid.appendChild(b);
      });
    } else {
      const d = document.createElement('div');
      d.className = 'soon';
      d.textContent = 'عکس‌های این فصل به‌زودی...';
      seasonGrid.appendChild(d);
    }

    seasonCount.textContent = `${fa(seasonIdx + 1)} از ${fa(SEASONS.length)}`;
  }

  function openSeason() {
    showSeason(0);
    seasonModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeSeason() {
    seasonModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.getElementById('seasonsBtn').onclick = openSeason;
  document.getElementById('seasonClose').onclick = closeSeason;
  document.getElementById('seasonNext').onclick = () => showSeason(seasonIdx + 1);
  document.getElementById('seasonPrev').onclick = () => showSeason(seasonIdx - 1);
  seasonModal.onclick = e => { if (e.target === seasonModal) closeSeason(); };
  document.addEventListener('keydown', e => {
    if (seasonModal.hidden) return;
    if (e.key === 'Escape') closeSeason();
    if (e.key === 'ArrowLeft') showSeason(seasonIdx + 1);
    if (e.key === 'ArrowRight') showSeason(seasonIdx - 1);
  });

  // نامه عاشقانه
  const loveModal = document.getElementById('loveModal');
  const loveTextEl = document.getElementById('loveText');
  const burstEl = document.getElementById('burst');
  let typeTimer = null;

  document.getElementById('loveBtn').onclick = () => {
    loveModal.hidden = false;
    document.body.style.overflow = 'hidden';
    clearInterval(typeTimer);
    loveTextEl.textContent = '';
    let i = 0;
    typeTimer = setInterval(() => {
      loveTextEl.textContent = LOVE_TEXT.slice(0, ++i);
      if (i >= LOVE_TEXT.length) clearInterval(typeTimer);
    }, 45);

    burstEl.innerHTML = '';
    const emojis = ['❤', '💗', '💖', '🌹', '✨', '💕'];
    for (let k = 0; k < 26; k++) {
      const sp = document.createElement('span');
      sp.textContent = emojis[k % emojis.length];
      sp.style.right = (5 + Math.random() * 90) + '%';
      sp.style.animationDelay = (Math.random() * 0.7) + 's';
      sp.style.fontSize = (14 + Math.random() * 22) + 'px';
      burstEl.appendChild(sp);
    }
  };
  function closeLove() {
    loveModal.hidden = true;
    document.body.style.overflow = '';
    clearInterval(typeTimer);
  }
  document.getElementById('loveClose').onclick = closeLove;
  loveModal.onclick = e => { if (e.target === loveModal) closeLove(); };
}

// ===== قفل ورود =====
(function gate() {
  const overlay = document.getElementById('gate');
  const input = document.getElementById('gateCode');
  const err = document.getElementById('gateErr');
  const btnGo = document.getElementById('gateBtn');

  if (sessionStorage.getItem('unlocked') === '1') {
    overlay.remove();
    document.body.classList.remove('locked');
    startApp();
    return;
  }

  document.body.classList.add('locked');
  setTimeout(() => input.focus(), 300);

  function tryUnlock() {
    if (input.value.trim() === PASSCODE) {
      sessionStorage.setItem('unlocked', '1');
      overlay.classList.add('ok');
      document.body.classList.remove('locked');
      setTimeout(() => overlay.remove(), 350);
      startApp();
      return;
    }
    err.textContent = 'رمز اشتباهه، دوباره تلاش کن';
    input.value = '';
    input.focus();
    overlay.querySelector('.gate-card').classList.remove('shake');
    void overlay.querySelector('.gate-card').offsetWidth;
    overlay.querySelector('.gate-card').classList.add('shake');
  }

  btnGo.onclick = tryUnlock;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });
})();
