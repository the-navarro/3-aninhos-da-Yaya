/* ====== DADOS DA FESTA (é só trocar aqui) ====== */
const FESTA = {
  nome: "Yara",
  data: "2027-01-03",          // ano-mês-dia
  hora: "14:00",               // ex.: "15:00" (vazio = "em breve")
  horaFim: "",
  local: "Salão de Festas",
  endereco: "Rua Ribeira do Pombal, 51 – Vila Sílvia – São Paulo",
  whatsapp: "11994482735"
};
/* ====== FOTO: troque aqui pela foto da Yara (data:image/...) ====== */
const FOTO="imagens/foto-yara.jpg";
/* =============================================== */
const $=id=>document.getElementById(id);
const stitchAsset=$("stitchAsset");
// Sprites variados do Stitch (PNG transparente); o asset incorporado permanece como fallback.
const STITCH_SPRITES={
  waving:"imagens/stitch-waving.png",
  jumping:"imagens/stitch-jumping.png",
  smiling:"imagens/stitch-smiling.png",
  happy:"imagens/stitch-happy.png",
  surf:"imagens/stitch-surf.png",
  love:"imagens/stitch-love.png",
  seated:"imagens/stitch-seated.png",
  piscadinha:"imagens/stitch-piscadinha.png",
  deitado:"imagens/stitch-deitado.png",
  coracao:"imagens/stitch-coracao.png",
  cambalhota:"imagens/stitch-cambalhota.png",
  ukulele:"imagens/stitch-ukulele.png"
};
$("fotoStitchProfile").src=STITCH_SPRITES.coracao;
const slotSprites={"stitch-age":"happy","stitch-cta":"waving","stitch-envelope":"smiling","stitch-seal":"jumping"};
const stitchRainSprites=[
  STITCH_SPRITES.jumping,
  STITCH_SPRITES.waving,
  STITCH_SPRITES.smiling,
  STITCH_SPRITES.happy,
  STITCH_SPRITES.surf,
  STITCH_SPRITES.love,
  STITCH_SPRITES.piscadinha,
  STITCH_SPRITES.deitado,
  STITCH_SPRITES.coracao,
  STITCH_SPRITES.cambalhota,
  STITCH_SPRITES.ukulele
];
const stitchRainImages=stitchRainSprites.map(src=>{const im=new Image();im.onerror=()=>{im.src=stitchAsset.src};im.src=src;return im});
document.querySelectorAll(".stitch-slot").forEach(slot=>{
  const im=document.createElement("img"); im.alt=""; im.loading="eager"; im.decoding="async";
  im.src=STITCH_SPRITES[slotSprites[[...slot.classList].find(c=>slotSprites[c])]]||STITCH_SPRITES.waving;
  im.onerror=()=>{im.onerror=null;im.src=stitchAsset.src}; slot.appendChild(im);
});
const frame=$("frame");
$("foto").src=FOTO;
$("tName").textContent=FESTA.nome;
{const n=FESTA.nome.length;if(n>7)$("tName").style.fontSize=`min(${Math.round(560/n)}px,${(58/n).toFixed(1)}vh)`;$("tName").style.whiteSpace="nowrap"} $("pName").textContent=FESTA.nome;
const [Y,M,D]=FESTA.data.split("-").map(Number);
const pad=n=>String(n).padStart(2,"0");
const dataFmt=`${pad(D)}/${pad(M)}`;
const dias=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const meses=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const dt=new Date(Y,M-1,D);
const horaTxt=FESTA.hora?FESTA.hora.replace(":","h").replace(/h00$/,"h"):"";
$("pDate").textContent=`${dias[dt.getDay()]}, ${pad(D)} ${meses[M-1]}`;
$("pTime").textContent=horaTxt||"em breve";
$("pPlace").textContent=FESTA.local; $("pAddr").textContent=FESTA.endereco;
$("calDica").innerHTML=`Se não funcionar, anote: <b>${dias[dt.getDay()]}, ${dataFmt}${horaTxt?", às "+horaTxt:""}</b> – ${FESTA.local}.`;
const msg=`Oi! Confirmo presença no aniversário de 3 aninhos da ${FESTA.nome} no dia ${dataFmt}! 💙\nNome(s): `;
$("bRsvp").href=`https://wa.me/55${FESTA.whatsapp}?text=${encodeURIComponent(msg)}`;
$("bMap").href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FESTA.endereco||FESTA.local)}`;

/* agenda */
function stamp(h){const [hh,mm]=h.split(":").map(Number);return `${Y}${pad(M)}${pad(D)}T${pad(hh)}${pad(mm)}00`}
const nd=new Date(Y,M-1,D+1), nextDay=`${nd.getFullYear()}${pad(nd.getMonth()+1)}${pad(nd.getDate())}`;
const titulo=`Aniversário da ${FESTA.nome} – 3 aninhos`;
const ini=FESTA.hora?stamp(FESTA.hora):`${Y}${pad(M)}${pad(D)}`;
const fim=FESTA.hora?stamp(FESTA.horaFim||(()=>{const [h,m]=FESTA.hora.split(":").map(Number);return pad(Math.min(h+4,23))+":"+pad(m)})()):nextDay;
$("calG").href=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(titulo)}&dates=${ini}/${fim}&location=${encodeURIComponent([FESTA.local,FESTA.endereco].filter(Boolean).join(", "))}&details=${encodeURIComponent("Ohana é família: parabéns, bolo e muitos abraços 💙")}${FESTA.hora?"&ctz=America/Sao_Paulo":""}`;
$("bCal").onclick=()=>$("menu").style.display="flex";
$("calX").onclick=()=>$("menu").style.display="none";
$("calI").onclick=()=>{
  const dl=FESTA.hora?`DTSTART;TZID=America/Sao_Paulo:${ini}\r\nDTEND;TZID=America/Sao_Paulo:${fim}`:`DTSTART;VALUE=DATE:${ini}\r\nDTEND;VALUE=DATE:${fim}`;
  const ics=`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Convite//PT\r\nBEGIN:VEVENT\r\nUID:yara-${ini}@convite\r\nDTSTAMP:${ini.length>8?ini:ini+"T000000"}\r\n${dl}\r\nSUMMARY:${titulo}\r\nLOCATION:${([FESTA.local,FESTA.endereco].filter(Boolean).join(", ")).replace(/,/g,"\\,")}\r\nBEGIN:VALARM\r\nTRIGGER:-P1D\r\nACTION:DISPLAY\r\nDESCRIPTION:Amanhã é o aniversário da ${FESTA.nome}!\r\nEND:VALARM\r\nEND:VEVENT\r\nEND:VCALENDAR`;
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="aniversario-3-aninhos.ics";document.body.appendChild(a);a.click();a.remove();
};

/* ===== botões que funcionam até no iPhone dentro do WhatsApp ===== */
const numFmt=FESTA.whatsapp.replace(/^(\d{2})(\d{5})(\d{4})$/,"($1) $2-$3");
$("fbNum").textContent=numFmt;
function copiar(txt,btn){
  const ok=()=>{const o=btn.textContent;btn.textContent="✔ Copiado!";setTimeout(()=>btn.textContent=o,1800)};
  const velho=()=>{const t=document.createElement("textarea");t.value=txt;t.setAttribute("readonly","");t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();t.setSelectionRange(0,99999);try{document.execCommand("copy");ok()}catch(e){}t.remove()};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(ok,velho)}else velho();
}
const AJ={
  rsvp:{t:"CONFIRMAR PRESENÇA",p:"Mande uma mensagem no WhatsApp para:",big:()=>numFmt,
        c1:["📋 Copiar número",()=>numFmt],c2:["📋 Copiar mensagem pronta",()=>msg]},
  mapa:{t:"LOCAL DA FESTA",p:"Copie o endereço e cole no mapa do celular:",big:()=>FESTA.local+"<br><span style='font-size:16px;font-weight:500'>"+FESTA.endereco+"</span>",
        c1:["📋 Copiar endereço",()=>[FESTA.local,FESTA.endereco].filter(Boolean).join(", ")],c2:null},
  agenda:{t:"ANOTE NA AGENDA",p:titulo,big:()=>`${dataFmt}${FESTA.hora?" às "+FESTA.hora:" (horário em breve)"}`,
        c1:["📋 Copiar data e local",()=>`${titulo} – ${dataFmt}/${Y}${FESTA.hora?" às "+FESTA.hora:""} – ${[FESTA.local,FESTA.endereco].filter(Boolean).join(", ")}`],c2:null}
};
function ajuda(k){
  const a=AJ[k];$("ajT").textContent=a.t;$("ajP").textContent=a.p;$("ajBig").innerHTML=a.big();
  const b1=$("ajC1"),b2=$("ajC2");b1.textContent=a.c1[0];b1.onclick=()=>copiar(a.c1[1](),b1);
  if(a.c2){b2.style.display="";b2.textContent=a.c2[0];b2.onclick=()=>copiar(a.c2[1](),b2)}else b2.style.display="none";
  $("menu").style.display="none";$("ajuda").style.display="flex";
}
$("ajX").onclick=()=>$("ajuda").style.display="none";
function abrir(el,k){
  el.removeAttribute("target");
  el.addEventListener("click",e=>{
    e.preventDefault();const url=el.href;let w=null;
    try{w=window.open(url,"_blank")}catch(err){}
    if(!w){try{window.location.href=url}catch(err){}}
    setTimeout(()=>{if(!document.hidden)ajuda(k)},1400);
  });
}
abrir($("bRsvp"),"rsvp");abrir($("bMap"),"mapa");abrir($("calG"),"agenda");
if(!FESTA.endereco){$("bMap").style.display="none";$("pAddr").style.display="none";$("bCal").style.gridColumn="1/-1"}
if(!FESTA.whatsapp){$("bRsvp").style.display="none";$("fallback").style.display="none"}

/* contagem regressiva: a frase fica sempre numa linha, com a maior fonte que couber */
function ajustaCdT(){const e=$("cdT");if(!e||!e.clientWidth)return;e.style.fontSize="";
  let f=parseFloat(getComputedStyle(e).fontSize);while(e.scrollWidth>e.clientWidth+1&&f>10){f-=.5;e.style.fontSize=f+"px"}}
addEventListener("resize",ajustaCdT);
/* contagem regressiva */
function tick(){
  const [hh,mm]=(FESTA.hora||"00:00").split(":").map(Number);
  let s=Math.max(0,Math.floor((new Date(Y,M-1,D,hh,mm)-Date.now())/1000));
  {const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),n=FESTA.nome,
    pl=(v,a,b)=>v+" "+(v===1?a:b);
    $("cdT").textContent=s===0?`A festa da ${n} começou! 🎉`:d>0?`Faltam ${pl(d,"dia","dias")}${h?" e "+pl(h,"hora","horas"):""} para a festa da ${n} 🌴`:`É hoje! A festa da ${n} começa em: 🌴`;ajustaCdT()}
  $("cdD").textContent=Math.floor(s/86400);$("cdH").textContent=pad(Math.floor(s%86400/3600));
  $("cdM").textContent=pad(Math.floor(s%3600/60));$("cdS").textContent=pad(s%60);
}
tick();setInterval(tick,1000);

/* ====== SOM (tudo gerado na hora: melodia própria) ====== */
let ac,master,muted=false,musicOn=false,musicTimer=null;
function audioInit(){
  ac=new (window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=.55;
  const lim=ac.createDynamicsCompressor();lim.threshold.value=-10;lim.knee.value=6;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.25;
  master.connect(lim);lim.connect(ac.destination);
}
function nota(f,t,dur,vol=.18,tipo="triangle"){const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
/* efeito sonoro alegre do Stitch saindo da carta */
function zumbido(t,dur,vol=.07){
  // "uiii" leve de ar (ruído filtrado) + notinhas alegres de ukulele subindo
  const len=Math.floor(ac.sampleRate*dur),buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const src=ac.createBufferSource(),bp=ac.createBiquadFilter(),g=ac.createGain();
  src.buffer=buf;bp.type="bandpass";bp.Q.value=1.2;
  bp.frequency.setValueAtTime(500,t);bp.frequency.exponentialRampToValueAtTime(2200,t+dur*.4);bp.frequency.exponentialRampToValueAtTime(900,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol*.5,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  src.connect(bp);bp.connect(g);g.connect(master);src.start(t);src.stop(t+dur);
  const esc=[523.25,659.25,783.99,880,1046.5,880,783.99,1046.5,1318.5,1046.5];
  esc.forEach((f,i)=>{const tt=t+.12+i*.3;if(tt<t+dur-.2){nota(f,tt,.32,vol*1.1,"triangle");nota(f*2,tt,.18,vol*.35,"sine")}});
}
function plim(t){[1568,2093,2637].forEach((f,i)=>nota(f,t+i*.07,.5,.12,"sine"))}
function boing(t){const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(620,t+.25);g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.0001,t+.45);o.connect(g);g.connect(master);o.start(t);o.stop(t+.5)}
function pop(t){const o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(900,t);o.frequency.exponentialRampToValueAtTime(300,t+.08);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.0001,t+.1);o.connect(g);g.connect(master);o.start(t);o.stop(t+.12)}
/* ====== MÚSICA HAVAIANA: ukulele original, gerada na hora, um compasso por vez ====== */
const UKE={C:[392,261.63,329.63,523.25],Am:[440,261.63,329.63,440],F:[440,261.63,349.23,440],G7:[392,293.66,349.23,493.88]};
const BASS={C:130.81,Am:110,F:87.31,G7:98};
const PROG=["C","Am","F","G7","C","F","G7","C"];
const A4=440,B4=493.88,C5=523.25,D5=587.33,E5=659.25,F5=698.46,G5=783.99,C6=1046.5;
const LEAD=[[E5,0,G5,0,E5,D5,C5,0],[A4,C5,E5,0,D5,C5,A4,0],[C5,0,A4,C5,F5,0,E5,D5],[D5,0,B4,D5,G5,0,0,0],
            [E5,G5,C6,0,G5,E5,D5,C5],[A4,C5,F5,0,E5,D5,C5,0],[D5,F5,G5,0,F5,D5,B4,0],[C5,0,E5,G5,C6,0,0,0]];
const STRUM=["D",0,"D","U",0,"U","D","U"];
let bus,barIdx=0,nextBar=0;
function pluck(f,t,dur,vol,tipo="triangle"){
  const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur+.05);
}
function compasso(i,t0){
  const b=60/92,e=b/2,ch=PROG[i%PROG.length],cs=UKE[ch];
  for(let k=0;k<8;k++){
    const t=t0+k*e+(k%2?e*.14:0),s=STRUM[k];
    if(s){const ord=s==="D"?[0,1,2,3]:[3,2,1,0],v=s==="D"?.075:.045;ord.forEach((n,j)=>pluck(cs[n],t+j*.012,.5,v))}
    const m=LEAD[i%LEAD.length][k];if(m)pluck(m,t,.65,.11,"sine");
  }
  pluck(BASS[ch],t0,.9,.13,"sine");pluck(BASS[ch]*1.5,t0+2*b,.7,.08,"sine");
  return 8*e;
}
function musicaTick(){
  if(!musicOn)return;
  if(nextBar<ac.currentTime)nextBar=ac.currentTime+.05;
  while(nextBar<ac.currentTime+1.5){nextBar+=compasso(barIdx++,nextBar)}
}
function musicaStart(){
  if(!bus){bus=ac.createBiquadFilter();bus.type="lowpass";bus.frequency.value=4200;bus.connect(master)}
  musicOn=true;barIdx=0;nextBar=ac.currentTime+.1;musicaTick();clearInterval(musicTimer);musicTimer=setInterval(musicaTick,300);
}
function musicaStop(){musicOn=false;clearInterval(musicTimer)}
$("sound").onclick=()=>{muted=!muted;master.gain.value=muted?0:.55;$("sound").textContent=muted?"🔇":"🔊"};

/* ====== EFEITOS: Stitch, corações e estrelas ====== */
const DPR=Math.min(window.devicePixelRatio||1,1.5);
const cv=$("fx"),cx=cv.getContext("2d");let parts=[];
function fit(){cv.width=frame.clientWidth*DPR;cv.height=frame.clientHeight*DPR}
addEventListener("resize",fit);fit();
const EMO=["STITCH","F","💙","STITCH","⭐","F","✨","STITCH","🌊","F","STITCH"];
const florImg=new Image();florImg.src="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g stroke="#0b2a5b" stroke-width="2.6" stroke-linejoin="round"><path d="M50 52 C30 50 16 30 26 15 C36 4 54 8 57 24 C59 38 55 47 50 52Z" fill="#ff4f8b" transform="rotate(0 50 50)"/><path d="M50 52 C30 50 16 30 26 15 C36 4 54 8 57 24 C59 38 55 47 50 52Z" fill="#ff4f8b" transform="rotate(72 50 50)"/><path d="M50 52 C30 50 16 30 26 15 C36 4 54 8 57 24 C59 38 55 47 50 52Z" fill="#ff4f8b" transform="rotate(144 50 50)"/><path d="M50 52 C30 50 16 30 26 15 C36 4 54 8 57 24 C59 38 55 47 50 52Z" fill="#ff4f8b" transform="rotate(216 50 50)"/><path d="M50 52 C30 50 16 30 26 15 C36 4 54 8 57 24 C59 38 55 47 50 52Z" fill="#ff4f8b" transform="rotate(288 50 50)"/></g><path d="M50 50 Q40 36 38 22" fill="none" stroke="#c2185b" stroke-width="2" stroke-linecap="round" opacity=".7" transform="rotate(0 50 50)"/><path d="M50 50 Q40 36 38 22" fill="none" stroke="#c2185b" stroke-width="2" stroke-linecap="round" opacity=".7" transform="rotate(72 50 50)"/><path d="M50 50 Q40 36 38 22" fill="none" stroke="#c2185b" stroke-width="2" stroke-linecap="round" opacity=".7" transform="rotate(144 50 50)"/><path d="M50 50 Q40 36 38 22" fill="none" stroke="#c2185b" stroke-width="2" stroke-linecap="round" opacity=".7" transform="rotate(216 50 50)"/><path d="M50 50 Q40 36 38 22" fill="none" stroke="#c2185b" stroke-width="2" stroke-linecap="round" opacity=".7" transform="rotate(288 50 50)"/><circle cx="50" cy="50" r="11" fill="#b0124f"/><path d="M50 50 Q64 40 76 28" stroke="#0b2a5b" stroke-width="3.2" fill="none" stroke-linecap="round"/><g fill="#ffd34d" stroke="#0b2a5b" stroke-width="1.6"><circle cx="76" cy="28" r="4"/><circle cx="70" cy="25" r="3.4"/><circle cx="80" cy="34" r="3.4"/></g></svg>');
function pickRainStitch(){
  const valid=stitchRainImages.filter(im=>im&&im.complete&&im.naturalWidth);
  return valid.length?valid[Math.floor(Math.random()*valid.length)]:stitchAsset;
}
function burst(x,y,n=40){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=3+Math.random()*8,e=EMO[i%EMO.length];parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,r:e==="STITCH"?0:(Math.random()-.5)*.6,vr:e==="STITCH"?0:(Math.random()-.5)*.1,s:(14+Math.random()*10)*DPR,e,img:e==="STITCH"?pickRainStitch():null,l:0})}}
function brilho(x,y,n=1,forca=1.5){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=Math.random()*forca;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.5,r:Math.random(),vr:.05,s:(4+Math.random()*7)*DPR,star:1,g:-.02,c:Math.random()<.7?"#8fd3ff":"#fff",l:0,max:50+Math.random()*40})}}
const RASTRO_MODO="petalas";
/* rastro do Stitch saindo da carta: pétalas rosa */
function emitirRastro(x,y,px,py,w){
  const dx=x-px,dy=y-py,dist=Math.hypot(dx,dy),R=Math.random;
  if(RASTRO_MODO==="bolhas"){const n=Math.max(1,Math.ceil(dist/12));
    for(let i=1;i<=n;i++)parts.push({fx:"bol",x:(px+dx*i/n+(R()-.5)*16)*DPR,y:(py+dy*i/n+(R()-.5)*16)*DPR,vx:(R()-.5)*.3,vy:-.3-R()*.5,s:(4+R()*7)*DPR,ph:R()*6.28,l:0,max:60+R()*45})}
  else if(RASTRO_MODO==="petalas"){const n=Math.ceil(dist/46);
    for(let i=1;i<=n;i++)parts.push({fx:"pet",x:(px+dx*i/n+(R()-.5)*12)*DPR,y:(py+dy*i/n+(R()-.5)*12)*DPR,vx:(R()-.5)*.8,vy:.2+R()*.5,r:R()*6.28,vr:(R()-.5)*.22,s:(5+R()*4)*DPR,c:R()<.5?"#ff5c99":"#ff8fb8",l:0,max:70+R()*50})}
  else if(RASTRO_MODO==="riscos"){parts.push({fx:"seg",x:x*DPR,y:y*DPR,x0:px*DPR,y0:py*DPR,x1:x*DPR,y1:y*DPR,w:10*DPR,l:0,max:42})}
}
function estrela(s){cx.beginPath();for(let k=0;k<8;k++){const r=k%2?s*.28:s;const a=k*Math.PI/4;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.closePath();cx.fill()}
function rain(){const e=EMO[Math.floor(Math.random()*EMO.length)];parts.push({x:Math.random()*cv.width,y:-30,vx:(Math.random()-.5)*1.5,vy:1.5+Math.random()*2,r:0,vr:e==="STITCH"?0:(Math.random()-.5)*.05,s:(13+Math.random()*9)*DPR,e,img:e==="STITCH"?pickRainStitch():null,l:0})}
let raining=0,sujo=false;
(function loop(){
if(raining>0){raining--;if(raining%6==0)rain()}
parts=parts.filter(p=>p.y<cv.height+40&&p.y>-200&&p.l<(p.max||500));
if(parts.length||sujo){
cx.clearRect(0,0,cv.width,cv.height);sujo=parts.length>0;
cx.textAlign="center";cx.textBaseline="middle";
for(const p of parts){
if(p.fx){p.l++;const k=Math.max(0,1-p.l/p.max);cx.save();
  if(p.fx==="bol"){p.x+=p.vx+Math.sin(p.l/9+p.ph)*.35;p.y+=p.vy;const r=p.s*(.8+.5*(1-k));cx.beginPath();cx.arc(p.x,p.y,r,0,6.283);cx.fillStyle="rgba(120,205,255,"+(.28*k)+")";cx.fill();cx.lineWidth=1.6*DPR;cx.strokeStyle="rgba(255,255,255,"+(.95*k)+")";cx.stroke();cx.beginPath();cx.arc(p.x,p.y,r+1.2*DPR,0,6.283);cx.lineWidth=1;cx.strokeStyle="rgba(30,136,229,"+(.5*k)+")";cx.stroke();cx.beginPath();cx.arc(p.x-r*.35,p.y-r*.35,r*.22,0,6.283);cx.fillStyle="rgba(255,255,255,"+(.9*k)+")";cx.fill()}
  else if(p.fx==="pet"){p.x+=p.vx+Math.sin(p.l/8)*.5;p.y+=p.vy;p.r+=p.vr;cx.translate(p.x,p.y);cx.rotate(p.r);cx.globalAlpha=Math.min(1,k*1.6);cx.fillStyle=p.c;cx.beginPath();cx.ellipse(0,0,p.s,p.s*.55,0,0,6.283);cx.fill();cx.strokeStyle="rgba(194,48,107,.55)";cx.lineWidth=1;cx.stroke()}
  else if(p.fx==="seg"){cx.lineCap="round";cx.globalAlpha=k*.85;cx.strokeStyle="#35d6c8";cx.lineWidth=p.w*k;cx.beginPath();cx.moveTo(p.x0,p.y0);cx.lineTo(p.x1,p.y1);cx.stroke();cx.strokeStyle="#fff";cx.lineWidth=p.w*k*.38;cx.stroke()}
  cx.restore();continue}
if(p.star){p.l++;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.97;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);const k=Math.max(0,1-p.l/p.max);cx.fillStyle=p.c;cx.globalAlpha=k*.3;estrela(p.s*1.5);cx.globalAlpha=k;estrela(p.s*(.5+k*.5));cx.restore();continue}
p.l++;p.vy+=.12;p.vx*=.99;p.vy=Math.min(p.vy,4);p.x+=p.vx+Math.sin(p.l/14)*.8;p.y+=p.vy;if(p.e!=="STITCH")p.r+=p.vr;cx.save();cx.translate(p.x,p.y);if(p.e!=="STITCH")cx.rotate(p.r);cx.globalAlpha=Math.min(1,(500-p.l)/60);
if(p.e==="F"){cx.drawImage(florImg,-p.s*.6,-p.s*.6,p.s*1.2,p.s*1.2)}else if(p.e==="STITCH"){const si=(p.img&&p.img.complete&&p.img.naturalWidth)?p.img:stitchAsset;if(si&&si.complete&&si.naturalWidth)cx.drawImage(si,-p.s*.62,-p.s*.68,p.s*1.24,p.s*1.36)}else{cx.font=`${p.s}px serif`;cx.fillText(p.e,0,0)}
cx.restore()}
}
requestAnimationFrame(loop)})();

/* Stitch atravessando a tela */
const emVoo=new Set();
/* rastro de pétalas PRESO ao Stitch: a "cabeça" da fita é sempre o centro dele, desenhada no mesmo quadro da animação */
const PET_COR=["#ff5c99","#ff8fb8","#ff7aa8","#ffa6c8"];
function criaRastro(){
  const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.setAttribute("class","rastroSvg");
  const mk=(t,at)=>{const e=document.createElementNS(NS,t);for(const k in at)e.setAttribute(k,at[k]);svg.appendChild(e);return e};
  const fita=mk("path",{fill:"#ff9cc6",opacity:".16",stroke:"none"});
  const fita2=mk("path",{fill:"#ffd3e6",opacity:".14",stroke:"none"});
  const pets=[];for(let j=0;j<96;j++){const rosa=j%6===3;
    const e=mk("path",{d:rosa?"M0-5.4C4-5.4 5.4-1.3 3.9 2 2.3 5.1 -2.3 5.1 -3.9 2 -5.4-1.3 -4-5.4 0-5.4Z":"M0-10.5C7.8-10.5 11-2 0 10.5-11-2-7.8-10.5 0-10.5Z",fill:rosa?"#fff1f7":PET_COR[j%4],stroke:rosa?"rgba(255,92,153,.7)":"rgba(194,48,107,.5)","stroke-width":".8","stroke-linejoin":"round"});
    if(!rosa){const v=mk("path",{d:"M0-7L0 6",stroke:"rgba(255,255,255,.55)","stroke-width":".9","stroke-linecap":"round",fill:"none"});e._v=v}
    pets.push(e)}
  return {svg,fita,fita2,pets,hist:[]};
}
function atualizaRastro(r,now,add,x,y,gap){
  const h=r.hist;if(add){h.unshift({x,y,t:now});r.gap=gap}
  const VIDA=1500;
  while(h.length&&now-h[h.length-1].t>VIDA)h.pop();
  const n=h.length,G=r.gap||0,dc=[0];
  for(let i=1;i<n;i++)dc[i]=dc[i-1]+Math.hypot(h[i].x-h[i-1].x,h[i].y-h[i-1].y);
  let s0=0;while(s0<n&&dc[s0]<G)s0++; /* folga: a fita começa um pouquinho atrás do Stitch */
  const m=n-s0;
  const esconde=()=>{r.fita.setAttribute("d","");r.fita2.setAttribute("d","");r.pets.forEach(e=>{e.setAttribute("opacity",0);e._v&&e._v.setAttribute("opacity",0)})};
  if(m<2){esconde();return}
  const rampa=i=>Math.min(1,Math.max(0,(dc[i]-G)/22));
  const nrm=i=>{const a=h[Math.max(0,i-1)],b=h[Math.min(n-1,i+1)];let tx=a.x-b.x,ty=a.y-b.y;const mm=Math.hypot(tx,ty)||1;return [tx/mm,ty/mm]};
  const wmax=34,A=[],B=[],C=[],D=[];
  for(let i=s0;i<n;i++){const [tx,ty]=nrm(i),age=(now-h[i].t)/VIDA;
    /* a fita ondula de leve, como uma fita de verdade ao vento */
    const on=Math.sin(dc[i]/26-now/190)*2.2*Math.min(1,age*4),
      w=wmax*Math.pow(Math.max(0,1-age),1.25)*rampa(i)/2,w2=w*.38,px=h[i].x-ty*on,py=h[i].y+tx*on;
    A.push([px-ty*w,py+tx*w]);B.push([px+ty*w,py-tx*w]);C.push([px-ty*w2,py+tx*w2]);D.push([px+ty*w2,py-tx*w2])}
  const suave=P=>{let d="M"+P[0][0].toFixed(1)+" "+P[0][1].toFixed(1);for(let i=1;i<P.length-1;i++){const mx=(P[i][0]+P[i+1][0])/2,my=(P[i][1]+P[i+1][1])/2;d+="Q"+P[i][0].toFixed(1)+" "+P[i][1].toFixed(1)+" "+mx.toFixed(1)+" "+my.toFixed(1)}const q=P[P.length-1];return d+"L"+q[0].toFixed(1)+" "+q[1].toFixed(1)};
  const fecha=(P,Q)=>suave(P)+"L"+Q[Q.length-1][0].toFixed(1)+" "+Q[Q.length-1][1].toFixed(1)+suave(Q.slice().reverse()).replace(/^M[^QL]*/,"")+"Z";
  r.fita.setAttribute("d",fecha(A,B));r.fita2.setAttribute("d",fecha(C,D));
  const N=r.pets.length;
  r.pets.forEach((e,j)=>{const i=Math.min(n-1,s0+Math.round(j*(m-1)/(N-1))),p=h[i],[tx,ty]=nrm(i);
    const age=(now-p.t)/VIDA,off=Math.sin(j*1.9+now/210)*(7+9*((j*13)%7)/6)*Math.min(1,age*2.5),esc=(1-age*.55)*(.85+.3*((j*37)%10)/10),op=Math.max(0,Math.min(1,(1-age)*1.5*rampa(i))).toFixed(2);
    const tr=`translate(${(p.x-ty*off).toFixed(1)},${(p.y+tx*off).toFixed(1)}) rotate(${(Math.atan2(ty,tx)*57.3+90+Math.sin(j+now/260)*55+j*29).toFixed(0)}) scale(${esc.toFixed(2)},${(esc*(.55+.45*Math.abs(Math.cos(j+now/300)))).toFixed(2)})`;
    e.setAttribute("transform",tr);e.setAttribute("opacity",op);
    if(e._v){e._v.setAttribute("transform",tr);e._v.setAttribute("opacity",op)}});
}

function voar(dur,de,para,tam=15,curva=12,rastro=false,pts=null,amb=false){
  const el=document.createElement("div");el.className="bee"+(amb?" amb":"");el.style.width=tam+"%";
  const sprite=document.createElement("img");sprite.alt="Stitch";sprite.className="stitch-fly";sprite.loading="eager";
  const flySet=[STITCH_SPRITES.jumping,STITCH_SPRITES.waving,STITCH_SPRITES.smiling,STITCH_SPRITES.happy,STITCH_SPRITES.surf,STITCH_SPRITES.love,STITCH_SPRITES.seated,STITCH_SPRITES.piscadinha,STITCH_SPRITES.deitado,STITCH_SPRITES.coracao,STITCH_SPRITES.cambalhota,STITCH_SPRITES.ukulele];
  const livres=flySet.filter(u=>!emVoo.has(u)),pool=livres.length?livres:flySet,escolhido=pool[Math.floor(Math.random()*pool.length)];emVoo.add(escolhido);sprite.src=escolhido;sprite.onerror=()=>{sprite.onerror=null;sprite.src=stitchAsset.src};
  const rs=rastro?criaRastro():null;if(rs)frame.appendChild(rs.svg);
  el.appendChild(sprite);frame.appendChild(el);
  const W=frame.clientWidth,H=frame.clientHeight,t0=performance.now();
  let flip=para[0]<de[0]?-1:1,lx=null,px=null,py=null;
  (function f(now){const k=Math.max(0,Math.min(1,(now-t0)/dur));const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    let x=(de[0]+(para[0]-de[0])*e)*W/100,y=(de[1]+(para[1]-de[1])*e)*H/100+Math.sin(k*Math.PI*4)*curva*H/100*.3;
    if(pts){const n=pts.length-1,u=k*n,i=Math.min(n-1,Math.floor(u)),q=u-i,a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(n,i+2)];
      const cr=(p0,p1,p2,p3)=>.5*((2*p1)+(-p0+p2)*q+(2*p0-5*p1+4*p2-p3)*q*q+(-p0+3*p1-3*p2+p3)*q*q*q);
      x=cr(a[0],b[0],c[0],d[0])*W/100;y=cr(a[1],b[1],c[1],d[1])*H/100}
    if(rastro){if(px===null){px=x;py=y}px=x;py=y;atualizaRastro(rs,now,true,x,y,Math.max(el.clientWidth,el.clientHeight||el.clientWidth*1.1)*.36+6)}
    if(pts){if(lx!==null&&Math.abs(x-lx)>.5)flip=x<lx?-1:1;lx=x}
    el.style.transform=`translate(${x-el.clientWidth/2}px,${y-(el.clientHeight||el.clientWidth*1.1)/2}px) scaleX(${flip}) rotate(${Math.sin(k*20)*8}deg)`;
    if(k<1)requestAnimationFrame(f);else{el.remove();emVoo.delete(escolhido);
      if(rs)(function sai(t){atualizaRastro(rs,t,false);if(rs.hist.length>1)requestAnimationFrame(sai);else rs.svg.remove()})(performance.now())}})(t0);
}
let ambient=null;
function stitchesAmbiente(){clearInterval(ambient);ambient=setInterval(()=>{if(frame.classList.contains("sheet"))return;const up=Math.random()<.5;
    [[-20,120,up?14:42],[120,-20,up?42:14]].forEach(([x0,x1,y])=>voar(5600,[x0,y+Math.random()*10],[x1,y+Math.random()*10-4],17+Math.random()*5,10,false,null,true))},4200)}

frame.addEventListener("scroll",()=>{frame.scrollTop=0;frame.scrollLeft=0});
function ajustaFoto(){
  const H=frame.clientHeight,W=frame.clientWidth,cardTop=$("panel").offsetTop-16;
  let D=Math.min(cardTop-H*.032,W*.82);D=Math.max(D,W*.4);
  const w=D/1.14;
  frame.style.setProperty("--fw",w+"px");frame.style.setProperty("--ft",(H*.02+w*.07)+"px");
}
addEventListener("resize",()=>{if(frame.classList.contains("sheet"))ajustaFoto()});
$("cta").onclick=()=>{$("cta").blur();setTimeout(ajustaCdT,50);raining=0;ajustaFoto();frame.classList.add("sheet");$("panel").classList.add("on");if(ac)plim(ac.currentTime)};
$("close").onclick=()=>{frame.classList.remove("sheet");$("panel").classList.remove("on")};
frame.addEventListener("pointerdown",e=>{if(!$("cta").classList.contains("on"))return;if(e.target.closest(".btn,.pop,#again,#sound,#close,.card"))return;const r=frame.getBoundingClientRect();burst((e.clientX-r.left)*DPR,(e.clientY-r.top)*DPR,18);if(ac)pop(ac.currentTime)});


/* toque no Stitch do coração: ele ri, balança e solta corações */
(()=>{const st=$("fotoStitchProfile");setTimeout(()=>{if($("dicaStitch"))st.classList.add("dica")},3200);
  st.addEventListener("pointerdown",e=>{e.stopPropagation();{const d=$("dicaStitch");if(d)d.remove();st.classList.remove("dica")}if(!ac||!$("cta").classList.contains("on"))return;
    const r=frame.getBoundingClientRect(),b=st.getBoundingClientRect();
    burst((b.left+b.width/2-r.left)*DPR,(b.top+b.height*.4-r.top)*DPR,16);
    const t=ac.currentTime;[784,988,1175,1568].forEach((f,i)=>nota(f,t+i*.06,.3,.1,"triangle"));
    st.animate([{transform:"scale(1) rotate(0deg)"},{transform:"scale(1.2) rotate(-10deg)"},{transform:"scale(.95) rotate(6deg)"},{transform:"scale(1) rotate(0deg)"}],{duration:520,easing:"ease-out"})});
})();
/* ====== ROTEIRO ====== */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let running=false;
async function revelar(){
  const T=()=>ac.currentTime;
  cv.style.zIndex=22;frame.classList.add("on-hex");musicaStart();
  frame.classList.add("on-drip");plim(T());await wait(700);
  frame.classList.add("on-foto");boing(T());await wait(1000);
  frame.classList.add("done","show-title");burst(cv.width/2,cv.height*.3,22);raining=150;plim(T()+.3);
  stitchesAmbiente();
  await wait(1800);$("cta").classList.add("on");$("again").style.display="block";
  running=false;
}
async function sairDaCarta(){
  const car=document.querySelector("#env .carta"),fr=frame.getBoundingClientRect(),cr=car.getBoundingClientRect();
  const fw=fr.width+6,fh=fr.height+6,L=cr.left-fr.left+3,T=cr.top-fr.top+3,R=fw-L-cr.width,B=fh-T-cr.height;
  const g=document.createElement("div");g.className="cartaGrow";
  g.style.cssText=`left:-3px;top:-3px;width:${fw}px;height:${fh}px;border:0;background:#0b2a5b;border-radius:0;will-change:clip-path`;
  g.innerHTML=`<div class="pp" style="position:absolute;inset:0;background:#d9efff"></div><div class="gi" style="position:absolute;left:${L}px;top:${T}px;width:${cr.width}px;height:${cr.height}px">${car.innerHTML}</div>`;
  frame.appendChild(g);
  /* a frente do envelope fica por cima da carta no começo (como no original) e some enquanto a carta cresce */
  const fe=document.querySelector("#env .frente"),er=fe.getBoundingClientRect(),ff=document.createElement("div");
  ff.style.cssText=`position:absolute;left:${er.left-fr.left-3}px;top:${er.top-fr.top-3}px;width:${er.width}px;height:${er.height}px;z-index:58;pointer-events:none;border-radius:10px;overflow:hidden;will-change:opacity`;
  ff.innerHTML=fe.innerHTML;const sv=ff.querySelector("svg");if(sv)sv.style.cssText="width:100%;height:100%;display:block";
  frame.appendChild(ff);
  ff.animate([{opacity:1},{opacity:0}],{duration:300,delay:260,easing:"ease-in",fill:"forwards"}).onfinish=()=>ff.remove();
  const e="cubic-bezier(.65,0,.25,1)",o={duration:1000,easing:e,fill:"forwards"};
  g.animate([{clipPath:`inset(${T}px ${R}px ${B}px ${L}px round 10px)`},{clipPath:"inset(0px 0px 0px 0px round 0px)"}],o);
  g.querySelector(".pp").animate([{clipPath:`inset(3px 3px 3px 3px round 7px)`},{clipPath:"inset(3px 3px 3px 3px round 0px)"}],{duration:1,fill:"forwards"});
  g.querySelector(".pp").animate([{clipPath:`inset(${T+3}px ${R+3}px ${B+3}px ${L+3}px round 7px)`},{clipPath:"inset(3px 3px 3px 3px round 0px)"}],o);
  
  g.querySelector(".gi").animate([{opacity:1},{opacity:0}],{duration:350,delay:600,easing:"ease-in-out",fill:"forwards"});
  await wait(1050);
  $("start").style.visibility="hidden";
  g.animate([{opacity:1},{opacity:0}],{duration:1100,easing:"ease",fill:"forwards"});
  setTimeout(()=>g.remove(),1200);
}
async function abrirEnvelope(){
  if(running)return;running=true;
  const T=()=>ac.currentTime,st=$("start"),r=frame.getBoundingClientRect(),er=$("env").getBoundingClientRect();
  pop(T());st.classList.add("aberto");
  const sx=(er.left+er.width/2-r.left)*DPR,sy=(er.top+er.height*.62-r.top)*DPR;
  brilho(sx,sy,40,5);plim(T()+.2);
  await wait(1100);
  // Stitch sai de dentro do envelope e dá voltinhas deixando brilho
  const ex=(er.left+er.width/2-r.left)/r.width*100,ey=(er.top+er.height*.45-r.top)/r.height*100+12;
  zumbido(T(),3.6,.07);
  voar(3800,[ex,ey],[50,-25],18,0,true,[[ex,ey],[ex,ey-16],[80,32],[74,12],[44,8],[18,22],[28,42],[62,40],[56,22],[50,-25]]);
  setTimeout(()=>brilho(sx,sy,30,4),250);
  await wait(3900); // espera o Stitch terminar o voo, sempre junto do rastro de brilho
  brilho(cv.width/2,cv.height*.4,90,9);plim(T());
  await sairDaCarta(); // a carta cresce e vira a tela principal
  st.classList.add("fora");
  revelar();
}
async function play(){ /* ver de novo: so a revelacao */
  if(running)return;running=true;
  frame.classList.remove("on-hex","on-drip","on-foto","done","show-title","sheet");$("panel").classList.remove("on");$("cta").classList.remove("on");$("again").style.display="none";
  await wait(500);revelar();
}
$("again").onclick=()=>{musicaStop();clearInterval(ambient);setTimeout(play,400)};
$("env").onclick=()=>{if(running)return;if(!ac)audioInit();ac.resume&&ac.resume();$("sound").style.display="block";(()=>{const e=$("env"),cur=getComputedStyle(e).transform;e.style.animation="none";e.style.transform=cur==="none"?"none":cur;e.style.transition="none";e.offsetWidth;e.style.transition="transform 1.5s cubic-bezier(.45,0,.2,1)";e.style.transform="translateY(3vh)"})();abrirEnvelope();setTimeout(()=>{$("start").style.display="none"},9500)};
/* abertura: garrafa -> envelope */
(function(){
  const st=$("start"),intro=$("intro");let tm=[],ended=false,clip=null;
  const T=(f,ms)=>{const r=()=>tm.push(setTimeout(f,ms));if(window.__go)r();else(window.__q=window.__q||[]).push(r)};
  const limpa=()=>{const g=$("garrafa");if(g)g.remove();const c=intro.querySelector(".ceu");if(c)c.remove()};
  function voa(){
    const bt=$("garrafa"),ro=$("rolo"),sr=st.getBoundingClientRect(),rr=ro.getBoundingClientRect(),en=$("env"),er=en.getBoundingClientRect();
    const k=bt.offsetWidth/120,m=new DOMMatrix(getComputedStyle(bt.querySelector(".rot")).transform),ang=Math.atan2(m.b,m.a)*180/Math.PI;
    const cx=rr.left+rr.width/2-sr.left,cy=rr.top+rr.height/2-sr.top,ex=er.left+er.width/2-sr.left-cx,ey=er.top+er.height/2-sr.top-cy;
    const d=document.createElement("div");d.className="rolo2";
    d.style.cssText=`position:absolute;z-index:7;pointer-events:none;left:${cx-20*k}px;top:${cy-70*k}px;width:${40*k}px;height:${140*k}px`;
    d.innerHTML=`<svg viewBox="40 42 40 140" width="100%" height="100%" style="overflow:visible">${ro.innerHTML}</svg>`;
    st.appendChild(d);ro.style.visibility="hidden";
    const s=en.offsetHeight/(140*k);
    const a=d.animate([{transform:`rotate(${ang}deg) scale(1)`},{transform:`translate(${ex+(-en.offsetWidth/2+9*k*s)}px,${ey}px) rotate(0deg) scale(${s})`}],{duration:1100,easing:"cubic-bezier(.5,0,.3,1)",fill:"forwards"});
    a.onfinish=()=>{
      /* desenrola para o lado: o rolo vai da esquerda para a direita e o envelope aparece atrás dele */
      const EW=en.offsetWidth,u=k*s,h1=1.35*u;
      a.cancel();
      d.style.left=`${9*u-20*u}px`;d.style.top="0px";d.style.width=`${40*u}px`;d.style.height=`${en.offsetHeight}px`;d.style.zIndex=9;
      en.appendChild(d);st.classList.add("desenrola");
      const op={duration:1150,delay:80,easing:"cubic-bezier(.45,.05,.3,1)",fill:"both"};
      clip=en.animate([{clipPath:`inset(0px ${EW-18*u}px 0px 0px)`},{clipPath:"inset(0px 0px 0px 0px)"}],op);
      const ra=d.animate([{transform:"translateX(0px) scaleX(1)"},{transform:`translateX(${EW-9*u-h1}px) scaleX(.15)`}],op);
      ra.onfinish=()=>{d.animate([{opacity:1},{opacity:0}],{duration:260,fill:"forwards"}).onfinish=()=>d.remove();if(clip){clip.cancel();clip=null}};
    };
  }
  function fim(){
    if(ended)return;ended=true;tm.forEach(clearTimeout);
    document.querySelectorAll(".rolo2").forEach(e=>e.remove());if(clip){clip.cancel();clip=null}st.classList.remove("desenrola");
    intro.classList.add("afunda");st.classList.add("surge","baixa");st.classList.remove("intro");
    setTimeout(limpa,2300);
  }
  T(()=>intro.classList.add("rolhaPop"),3800);
  T(()=>intro.classList.add("rolaSai"),4400);
  T(()=>{voa();intro.classList.add("afunda")},5600);
  T(()=>st.classList.add("surge"),7900);
  T(()=>{st.classList.add("baixa");st.classList.remove("intro");st.classList.remove("desenrola")},8200);
  T(()=>{ended=true;limpa()},10600);
  st.addEventListener("pointerdown",()=>{if(!st.classList.contains("intro"))return;if(typeof ac!=="undefined"&&ac&&ac.state!=="running")return;fim()});
})();
/* mar posicionado em relação ao envelope: ele sempre fica "dentro da água" */
function ajustaMar(){
  const st=$("start"),en=$("env");if(!st||!en)return;
  const F=st.clientHeight,e=en.offsetTop+en.offsetHeight,H=Math.min(F*.8,Math.max(F*.25,(F-e)*70/41));
  document.querySelectorAll(".sFrente").forEach(x=>x.style.height=H+"px");
}
function ajustaCamadas(){document.querySelectorAll(".camadas").forEach(c=>{const W=c.clientWidth,H=c.clientHeight,vh=+c.dataset.vh;if(!W||!H)return;const k=Math.max(W/270,Math.min(H/vh,2.6));c.style.setProperty("--s",k);c.style.setProperty("--x0",(W-270*k)/2-104*k);c.style.setProperty("--y0",0);c.style.setProperty("--hh",H);c.style.setProperty("--vh",vh)})}
if(window.ResizeObserver){const ro=new ResizeObserver(ajustaCamadas);document.querySelectorAll(".camadas").forEach(c=>ro.observe(c))}
addEventListener("resize",()=>{ajustaMar();ajustaCamadas()});ajustaMar();ajustaCamadas();setTimeout(()=>{ajustaMar();ajustaCamadas()},300);
/* o mar começa como uma imagem exatamente no lugar das ondas (céu, nuvens e gaivotas já se mexem); depois de carregar, a imagem some e as ondas continuam de onde ela parou */
(function(){
  const capa=document.getElementById("mareImg"),t0=performance.now();
  const go=()=>{const falta=Math.max(0,1100-(performance.now()-t0));setTimeout(()=>{
    document.documentElement.classList.add("mgo");window.__go=true;(window.__q||[]).forEach(f=>f());window.__q=[];
    setTimeout(()=>{if(capa)capa.style.opacity=0;setTimeout(()=>{if(capa)capa.remove()},500)},120)},falta)};
  if(document.readyState==="complete")go();else addEventListener("load",go,{once:true});
})();
/* garrafa: a linha d'água fica sempre na horizontal, mesmo com a garrafa balançando */
(function(){
  const rot=document.querySelector("#garrafa .rot");if(!rot)return;
  const cr=$("corteR"),ag=$("aguaIn"),es=$("espuma"),t0=performance.now();
  (function f(n){if(!document.querySelector("#garrafa"))return;
    const ph=(n-t0)/1000*Math.PI*2/7.2,k=(1-Math.cos(ph))/2,a=33-6.5*k;
    rot.style.transform=`translateY(${(-2.2*k).toFixed(2)}%) rotate(${a.toFixed(2)}deg)`;
    cr.setAttribute("transform",`rotate(${(-a).toFixed(2)} 60 146)`);ag.setAttribute("transform",`rotate(${(-a).toFixed(2)} 60 150)`);es.setAttribute("transform",`rotate(${(-a).toFixed(2)} 60 146)`);
    requestAnimationFrame(f)})(t0);
})();
/* ====== SOM: praia tranquila + gaivotas distantes ====== */
const mar={ok:false,out:null,src:null,lfos:[]};
const NIV1=.28,NIV2=.2;
function marStart(){
  if(!ac)audioInit();
  if(mar.ok||mar.fim)return;mar.ok=true;
  const len=ac.sampleRate*6,buf=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let i=0;i<len;i++)d[i]=Math.random()*2-1}
  const src=ac.createBufferSource();src.buffer=buf;src.loop=true;
  /* "shhh" suave da espuma */
  const hp=ac.createBiquadFilter();hp.type="highpass";hp.frequency.value=260;
  const bp=ac.createBiquadFilter();bp.type="bandpass";bp.frequency.value=1500;bp.Q.value=.45;
  const gW=ac.createGain();gW.gain.value=.5;
  /* corpo bem leve (sem grave pesado) */
  const hp2=ac.createBiquadFilter();hp2.type="highpass";hp2.frequency.value=130;
  const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=700;
  const gB=ac.createGain();gB.gain.value=.1;
  const out=ac.createGain();out.gain.value=.0001;
  src.connect(hp);hp.connect(bp);bp.connect(gW);gW.connect(out);
  src.connect(hp2);hp2.connect(lp);lp.connect(gB);gB.connect(out);
  /* marolas lentas e irregulares: dois ciclos misturados */
  [[.075,.26],[.121,.15]].forEach(([f,dp])=>{const o=ac.createOscillator();o.frequency.value=f;const g=ac.createGain();g.gain.value=dp;o.connect(g);g.connect(gW.gain);
    const g2=ac.createGain();g2.gain.value=dp*900;o.connect(g2);g2.connect(bp.frequency);o.start();mar.lfos.push(o)});
  out.connect(master);src.start();
  mar.out=out;mar.src=src;
  out.gain.setTargetAtTime(NIV1,ac.currentTime,2.2);
  setTimeout(gullLoop,2800);
}
function marNivel(v,tc){if(mar.out&&!mar.fim)mar.out.gain.setTargetAtTime(v,ac.currentTime,tc||1)}
function marStop(sec){
  if(!mar.ok)return;mar.ok=false;mar.fim=true;
  mar.out.gain.setTargetAtTime(.0001,ac.currentTime,(sec||1.5)/3);
  const a=mar.src,L=mar.lfos.slice();mar.lfos=[];setTimeout(()=>{try{a.stop();L.forEach(o=>o.stop())}catch(e){}},(sec||1.5)*1000+800);
}
let gullWave=null,gullEco=null;
function gaivota(t){
  if(!gullWave){const re=new Float32Array(9),im=new Float32Array(9);for(let n=1;n<9;n++)im[n]=1/Math.pow(n,1.35);gullWave=ac.createPeriodicWave(re,im)}
  if(!gullEco){const dl=ac.createDelay(1);dl.delayTime.value=.23;const fb=ac.createGain();fb.gain.value=.3;const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2600;dl.connect(lp);lp.connect(fb);fb.connect(dl);const ent=ac.createGain();ent.gain.value=.55;ent.connect(dl);lp.connect(master);gullEco=ent}
  const pan=ac.createStereoPanner?ac.createStereoPanner():null;
  if(pan){pan.pan.value=Math.random()*1.2-.6;pan.connect(master);pan.connect(gullEco)}
  const base=1250+Math.random()*350,formas=[[1.15,1.55,.95,.55],[1.0,1.3,.82,.42],[.95,1.15,.74,.4]],n=2+Math.floor(Math.random()*2);
  let t0=t;
  for(let i=0;i<n;i++){
    const [a,b,c,d]=formas[i],f0=base*a,f1=base*b,f2=base*c;
    const o=ac.createOscillator();o.setPeriodicWave(gullWave);
    o.frequency.setValueAtTime(f0,t0);o.frequency.linearRampToValueAtTime(f1,t0+d*.3);o.frequency.exponentialRampToValueAtTime(f2,t0+d);
    const lf=ac.createOscillator(),lg=ac.createGain();lf.frequency.value=6.5;lg.gain.value=16;lf.connect(lg);lg.connect(o.frequency);
    const fm=ac.createBiquadFilter();fm.type="bandpass";fm.frequency.value=2300;fm.Q.value=1.1;
    const lo=ac.createBiquadFilter();lo.type="lowpass";lo.frequency.value=3600;
    const g=ac.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(.07*(1-i*.15),t0+d*.22);g.gain.exponentialRampToValueAtTime(.0001,t0+d);
    o.connect(fm);fm.connect(lo);lo.connect(g);g.connect(pan||master);if(!pan)g.connect(gullEco);
    o.start(t0);lf.start(t0);o.stop(t0+d+.05);lf.stop(t0+d+.05);
    t0+=d*.8+.16+Math.random()*.1;
  }
}
function gullLoop(){
  const st=$("start");if(!mar.ok||!st.classList.contains("intro"))return;
  if(ac.state==="running"&&!muted)gaivota(ac.currentTime+.05);
  setTimeout(gullLoop,6500+Math.random()*6000);
}
(function(){
  const st=$("start"),dica=$("somDica");
  const mostra=()=>{if(dica)dica.classList.toggle("on",ac&&ac.state!=="running"&&!st.classList.contains("aberto"));if(ac&&ac.state==="running")$("sound").style.display="block"};
  try{marStart();ac.onstatechange=mostra}catch(e){}
  setInterval(mostra,500);mostra();
  const unlock=()=>{try{marStart();ac.resume&&ac.resume().then(mostra)}catch(e){}};
  ["pointerdown","pointerup","keydown","touchstart","touchend","click","wheel","scroll"].forEach(ev=>addEventListener(ev,unlock,{passive:true,capture:true}));
  document.addEventListener("visibilitychange",unlock);addEventListener("focus",unlock);addEventListener("pageshow",unlock);
  const tenta=setInterval(()=>{if(ac&&ac.state==="running")return clearInterval(tenta);try{ac.resume()}catch(e){}},400);
  /* a transição para a tela do envelope baixa o mar um pouco; ao abrir, ele some */
  new MutationObserver(()=>{
    if(st.classList.contains("aberto"))marStop(1.6);
    else if(!st.classList.contains("intro")&&!mar.fim)marNivel(NIV2,2);
  }).observe(st,{attributes:true,attributeFilter:["class"]});
})();
