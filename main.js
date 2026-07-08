// ============ أدوات مساعدة ============
function youtubeEmbedUrl(url){
  try{
    const u = new URL(url);
    let id = u.searchParams.get('v');
    if(!id && u.hostname.includes('youtu.be')){
      id = u.pathname.replace('/', '');
    }
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }catch(e){
    return url;
  }
}

function totalLessons(){
  return COURSE_UNITS.reduce((sum, u) => sum + u.lessons.length, 0);
}

// ============ الصفحة الرئيسية ============
function renderHomeUnits(){
  const grid = document.getElementById('unitsGrid');
  if(!grid) return;
  grid.innerHTML = COURSE_UNITS.map((unit, i) => `
    <article class="unit-card">
      <span class="num">وحدة ${String(i+1).padStart(2,'0')}</span>
      <h3>${unit.title}</h3>
      <p>${unit.description}</p>
    </article>
  `).join('');
}

function renderHomeStats(){
  const el = document.getElementById('statUnits');
  const el2 = document.getElementById('statLessons');
  const el3 = document.getElementById('statFiles');
  if(el) el.textContent = COURSE_UNITS.length;
  if(el2) el2.textContent = totalLessons();
  if(el3) el3.textContent = (typeof COURSE_FILES !== 'undefined') ? COURSE_FILES.length : 0;
}

// ============ صفحة الدروس ============
function renderLessons(){
  const container = document.getElementById('unitsAccordion');
  if(!container) return;

  container.innerHTML = COURSE_UNITS.map((unit, ui) => `
    <details class="unit-block" ${ui === 0 ? 'open' : ''}>
      <summary>
        <span>${unit.title}</span>
        <span class="meta">${unit.lessons.length} دروس</span>
        <span class="chev">+</span>
      </summary>
      <div class="lesson-list">
        ${unit.lessons.map((lesson, li) => `
          <div class="lesson-row">
            <span class="play">▶</span>
            <div>
              <h4>${lesson.title}</h4>
              <span class="dur">${lesson.duration}</span>
            </div>
            <a href="#" class="watch" data-unit="${ui}" data-lesson="${li}">مشاهدة</a>
          </div>
        `).join('')}
      </div>
    </details>
  `).join('');

  container.querySelectorAll('.watch').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const u = e.target.dataset.unit;
      const l = e.target.dataset.lesson;
      const lesson = COURSE_UNITS[u].lessons[l];
      openVideo(lesson);
    });
  });
}

// ============ نافذة الفيديو ============
function openVideo(lesson){
  const modal = document.getElementById('videoModal');
  const box = document.getElementById('videoBox');
  if(!modal || !box) return;

  if(lesson.youtube){
    box.innerHTML = `<iframe src="${youtubeEmbedUrl(lesson.youtube)}" allow="autoplay; encrypted-media" allowfullscreen title="${lesson.title}"></iframe>`;
  }else if(lesson.file){
    box.innerHTML = `<video src="${lesson.file}" controls autoplay></video>`;
  }else{
    box.innerHTML = `<p style="color:#fff;padding:20px;">لا يوجد فيديو مرتبط بهذا الدرس بعد.</p>`;
  }
  modal.classList.add('open');
}

function closeVideo(){
  const modal = document.getElementById('videoModal');
  const box = document.getElementById('videoBox');
  if(!modal || !box) return;
  box.innerHTML = '';
  modal.classList.remove('open');
}

// ============ صفحة الملفات ============
function renderFiles(){
  const grid = document.getElementById('filesGrid');
  if(!grid || typeof COURSE_FILES === 'undefined') return;
  grid.innerHTML = COURSE_FILES.map(f => `
    <a class="file-card" href="${f.href}" download>
      <span class="ico">PDF</span>
      <span class="info">
        <h4>${f.title}</h4>
        <span>${f.meta}</span>
      </span>
    </a>
  `).join('');
}

// ============ تشغيل عند تحميل الصفحة ============
document.addEventListener('DOMContentLoaded', () => {
  renderHomeUnits();
  renderHomeStats();
  renderLessons();
  renderFiles();

  const modalClose = document.getElementById('videoClose');
  if(modalClose) modalClose.addEventListener('click', closeVideo);
  const modal = document.getElementById('videoModal');
  if(modal){
    modal.addEventListener('click', (e) => {
      if(e.target === modal) closeVideo();
    });
  }
});
