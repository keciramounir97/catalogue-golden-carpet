const carpets = [
['images/red-gold-geometric-mosque-carpet.jpg','red','الأحمر بزخارف ذهبية','نقوش هندسية ذهبية تمتد بين صفوف الصلاة.'],
['images/turquoise-ornamental-mosque-carpet.jpg','teal','الفيروزي المزخرف','درجات فيروزية مع إطار زخرفي فاتح.'],
['images/emerald-two-tone-mosque-carpet.jpg','green','الأخضر بدرجتين','تناوب الأخضر الفاتح والداكن مع نقوش هندسية.'],
['images/burgundy-fine-border-mosque-carpet.jpg','red','العنابي بخطوط رفيعة','صفوف عنابية تفصلها خطوط زخرفية فاتحة.'],
['images/emerald-geometric-border-detail.jpg','green','الزمردي بإطار هندسي','تفاصيل النقوش الفاتحة على أرضية خضراء.'],
['images/turquoise-star-border-mosque-carpet.jpg','teal','الفيروزي بنقشة النجوم','زخارف نجمية تحيط بالصفوف الفيروزية.'],
['images/burgundy-gold-border-wide-view.jpg','red','العنابي بإطار ذهبي','منظر واسع للصفوف والزخارف الذهبية.'],
['images/emerald-geometric-border-closeup.jpg','green','تفاصيل المجموعة الخضراء','نظرة أقرب إلى الإطار الهندسي وتدرّج اللون.'],
['images/turquoise-mosque-interior.jpg','teal','الفيروزي داخل المكان','امتداد الصفوف بين أعمدة المسجد.'],
['images/burgundy-prayer-rows-wide-view.jpg','red','امتداد الصفوف العنابية','خطوط متوازية وزخارف دقيقة بألوان فاتحة.'],
['images/burgundy-gold-star-border-closeup.jpg','red','تفاصيل النقوش الذهبية','نظرة قريبة إلى الزخارف النجمية على اللون العنابي.'],
["images/turquoise-plain-prayer-hall-wide.jpg", "teal", "الفيروزي بخطوط هادئة", "صفوف بسيطة بلون فيروزي داخل قاعة الصلاة."],
["images/turquoise-plain-prayer-hall-columns.jpg", "teal", "الفيروزي بين الأعمدة", "تناسق الزربية الفيروزية مع أعمدة القاعة."],
["images/turquoise-plain-prayer-hall-entrance.jpg", "teal", "الفيروزي عند المدخل", "منظر للصفوف الفيروزية باتجاه مدخل القاعة."],
["images/blue-star-border-staircase-landing.jpg", "teal", "الأزرق على بسطة الدرج", "زخارف نجمية تمتد من البسطة إلى الدرج."],
["images/turquoise-carpet-roll-showroom.jpg", "teal", "رول الزربية الفيروزية", "نظرة قريبة إلى اللون والنقشة داخل المعرض."],
["images/blue-star-border-staircase-top-view.jpg", "teal", "الدرج الأزرق من الأعلى", "امتداد الإطار الزخرفي على درجات السلم."],
["images/blue-star-border-staircase-front-view.jpg", "teal", "الدرج الأزرق من الأمام", "الزربية الزرقاء بإطار نجمي فاتح."],
["images/turquoise-floral-prayer-rows-portrait.jpg", "teal", "صفوف الفيروزي المزخرف", "زخارف فاتحة تبرز امتداد صفوف الصلاة."],
["images/turquoise-floral-prayer-hall-panorama.jpg", "teal", "قاعة الفيروزي الواسعة", "مشهد كامل للصفوف والأعمدة داخل المسجد."],
["images/turquoise-floral-prayer-rows-side-view.jpg", "teal", "الفيروزي من زاوية أخرى", "تدرجات اللون وتفاصيل الإطار بين الأعمدة."],
["images/grey-material-layer-closeup.jpg", "grey", "تفاصيل طبقة الخامة", "صورة قريبة لبنية طبقة الخامة."],
["images/grey-material-roll-showroom.jpg", "grey", "رول الخامة الرمادية", "عرض للخامة الرمادية في شكل رول."],
["images/green-chain-border-carpet-roll.jpg", "green", "الأخضر بإطار متصل", "زربية خضراء بخط زخرفي متصل بلون فاتح."],
["images/emerald-star-border-carpet-roll.jpg", "green", "رول الزمردي المزخرف", "نقشة نجمية فاتحة على اللون الأخضر."],
["images/emerald-white-border-mosque-columns.jpg", "green", "الزمردي بين الأعمدة البيضاء", "أخضر مشبع مع زخارف هندسية فاتحة."],
["images/emerald-white-border-prayer-rows.jpg", "green", "صفوف الزمردي بإطار أبيض", "تناغم الصفوف الخضراء والزخارف البيضاء."],
["images/emerald-two-tone-prayer-aisle-portrait.jpg", "green", "الممر الزمردي بدرجتين", "تدرّج الأخضر بين الممر وصفوف الصلاة."],
["images/emerald-two-tone-prayer-hall-panorama.jpg", "green", "المجموعة الخضراء داخل المسجد", "منظر واسع للألوان الخضراء المتناسقة."],
["images/burgundy-fine-border-mosque-panorama.jpg", "red", "العنابي في قاعة الأقواس", "منظر بانورامي للصفوف العنابية داخل القاعة."]
].map(([image,color,title,description],index)=>({image,color,title,description,reference:`GC-${String(index+1).padStart(2,'0')}`}));

const gallery = document.querySelector('#gallery');
const viewer = document.querySelector('#viewer');
const colorNames = { red: 'أحمر وعنابي', green: 'أخضر زمردي', teal: 'فيروزي', grey: 'تفاصيل الخامات' };
let visible = carpets;
let current = 0;
let opener = null;
let activeFilter = 'all';
const search = document.querySelector('#catalogue-search');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const normalize = text => text.normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').toLowerCase();

function render(filter = activeFilter) {
  activeFilter = filter;
  const query = normalize(search.value.trim());
  visible = carpets.filter(item => (filter === 'all' || item.color === filter) && normalize(item.title + ' ' + item.description + ' ' + item.reference + ' ' + colorNames[item.color]).includes(query));
  document.querySelector('#empty-state').hidden = visible.length !== 0;
  gallery.replaceChildren();
  document.querySelector('#count').textContent = `${visible.length} صورة في المجموعة`;
  visible.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card';
    button.dataset.color = item.color;
    button.setAttribute('aria-label', `${item.title} — عرض التفاصيل والخامات الثلاث`);
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = `
      <span class="card-image">
        <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async" width="600" height="450">
        <span class="view-label" aria-hidden="true">⤢</span>
      </span>
      <span class="card-content">
        <span class="card-meta"><span class="card-title">${item.title}</span><span class="reference" dir="ltr">${item.reference}</span></span>
        <span class="card-description">${item.description}</span>
        <span class="card-footer"><span class="material-badge">${item.color === 'grey' ? 'تفاصيل الخامة' : 'متوفر بـ 3 خامات'}</span><span class="card-action">اكتشف التفاصيل <span aria-hidden="true">↖</span></span></span>
      </span>`;
    button.addEventListener('click', () => {
      current = index;
      opener = button;
      showPhoto();
      viewer.showModal();
      viewer.scrollTop = 0;
    });
    gallery.append(button);
  });
  if (!reducedMotion.matches) gallery.animate([{opacity: .3, transform: 'translateY(8px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 260, easing: 'ease-out'});
}

function showPhoto() {
  const item = visible[current];
  document.querySelector('#photo').src = item.image;
  document.querySelector('#photo').alt = item.title;
  document.querySelector('#photo-title').textContent = item.title;
  document.querySelector('#photo-description').textContent = item.description;
  document.querySelector('#photo-color').textContent = colorNames[item.color];
  document.querySelector('#photo-reference').textContent = item.reference;
  document.querySelector('#model-whatsapp').href = 'https://wa.me/213776844501?text=' + encodeURIComponent('السلام عليكم، أود الاستفسار عن ' + item.title + ' (' + item.reference + ') والخامات المتوفرة.');
  document.querySelector('#photo-original').href = item.image;
  document.querySelector('#availability-title').innerHTML = item.color === 'grey' ? 'خامات المجموعة الثلاث' : '<span aria-hidden="true">✓</span> متوفر بـ 3 خامات';
  document.querySelector('.materials-intro').textContent = item.color === 'grey' ? 'للاستفسار عن هذه الخامة، تواصل معنا.' : 'هذا الموديل متوفر بالخامات التالية:';
  if (!reducedMotion.matches) document.querySelector('.viewer-details').animate([{opacity: .4}, {opacity: 1}], {duration: 200});
  document.querySelector('#position').textContent = `${current + 1} / ${visible.length}`;
}

function step(direction) {
  current = (current + direction + visible.length) % visible.length;
  showPhoto();
}

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(other => {
      other.setAttribute('aria-pressed', String(other === button));
    });
    render(button.dataset.filter);
  });
});

document.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const rect = viewer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
});
document.querySelector('#previous').addEventListener('click', () => step(-1));
document.querySelector('#next').addEventListener('click', () => step(1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); step(1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); step(-1); }
});
render();

search.addEventListener('input', () => render());
document.querySelector('#reset-search').addEventListener('click', () => {
  search.value = '';
  document.querySelector('[data-filter="all"]').click();
  search.focus();
});
// Horizontal swipes change the photo without interfering with vertical scrolling.
let touchStart = null;
const photoArea = document.querySelector('.viewer-image');
photoArea.addEventListener('touchstart', event => {
  if (event.touches.length !== 1) { touchStart = null; return; }
  touchStart = {x: event.touches[0].clientX, y: event.touches[0].clientY};
}, {passive: true});
photoArea.addEventListener('touchend', event => {
  if (!touchStart || !event.changedTouches.length) return;
  const dx = event.changedTouches[0].clientX - touchStart.x;
  const dy = event.changedTouches[0].clientY - touchStart.y;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  touchStart = null;
}, {passive: true});
const heroChoices = [
  ['images/red-gold-geometric-mosque-carpet.jpg', 'الأحمر والزخارف الذهبية'],
  ['images/emerald-two-tone-prayer-hall-panorama.jpg', 'الأخضر الزمردي بدرجتين'],
  ['images/turquoise-floral-prayer-hall-panorama.jpg', 'الفيروزي والزخارف النجمية']
];
document.querySelectorAll('[data-hero]').forEach(button => button.addEventListener('click', () => {
  const [src, caption] = heroChoices[Number(button.dataset.hero)];
  const photo = document.querySelector('.hero-photo > img');
  photo.src = src; photo.alt = caption;
  document.querySelector('.hero-photo figcaption strong').textContent = caption;
  document.querySelectorAll('[data-hero]').forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  if (!reducedMotion.matches) photo.animate([{opacity: .35, transform: 'scale(1.025)'}, {opacity: 1, transform: 'scale(1)'}], {duration: 420});
}));
