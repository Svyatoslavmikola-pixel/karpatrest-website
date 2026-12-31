const $=s=>document.querySelector(s),grid=$('#galleryGrid'),more=$('#loadMore'),box=$('#lightbox'),big=box.querySelector('img');
let list=photos,shown=0,cur=0;
function el(tag,parent){const e=document.createElement(tag);parent.appendChild(e);return e}
function show(i){cur=(i+list.length)%list.length;big.src=list[cur].src;big.alt=list[cur].alt;box.classList.add('open')}
function add(){list.slice(shown,shown+12).forEach((p,k)=>{const i=shown+k,b=el('button',grid),im=el('img',b);im.loading='lazy';im.src=p.src;im.alt=p.alt;im.onerror=()=>b.remove();b.onclick=()=>show(i)});shown+=12;more.hidden=shown>=list.length}
[ALL,...new Set(photos.map(p=>p.c))].forEach((c,n)=>{const b=el('button',$('#chips'));b.textContent=c;b.setAttribute('aria-pressed',!n);b.onclick=()=>{document.querySelectorAll('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));list=n?photos.filter(p=>p.c===c):photos;shown=0;grid.textContent='';add()}});
more.onclick=add;
box.onclick=e=>{const d=e.target.dataset.d;if(d==='0'||e.target===box)box.classList.remove('open');else if(d)show(cur+ +d)};
document.onkeydown=e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')box.classList.remove('open');if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)};
$('#year').textContent=new Date().getFullYear();add();
