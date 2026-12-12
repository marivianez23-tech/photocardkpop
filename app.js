(() => {
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const samples = {};
const config = window.LOJA || {};
const prices = {basico:'Básico • R$ 10,00', premium:'Premium • R$ 27,00', oferta:'Premium • R$ 19,90'};
$$('[data-days]').forEach(el => el.textContent=config.diasGarantia || 30);
const rail = $('.rail'), modal = $('#modal'), content = $('#content');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateRail(){
  const end = rail.scrollWidth-rail.clientWidth;
  $('#prev').disabled=rail.scrollLeft<=2;
  $('#next').disabled=rail.scrollLeft>=end-2;
  $('.track b').style.width=100*(rail.scrollLeft+rail.clientWidth)/rail.scrollWidth+'%';
}
function moveBy(dir){
  const [first,second] = $$('.cover:not([hidden])');
  if(!second)return;
  const step=second.offsetLeft-first.offsetLeft;
  rail.scrollBy({left:dir*step*Math.max(1,Math.floor(rail.clientWidth/step)),behavior:reduced?'auto':'smooth'});
}
$('#prev').onclick=()=>moveBy(-1);
$('#next').onclick=()=>moveBy(1);
rail.addEventListener('scroll',updateRail,{passive:true});
window.addEventListener('resize',updateRail);
$$('.filters button').forEach(button=>button.onclick=()=>{
  $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  $$('.cover').forEach(card=>card.hidden=button.textContent!=='Todos' && card.dataset.cat!==button.textContent);
  rail.scrollLeft=0;
  updateRail();
});
updateRail();
let resultTimer, activeCard;
function show(mode){
  clearTimeout(resultTimer);
  modal.dataset.mode=mode;
  content.replaceChildren($('#'+mode).content.cloneNode(true));
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
function sample(card){
  activeCard=card;
  modal.dataset.mode='sample';
  content.innerHTML='<h2 id="modalTitle"></h2><img class="sheet" alt=""><div class="sheetNav"><button>Página 1</button><button>Página 2</button></div><p></p><a href="#planos" class="btn" data-dismiss>Ver planos</a>';
  const name=card.querySelector('b').textContent;
  $('#modalTitle').textContent=name;
  $('#content p').textContent=card.dataset.cat==='Premium'?'Incluído no Premium':'Incluído no Básico e no Premium';
  const pages=$$('.sheetNav button');
  pages.forEach((btn,j)=>btn.onclick=()=>{
    const file='sample'+activeCard.dataset.no+'-'+j+'.webp';
    $('.sheet').src=samples[file]||'assets/'+file;
    $('.sheet').alt='Amostra de '+name+' • página '+(j+1);
    pages.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  });
  pages[0].click();
  modal.showModal();
  modal.scrollTop=0;
}
function hide(){
  clearTimeout(resultTimer);
  modal.close();
}
$('.close').onclick=hide;
modal.addEventListener('cancel',()=>clearTimeout(resultTimer));
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const box=modal.getBoundingClientRect();
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)hide();
});
function save(key){try{sessionStorage.setItem('kclub:'+key,'1')}catch{}}
function seen(key){try{return sessionStorage.getItem('kclub:'+key)==='1'}catch{return false}}
let bought=seen('checkout'),shown=seen('roleta');
function checkout(key){
  let target;
  try{
    target=new URL(config[key]);
    if(target.protocol!=='https:')throw Error();
  }catch{
    show('demo');
    $('#modalTitle').textContent=prices[key];
    return;
  }
  const tags=new URLSearchParams(location.search);
  for(const [k,v] of tags)if(/^(utm_\w+|src|sck|fbclid|gclid|ttclid)$/i.test(k)&&!target.searchParams.has(k))target.searchParams.set(k,v);
  bought=true;
  save('checkout');
  hide();
  location.assign(target.href);
}
function spin(){
  const btn=$('#spin');
  if(btn.disabled)return;
  btn.disabled=true;
  btn.textContent='Revelando oferta…';
  $('.wheel').style.transform='rotate(1800deg)';
  resultTimer=setTimeout(()=>{if(modal.open&&modal.dataset.mode==='wheel')show('prize')},reduced?120:3760);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('a,button');
  if(!el)return;
  if(el.hasAttribute('data-dismiss'))hide();
  if(el.dataset.open)show(el.dataset.open);
  if(el.dataset.buy)checkout(el.dataset.buy);
  if(el.matches('.cover'))sample(el);
  if(el.id==='spin')spin();
});
const start=Date.now();
function exitOffer(){
  if(!config.roleta||bought||shown||modal.open||document.hidden)return;
  shown=true;
  save('roleta');
  show('wheel');
}
document.addEventListener('mouseout',e=>{
  if(e.clientY<=0&&!e.relatedTarget&&matchMedia('(pointer:fine)').matches&&Date.now()-start>2400)exitOffer();
});
let lastY=scrollY, highest=scrollY,up=0,lastTouch=0;
document.addEventListener('touchmove',()=>lastTouch=Date.now(),{passive:true});
function scrollUpdate(){
  const y=window.scrollY;
  const rect=$('#planos').getBoundingClientRect();
  $('#sticky').hidden=$('.hero').getBoundingClientRect().bottom>0 || (rect.top<innerHeight&&rect.bottom>0) || $('.closing').getBoundingClientRect().top<innerHeight;
  highest=Math.max(y,highest);
  up=y<lastY?up+lastY-y:0;
  if(innerWidth<=800&&Date.now()-lastTouch<850&&Date.now()-start>9000&&highest>innerHeight*.85&&up>165&&y<innerHeight*.55)exitOffer();
  lastY=y;
}
window.addEventListener('scroll',scrollUpdate,{passive:true});
window.addEventListener('resize',scrollUpdate);
scrollUpdate();
})();
