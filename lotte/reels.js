
const slots=[{"title": "그 시절 호떡 광고", "src": "sound-13.mp4", "poster": "13.jpg", "duration": "0:20", "wide": true}, {"title": "긴 밤 끝에 떠오른 호떡", "src": "sound-6.mp4", "poster": "6.jpg", "duration": "0:26", "wide": false}, {"title": "꿀호떡에 꽂은 이어폰", "src": "sound-2.mp4", "poster": "2.jpg", "duration": "0:32", "wide": false}, {"title": "한 입씩 모여 완성된 별", "src": "sound-10.mp4", "poster": "10.jpg", "duration": "0:50", "wide": true}, {"title": "호떡 래퍼", "src": "sound-15.mp4", "poster": "15.jpg", "duration": "0:25", "wide": false}, {"title": "호떡이 된 달", "src": "sound-11.mp4", "poster": "11.jpg", "duration": "0:18", "wide": false}, {"title": "공주의 날", "src": "sound-4.mp4", "poster": "4.jpg", "duration": "0:35", "wide": false}, {"title": "호떡 굽는 소리", "src": "sound-9.mp4", "poster": "9.jpg", "duration": "0:19", "wide": true}, {"title": "호떡당 UFO", "src": "sound-12.mp4", "poster": "12.jpg", "duration": "0:18", "wide": false}, {"title": "캠퍼스에 쏟아진 호떡", "src": "sound-3.mp4", "poster": "3.jpg", "duration": "0:25", "wide": false}, {"title": "시험장에 나타난 AI 안경", "src": "sound-1.mp4", "poster": "1.jpg", "duration": "0:28", "wide": false}, {"title": "수능 끝나면 뭐 하지?", "src": "sound-7.mp4", "poster": "7.jpg", "duration": "0:48", "wide": false}, {"title": "호떡을 들고 어디까지?", "src": "sound-16.mp4", "poster": "16.jpg", "duration": "0:51", "wide": false}, {"title": "옵세션 오마주", "src": "sound-8.mp4", "poster": "8.jpg", "duration": "0:38", "wide": false}, {"title": "우리 집 호떡 시트콤", "src": "sound-14.mp4", "poster": "14.jpg", "duration": "0:30", "wide": false}];
const el=id=>document.getElementById(id),gallery=el('gallery'),pad=n=>String(n).padStart(2,'0');
let start=0,size=0,down;
const modal=document.querySelector('dialog'),video=modal.querySelector('video');
let selected=0;
function openFilm(n){
 selected=(n+slots.length)%slots.length;
 const f=slots[selected];
 modal.classList.toggle('wide',f.wide);
 el('filmTitle').textContent=f.title;
 el('now').textContent=pad(selected+1)+' / 15';
 video.removeAttribute('poster');
 video.src=f.src;
 if(!modal.open)modal.showModal();
 video.play().catch(()=>{if(video.paused)video.preload='metadata'});
}
const featuredFilm = document.querySelector('[data-featured-film]');
featuredFilm.addEventListener('click', event => {
  if (!modal.showModal || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const index = slots.findIndex(film => film.src === featuredFilm.getAttribute('href'));
  if (index < 0) return;
  event.preventDefault();
  openFilm(index);
});
el('backFilm').onclick=()=>openFilm(selected-1);
el('forwardFilm').onclick=()=>openFilm(selected+1);
modal.querySelector('button').onclick=()=>modal.close();
modal.onclose = () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (gallery.contains(document.activeElement)) {
    if (selected < start || selected >= start + size) render(Math.floor(selected / size));
    el('films').children[selected - start]?.focus({preventScroll: true});
  }
};
modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()};
function render(page){
 const total=Math.ceil(slots.length/size);
 page=(page+total)%total;start=page*size;
 const end=Math.min(start+size,slots.length);
 gallery.classList.add('ready');
 el('range').textContent=pad(start+1)+' – '+pad(end)+' / 15';
 el('films').replaceChildren();
 slots.slice(start,end).forEach((f,i)=>{
 const pos=start+i,card=document.createElement('button');
 card.className='film';card.setAttribute('aria-label',f.title+' 재생');
 card.innerHTML='<span class="poster"><img loading="lazy" alt="" src="'+f.poster+'"><small>'+f.duration+'</small></span>';
 card.append(f.title);card.onclick=()=>openFilm(pos);
 el('films').append(card)
 });
 el('status').textContent='대표 릴스 15편';
 if(el('pages').children.length!==total){
 el('pages').replaceChildren();
 for(let i=0;i<total;i++){const b=document.createElement('button');b.setAttribute('aria-label',(i*size+1)+'번부터 보기');b.onclick=()=>render(i);el('pages').append(b)}}
 Array.from(el('pages').children).forEach((b,i)=>b.setAttribute('aria-current',String(i===page)))
}
function layout(){let n=Number(getComputedStyle(gallery).getPropertyValue('--n'));if(size!==n){size=n;render(Math.floor(start/n))}}
layout();window.addEventListener('resize',layout);
const shift=d=>render(start/size+d);
el('prev').onclick=()=>shift(-1);el('next').onclick=()=>shift(1);
gallery.onkeydown=e=>{if(e.key==='ArrowRight')shift(1);if(e.key==='ArrowLeft')shift(-1)};
gallery.ontouchstart=e=>down=e.touches[0];
gallery.ontouchend=e=>{if(!down)return;let t=e.changedTouches[0],x=down.clientX-t.clientX;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(down.clientY-t.clientY))shift(Math.sign(x));down=null}
