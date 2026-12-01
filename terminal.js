const out=$('#out'),cmd=$('#cmd'),opts=$('#opts'),H=[];let hi=0,TY=true;
const SYS={'<windows11>':['win','Windows 11'],'<macos>':['mac','macOS'],'<linux>':['linux','Linux']};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

async function say(t,c){
 const p=el('div',c||'');out.append(p);
 if(!TY||!t){p.textContent=t||'\u00a0'}else for(const ch of t){p.textContent+=ch;await sleep(7)}
 $('#term').scrollTop=1e9}
function echo(v){const p=el('div','l','<span class="p">C:\\winfake&gt;</span> <span class="c"></span>');$('.c',p).textContent=v;out.append(p)}

cmd.addEventListener('keydown',async e=>{
 if(e.key==='ArrowUp'&&hi>0){cmd.value=H[--hi];e.preventDefault();return}
 if(e.key==='ArrowDown'){hi=Math.min(hi+1,H.length);cmd.value=H[hi]||'';return}
 if(e.key!=='Enter')return;
 const v=cmd.value.trim();cmd.value='';if(!v)return;
 H.push(v);hi=H.length;echo(v);const k=v.toLowerCase();
 if(SYS[k]){
  S.os=SYS[k][0];
  await say(`Iniciando ambiente ${SYS[k][1]}...`,'ok');
  await say('Escolha: Image (importar imagem) | Video (importar vídeo) | Generate (criar a home screen).','dim');
  opts.hidden=false;
 }else if(k==='help'){
  await say('Comandos de sistema:','dim');await say('  <Windows11>   <MacOS>   <Linux>');
  await say('Outros: help, clear, history, typing on|off','dim');
 }else if(k==='clear'||k==='cls'){out.innerHTML='';
 }else if(k==='history'){H.forEach((h,i)=>{const p=el('div','dim');p.textContent=` ${i+1}  ${h}`;out.append(p)});
 }else if(k==='typing on'||k==='typing off'){TY=k.endsWith('on');await say('Efeito de digitação: '+(TY?'ligado':'desligado'),'ok');
 }else await say(`'${v}' não é reconhecido. Digite help.`,'err');
 $('#term').scrollTop=1e9});

opts.onclick=e=>{const a=e.target.dataset.a;if(!a)return;a==='generate'?generate():pick(a,addMedia)};
$('#term').onclick=()=>{if(!getSelection().toString())cmd.focus()};

(async()=>{
 cmd.disabled=true;
 await say('Winfake Creator [Version 1.0]');
 await say('Copyright (c) Winfake Creator. All rights reserved.');
 await say('');
 await say('Digite um comando para começar.');
 await say('Disponíveis: <Windows11>  <MacOS>  <Linux>','dim');
 cmd.disabled=false;
})();
