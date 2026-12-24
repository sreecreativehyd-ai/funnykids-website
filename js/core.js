/* Funny Kids - saved progress, sound, voice, stars */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY='funnykids_v2',today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const S=Object.assign({age:0,stars:0,eggs:0,bag:[],placed:[],got:{},plays:{},time:{},day:'',done:[],bonus:false,brk:20,sound:true,seen:{}},(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}})());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const lvl=()=>S.age||1;

/* cleanup: every screen registers its timers so nothing keeps running behind */
let bin=[];const later=(f,ms)=>{const t=setTimeout(f,ms);bin.push(()=>clearTimeout(t));return t},every=(f,ms)=>{const t=setInterval(f,ms);bin.push(()=>clearInterval(t));return t};
const sweep=()=>{bin.forEach(f=>f());bin=[];hush()};

/* sound effects made in the browser, no files */
let ac;const audio=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running'&&ac.state!=='closed')ac.resume().catch(()=>{});return ac};
/* phones: play even when the ring switch is on silent, wake the sound on the first touch, and again after a call or another app */
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
['pointerdown','touchend','keydown'].forEach(e=>addEventListener(e,()=>{if(!ac||ac.state!=='running')audio()},{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush();else if(ac)audio()});
function tone(f,t=0,d=.25,type='triangle',v=.22){if(!S.sound)return;try{const a=audio(),o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.015);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d+.03)}catch(e){}}
const fx={ok(){[523,659,784].forEach((f,i)=>tone(f,i*.08,.3))},no(){tone(240,0,.18,'sine');tone(200,.12,.22,'sine')},tap(){tone(620,0,.09,'sine',.14)},pop(){tone(900,0,.07,'square',.08);tone(420,.04,.1,'sine')},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,.4))}};

/* voice */
const LANG={en:'en-IN',te:'te-IN',hi:'hi-IN'};let voices=[];
const synth=window.speechSynthesis;const loadV=()=>{voices=synth?synth.getVoices():[]};if(synth){loadV();synth.onvoiceschanged=loadV}
const vkey=v=>v.lang.replace('_','-').toLowerCase();
const voiceFor=l=>voices.find(v=>vkey(v)===LANG[l].toLowerCase())||voices.find(v=>vkey(v).startsWith(l))||null;
const hasVoice=l=>!!voiceFor(l);
/* recorded voice: packs in /voice add {text:[base64 mp3, word start times]} to VO; the device voice is only a fallback */
const VO=window.VO=window.VO||{},vbuf={};let vtok=0,vsrc=null;const vfind=(t,l)=>VO[l+'|'+t];
function packs(...n){n.forEach(k=>{if(document.getElementById('vo-'+k))return;const s=document.createElement('script');s.id='vo-'+k;s.src='voice/'+k+'.js?v=6';s.onerror=()=>{s.remove();if(!packs[k]){packs[k]=1;setTimeout(()=>{packs[k]=0;packs(k)},1500)}};document.head.append(s)})}
const packReady=n=>new Promise(r=>{const s=document.getElementById('vo-'+n);if(!s||window.VOK&&VOK[n])return r();s.addEventListener('load',r);s.addEventListener('error',r);setTimeout(r,6000)});
function vdecode(k){return vbuf[k]=vbuf[k]||new Promise((ok,no)=>{const b=atob(VO[k][0]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);audio().decodeAudioData(u.buffer,ok,no)})}
function playVoice(ts,l,o){const tok=++vtok,ks=ts.map(t=>l+'|'+t);let i=0;
 const fin=()=>{$$('.u.talk').forEach(u=>u.classList.remove('talk'));o.end&&o.end()};
 (function nx(){if(tok!==vtok)return;if(i===ks.length)return fin();const k=ks[i++];vdecode(k).then(b=>{if(tok!==vtok)return;const a=audio(),s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=1.25;s.connect(g).connect(a.destination);vsrc=s;$$('.u').forEach(u=>u.classList.add('talk'));
  const w=VO[k][1],t0=a.currentTime;if(o.only!=null&&w){const from=w[o.only],to=w[o.only+1]||b.duration;s.onended=fin;s.start(0,Math.max(0,from-.03),to-from+.03);return}
  s.onended=()=>{if(tok===vtok)setTimeout(nx,120)};s.start();if(o.word&&w){let q=-1;const tick=()=>{if(tok!==vtok||vsrc!==s)return;let n=0;const t=a.currentTime-t0;while(n<w.length&&w[n]<=t)n++;if(n-1!==q){q=n-1;q>=0&&o.word(q)}if(n<w.length)setTimeout(tick,50)};tick()}
 }).catch(()=>nx())})();return true}
function hush(){vtok++;if(vsrc){try{vsrc.onended=null;vsrc.stop()}catch(e){}vsrc=null}if(synth)synth.cancel();$$('.u.talk').forEach(u=>u.classList.remove('talk'))}
function say(t,l='en',o={}){hush();const ts=[].concat(t);if(S.sound&&ts.every(x=>vfind(x,l)))return playVoice(ts,l,o);t=ts.join(' ');o.word=null;if(!synth||!S.sound||(l!=='en'&&voices.length&&!hasVoice(l))){o.end&&later(o.end,o.wait||1200);return false}
 const m=new SpeechSynthesisUtterance(t);m.lang=LANG[l];const v=voiceFor(l);if(v)m.voice=v;m.rate=o.rate||.85;m.pitch=1.1;
 let over=false;const fin=()=>{if(over)return;over=true;$$('.u.talk').forEach(u=>u.classList.remove('talk'));o.end&&o.end()};
 m.onstart=()=>$$('.u').forEach(u=>u.classList.add('talk'));m.onend=fin;m.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')fin();else over=true};m.onboundary=e=>o.word&&o.word(e.charIndex);
 synth.speak(m);return true}
const clean=s=>s.replace(/[^\p{L}\p{M}\p{N}\s.,!?'"-]/gu,'').trim();

/* pictures */
const starSvg='<svg class="star" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC72C" stroke="#FFC72C" stroke-width="6" stroke-linejoin="round" d="M24 6l5.6 11.6 12.7 1.7-9.3 8.8 2.3 12.6L24 34.6l-11.3 6.1L15 28.1l-9.3-8.8 12.7-1.7z"/></svg>';
const homeSvg='<svg viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M19 6L9 16l10 10"/></svg>';
/* the logo idea everywhere: every thing in this world has the same laughing face */
const face=(x,y,k=1,c='#2B1B5A')=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="-22" cy="0" rx="8.5" ry="10" fill="${c}"/><ellipse cx="22" cy="0" rx="8.5" ry="10" fill="${c}"/><circle cx="-19" cy="-4" r="3" fill="#fff"/><circle cx="25" cy="-4" r="3" fill="#fff"/><path fill="${c}" d="M-20 17Q0 24 20 17Q19 42 0 42T-20 17Z"/><path fill="#FF7A78" d="M-11 36Q0 26 11 36Q6 42 0 42T-11 36Z"/></g>`;
const egg=c=>`<svg viewBox="0 0 120 150"><path fill="${c}" d="M60 4c32 0 54 52 54 86 0 36-24 56-54 56S6 126 6 90C6 56 28 4 60 4z"/><path d="M8 92l16-14 18 14 18-14 18 14 18-14 16 14" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/></svg>`;

function confetti(n=40){const f=$('#fx'),c=['#FC6F61','#FFC72C','#00BA81','#FFFFFF','#F167A4','#00A6F6'];for(let i=0;i<n;i++){const e=document.createElement('i'),a=Math.random()*6.28,r=160+rnd(420);e.style.cssText=`left:50%;top:45%;background:${pick(c)};--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r+160}px;--r:${rnd(900)}deg`;f.append(e);setTimeout(()=>e.remove(),1600)}}
function layer(html,cls=''){const l=$('#layer');l.innerHTML=`<div class="over ${cls}" style="${tones('violet')}" role="dialog" aria-modal="true" tabindex="-1">${cls==='wh'?'':scene()}${html}</div>`;l.firstChild.focus({preventScroll:true});return l.firstChild}
const closeLayer=()=>{$('#layer').innerHTML=''};
function addStars(n){const b=Math.floor(S.stars/5);S.stars+=n;S.eggs+=Math.floor(S.stars/5)-b;save();$$('.nstars').forEach(e=>e.textContent=S.stars)}

/* eyes follow the finger or mouse, and blink */
addEventListener('pointermove',e=>$$('.u.look').forEach(u=>{const r=u.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/3,d=Math.hypot(dx,dy)||1,k=Math.min(9,d/28);$$('.eye',u).forEach(y=>y.style.transform=`translate(${dx/d*k}px,${dy/d*k}px)`)}),{passive:true});
setInterval(()=>$$('.u').forEach(u=>{u.classList.add('blink');setTimeout(()=>u.classList.remove('blink'),130)}),4200);
