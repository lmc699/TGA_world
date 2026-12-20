const cards = [...document.querySelectorAll('.person-card')];
const filters = [...document.querySelectorAll('.filter')];
const search = document.getElementById('person-search');
const empty = document.getElementById('empty-state');
function applyFilters(){
  const active = document.querySelector('.filter.active')?.dataset.filter || 'all';
  const query = (search.value || '').trim().toLowerCase();
  let visible = 0;
  cards.forEach(card=>{
    const matchGroup = active === 'all' || card.dataset.group === active;
    const matchText = (card.dataset.name + ' ' + card.dataset.role + ' ' + card.dataset.story).toLowerCase().includes(query);
    const show = matchGroup && matchText;
    card.hidden = !show;
    if(show) visible++;
  });
  empty.hidden = visible !== 0;
}
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.toggle('active',item===btn));
  applyFilters();
}));
search.addEventListener('input',applyFilters);

const modal = document.getElementById('profile-modal');
const modalPortrait = document.getElementById('modal-portrait');
function openProfile(card){
  document.getElementById('modal-role').textContent = card.dataset.role;
  document.getElementById('modal-name').textContent = card.dataset.name;
  document.getElementById('modal-story').textContent = card.dataset.story;
  modalPortrait.innerHTML = '<span>PORTRAIT<br>NOT UPLOADED</span>';
  const src = card.dataset.image;
  if(src){
    const img = new Image();
    img.src = src;
    img.alt = card.dataset.name;
    img.onload = ()=>{modalPortrait.innerHTML='';modalPortrait.appendChild(img);};
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
cards.forEach(card=>card.addEventListener('click',()=>openProfile(card)));
modal.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{
  const isOpen=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(isOpen));
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
}));

// Local character images are optional. If a file is not present, the designed placeholder remains visible.
cards.forEach(card=>{
  const portrait=card.querySelector('.portrait');
  const src=card.dataset.image;
  if(!src)return;
  const img=new Image();
  img.src=src;
  img.alt=card.dataset.name;
  img.onload=()=>{portrait.querySelector('.portrait-placeholder')?.remove();portrait.appendChild(img);};
});
