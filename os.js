const S={os:null,media:[],wall:null,theme:'dark',style:'ubuntu',vol:1,d:null,t:0,launch:null,
 apply(){const d=S.d;if(!d)return;d.dataset.theme=S.theme;d.dataset.style=S.style;d.style.backgroundImage=S.wall?`url("${S.wall}")`:''}};

// ---------- Importação (tudo local, nada é enviado) ----------
function pick(kind,cb){
 const i=$('#fi');i.accept=kind+'/*';i.value='';
 i.onchange=()=>{const f=i.files[0];if(!f)return;const lim=kind==='image'?30:300;
  if(!f.type.startsWith(kind+'/'))return toast('Arquivo incompatível: escolha '+(kind==='image'?'uma imagem (PNG, JPG, WEBP...).':'um vídeo (MP4, WEBM...).'));
  if(f.size>lim*1048576)return toast(`Arquivo grande demais. Limite: ${lim} MB.`);
  if(kind==='video'&&!document.createElement('video').canPlayType(f.type))return toast('Este navegador não reproduz esse formato de vídeo. Use MP4 ou WEBM.');
  cb({kind,name:f.name,url:URL.createObjectURL(f)})};
 i.click()}
function addMedia(m){S.media.push(m);ensure();viewer(m);WM.list.forEach(w=>w.refresh&&w.refresh())}
function ensure(){if(!S.d||!S.d.isConnected||S.d.dataset.os!==S.os)build();else $('#stage').hidden=false}
function generate(){if(!S.wall){const i=S.media.find(m=>m.kind==='image');if(i)S.wall=i.url}
 build();S.launch('files');const v=S.media.find(m=>m.kind==='video');if(v)viewer(v)}
const exit=()=>{$('#stage').hidden=true};
addEventListener('keydown',e=>{if(e.key==='Escape')exit()});

// ---------- Apps simulados ----------
function viewer(m){
 const b=el('div','view'),t=el('div','vt','Ajuste da mídia: '),s=el('select');
 ['contain','cover','fill'].forEach(v=>s.add(new Option(v,v)));t.append(s);
 const c=el(m.kind==='image'?'img':'video');c.src=m.url;
 if(m.kind==='video'){c.controls=true;c.playsInline=true;c.volume=S.vol}
 c.onerror=()=>toast('Não foi possível abrir "'+m.name+'". Formato não suportado pelo navegador.');
 s.onchange=()=>{c.style.objectFit=s.value};b.append(t,c);
 WM.create({title:m.name,body:b,w:580,h:420})}

function files(){
 const b=el('div','files'),draw=()=>{b.innerHTML='<div class="fs"><b>Favoritos</b><p>🖥️ Área de Trabalho</p><p>📄 Documentos</p><p>🖼️ Imagens</p><p>🎞️ Vídeos</p></div>';
  const g=el('div','fg');b.append(g);
  if(!S.media.length)g.innerHTML='<em>Pasta vazia. Importe imagens ou vídeos pelo terminal ou pelas Configurações.</em>';
  S.media.forEach(m=>{const f=el('div','fi',`<span>${m.kind==='image'?'🖼️':'🎞️'}</span>`);f.append(m.name);f.onclick=()=>viewer(m);g.append(f)})};
 draw();return{title:{win:'Explorador de Arquivos',mac:'Finder',linux:'Arquivos'}[S.os],body:b,refresh:draw}}

function settings(){
 const b=el('div','set',`<label>Tema <select id="th"><option value="dark">Escuro</option><option value="light">Claro</option></select></label>
 <label>Papel de parede <span><button id="wp">Importar imagem</button> <button id="wr">Padrão</button></span></label>
 ${S.os==='linux'?'<label>Aparência <select id="st"><option value="ubuntu">Ubuntu</option><option value="gnome">GNOME</option></select></label>':''}
 <label>Tamanho dos ícones <input id="sz" type="range" min="36" max="72" value="48"></label>
 <label>Importar mídia <span><button id="mi">Imagem</button> <button id="mv">Vídeo</button></span></label>`);
 const q=s=>$(s,b);q('#th').value=S.theme;q('#th').onchange=e=>{S.theme=e.target.value;S.apply()};
 q('#wp').onclick=()=>pick('image',m=>{S.wall=m.url;S.apply()});q('#wr').onclick=()=>{S.wall=null;S.apply()};
 q('#sz').oninput=e=>S.d.style.setProperty('--ic',e.target.value+'px');
 q('#mi').onclick=()=>pick('image',addMedia);q('#mv').onclick=()=>pick('video',addMedia);
 const st=q('#st');if(st){st.value=S.style;st.onchange=e=>{S.style=e.target.value;S.apply()}}
 return{title:'Configurações',body:b,w:480,h:380}}

function cal(){
 const d=new Date(),f=new Date(d.getFullYear(),d.getMonth(),1).getDay(),n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
 let h=`<div class="cal"><h3>${d.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</h3><div class="cg">`+[...'DSTQQSS'].map(x=>`<b>${x}</b>`).join('')+'<i></i>'.repeat(f);
 for(let i=1;i<=n;i++)h+=`<span class="${i===d.getDate()?'td':''}">${i}</span>`;
 return{title:'Calendário',body:h+'</div></div>',w:340,h:360}}

const LC={help:()=>'Comandos: help ls pwd whoami date uname echo neofetch clear',ls:()=>'Documentos  Imagens  Vídeos  Downloads',pwd:()=>'/home/user',whoami:()=>'user',
 date:()=>new Date().toString(),uname:()=>'Linux winfake 6.8.0-simulado x86_64',neofetch:()=>`user@winfake\nOS: ${S.style==='gnome'?'GNOME':'Ubuntu'} (simulado)\nShell: bash\nTela: ${innerWidth}x${innerHeight}`};
function lterm(){
 const b=el('div','lt'),o=el('div'),r=el('div','lr','<span>user@winfake:~$</span><input spellcheck="false" autocomplete="off" autocapitalize="off">'),i=$('input',r);
 o.textContent='Terminal simulado. Digite help.';b.append(o,r);b.onclick=()=>i.focus();
 const put=t=>{const l=el('div');l.textContent=t;o.append(l)};
 i.onkeydown=e=>{if(e.key!=='Enter')return;const v=i.value.trim(),[c,...a]=v.split(' ');i.value='';put('user@winfake:~$ '+v);
  if(c==='clear')o.textContent='';else if(c==='echo')put(a.join(' '));else if(c)put(LC[c]?LC[c]():c+': comando não encontrado');b.scrollTop=b.scrollHeight};
 return{title:'Terminal',body:b,w:520,h:320}}

const APPS=()=>[
 {id:'files',n:{win:'Explorador',mac:'Finder',linux:'Arquivos'}[S.os],i:'📁',open:files},
 ...(S.os==='linux'?[{id:'term',n:'Terminal',i:'⌨️',open:lterm}]:[]),
 {id:'cal',n:'Calendário',i:'📅',open:cal},
 {id:'set',n:'Configurações',i:'⚙️',open:settings}];

// ---------- Construção do ambiente ----------
function build(){
 const st=$('#stage'),os=S.os;clearInterval(S.t);st.hidden=false;st.innerHTML='';
 const d=el('div','desk');d.dataset.os=os;S.d=d;
 const apps=APPS(),
 tray='<span class="tray"><button data-p="qs" title="Controles">☰</button><span class="clk" data-app="cal"></span></span>',
 btn=a=>`<button class="ic" data-app="${a.id}" title="${a.n}">${a.i}</button>`;
 d.innerHTML=`<div class="top glass">${os==='mac'?'<span><button data-p="menu" title="Aplicativos">◈</button> <b class="an">Finder</b></span>':os==='linux'?'<span><button data-p="menu">Atividades</button></span>':''}${os==='win'?'':tray}</div>
 <div class="ics"></div><div id="wins"></div>
 <div class="bar glass">${os==='win'?'<button class="ic" data-p="menu" title="Iniciar">⊞</button>':''}${apps.map(btn).join('')}${os==='win'?tray:''}</div>
 <div class="menu glass" hidden><div class="g">${apps.map(a=>`<button data-app="${a.id}"><span>${a.i}</span>${a.n}</button>`).join('')}<button data-x="exit"><span>⟵</span>Voltar ao terminal</button></div></div>
 <div class="qs glass" hidden><button data-x="theme">🌓 Alternar tema claro/escuro</button><label>🔊 <input id="vol" type="range" min="0" max="1" step=".05" value="${S.vol}"></label><button data-app="set">⚙️ Configurações</button><button data-x="exit">⟵ Voltar ao terminal</button></div>`;
 st.append(d);S.apply();WM.host=$('#wins',d);WM.list=[];WM.act=null;

 const panel=n=>['menu','qs'].forEach(k=>{const p=$('.'+k,d);p.hidden=!(n===k&&p.hidden)}),
 launch=S.launch=(id,tog)=>{const w=WM.list.find(x=>x.id===id);
  if(!w){const o=apps.find(x=>x.id===id).open();o.id=id;return WM.create(o)}
  tog&&!w.n.classList.contains('hid')&&w.n.classList.contains('act')?WM.min(w):WM.show(w)};

 apps.forEach((a,i)=>{const x=el('div','di',`<span>${a.i}</span>`);x.append(a.n);
  x.style.left='calc(var(--lt) + 14px)';x.style.top=`calc(var(--top) + ${14+i*96}px)`;
  WM.drag(x,x,moved=>moved||launch(a.id));$('.ics',d).append(x)});

 d.onclick=e=>{const t=e.target.closest('[data-p],[data-app],[data-x]');
  if(!t){if(!e.target.closest('.menu,.qs'))panel();return}
  if(t.dataset.p)return panel(t.dataset.p);
  panel();
  if(t.dataset.app)launch(t.dataset.app,!!t.closest('.bar'));
  else if(t.dataset.x==='exit')exit();
  else if(t.dataset.x==='theme'){S.theme=S.theme==='dark'?'light':'dark';S.apply()}};
 d.oninput=e=>{if(e.target.id==='vol'){S.vol=+e.target.value;$$('video',d).forEach(v=>{v.volume=S.vol})}};

 WM.onchange=()=>{$$('.bar .ic[data-app]',d).forEach(b=>{const w=WM.list.find(x=>x.id===b.dataset.app);
   b.classList.toggle('run',!!w);b.classList.toggle('on',!!w&&w.n.classList.contains('act')&&!w.n.classList.contains('hid'))});
  const an=$('.an',d);if(an)an.textContent=WM.act?WM.act.title:'Finder'};
 const tick=()=>$$('.clk',d).forEach(c=>{c.textContent=new Date().toLocaleString('pt-BR',{weekday:'short',hour:'2-digit',minute:'2-digit'})});
 tick();S.t=setInterval(tick,15000);WM.onchange()}
