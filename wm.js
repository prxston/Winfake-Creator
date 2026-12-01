const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],
el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
function toast(m){const t=el('div','toast');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),4000)}

// Gerenciador de janelas: arrastar, redimensionar, minimizar, maximizar, fechar, z-index
const WM={z:10,list:[],host:null,act:null,onchange(){},
drag(h,t,done){ // h = alça, t = elemento movido (mouse e toque via Pointer Events)
 h.addEventListener('pointerdown',e=>{
  if(e.button||e.target.closest('button,input,select')||t.classList.contains('max'))return;
  const sx=e.clientX,sy=e.clientY,ox=t.offsetLeft,oy=t.offsetTop;let mv=false;h.setPointerCapture(e.pointerId);
  const m=p=>{const dx=p.clientX-sx,dy=p.clientY-sy;if(Math.hypot(dx,dy)>4)mv=true;if(!mv)return;
   t.style.left=Math.max(60-t.offsetWidth,Math.min(innerWidth-60,ox+dx))+'px';t.style.top=Math.max(0,oy+dy)+'px'};
  const u=()=>{['pointermove','pointerup','pointercancel'].forEach((k,i)=>h.removeEventListener(k,i?u:m));done&&done(mv)};
  h.addEventListener('pointermove',m);h.addEventListener('pointerup',u);h.addEventListener('pointercancel',u)})},
create(o){
 const ex=o.id&&this.list.find(w=>w.id===o.id);if(ex){this.show(ex);return ex}
 const n=el('div','win'),W=Math.min(o.w||520,innerWidth-16),H=Math.min(o.h||340,innerHeight-130),k=this.list.length;
 n.style.cssText=`width:${W}px;height:${H}px;left:${Math.max(8,Math.min(innerWidth-W-8,40+k*28%200))}px;top:${50+k*24%160}px`;
 n.innerHTML='<div class="tb"><span class="tt"></span><div class="ctl"><button data-k="m" title="Minimizar">&#8211;</button><button data-k="z" title="Maximizar">&#9633;</button><button data-k="x" title="Fechar">&#10005;</button></div></div><div class="bd"></div><i class="r e"></i><i class="r s"></i><i class="r se"></i>';
 $('.tt',n).textContent=o.title;const bd=$('.bd',n);typeof o.body==='string'?bd.innerHTML=o.body:bd.append(o.body);
 const w={id:o.id,n,title:o.title,refresh:o.refresh};this.list.push(w);
 n.addEventListener('pointerdown',()=>this.focus(w),true);
 $('.ctl',n).onclick=e=>{const c=e.target.dataset.k;c==='x'?this.close(w):c==='m'?this.min(w):c==='z'&&this.max(w)};
 $('.tb',n).ondblclick=e=>{if(!e.target.closest('.ctl'))this.max(w)};
 this.drag($('.tb',n),n);
 $$('.r',n).forEach(r=>r.addEventListener('pointerdown',e=>{
  e.stopPropagation();if(n.classList.contains('max'))return;r.setPointerCapture(e.pointerId);
  const sx=e.clientX,sy=e.clientY,w0=n.offsetWidth,h0=n.offsetHeight,c=r.className;
  r.onpointermove=m=>{if(c.includes('e'))n.style.width=Math.max(220,w0+m.clientX-sx)+'px';if(c.includes('s'))n.style.height=Math.max(140,h0+m.clientY-sy)+'px'};
  r.onpointerup=()=>{r.onpointermove=null}}));
 this.host.append(n);this.focus(w);return w},
focus(w){w.n.style.zIndex=++this.z;this.list.forEach(x=>x.n.classList.toggle('act',x===w));this.act=w;this.onchange()},
show(w){w.n.classList.remove('hid');this.focus(w)},
min(w){w.n.classList.add('hid');this.onchange()},
max(w){w.n.classList.toggle('max')},
close(w){w.n.classList.add('closing');this.list=this.list.filter(x=>x!==w);if(this.act===w)this.act=null;setTimeout(()=>w.n.remove(),160);this.onchange()}};
