/* Funny Kids - home, moving between games, missions, breaks, grown-ups corner */
/* name, line for grown-ups, colour family, start, skill, room */
const ACT={
abc:['ABC','coral',e=>letters(EN,'en',e),'Reading','letters'],
telugu:['తెలుగు','coral',e=>letters(TE,'te',e),'Languages','letters'],
hindi:['हिन्दी','coral',e=>letters(HI,'hi',e),'Languages','letters'],
spell:['Words','coral',spell,'Reading','letters'],
count:['Sums','blue',count,'Numbers','think'],
quiz:['Why?','blue',quiz,'Thinking','think'],
memory:['Memory','blue',memory,'Thinking','think'],
puzzle:['Puzzles','blue',puzzle,'Thinking','think'],
wow:['Wow!','blue',wow,'Thinking','think'],
story:['Stories','orange',story,'Reading',''],
music:['Music','pink',music,'Creating',''],
draw:['Paint','teal',draw,'Creating',''],
move:['Move','green',move,'Body',''],
world:['My World','violet',world,'','']};
/* the six doors on the home page; a door opens a room of games, or one game directly */
const ROOM={letters:['Letters','coral'],think:['Think','blue'],story:['Stories','orange'],draw:['Paint','teal'],music:['Music','pink'],move:['Move','green']};
const inRoom=k=>Object.keys(ACT).filter(z=>ACT[z][4]===k);let cur=null;
const app=$('#app'),go=h=>{location.hash===h?route():location.hash=h};

function dayCheck(){if(S.day!==today()){S.day=today();S.done=[];S.bonus=false;save()}}
function missions(){dayCheck();const ks=Object.keys(ACT).filter(k=>k!=='world'&&k!=='move');let x=[...today()].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7);const o=[];while(o.length<2){x=(x*1103515245+12345)>>>0;const k=ks[(x>>>8)%ks.length];if(!o.includes(k))o.push(k)}return[...o,'move']}
function mark(k,st){dayCheck();S.plays[k]=(S.plays[k]||0)+1;const m=missions();if(m.includes(k)&&!S.done.includes(k)){S.done.push(k);if(m.every(z=>S.done.includes(z))&&!S.bonus){S.bonus=true;S.eggs++}}save()}

const chips=()=>`<div class="tools"><button id="snd" aria-label="Sound on or off">${sndSvg()}</button><button id="wd" aria-label="${S.stars} stars. Open my world">${starSvg}<span class="nstars">${S.stars}</span></button></div>`;
const sndSvg=()=>`<svg viewBox="0 0 32 32"><path fill="currentColor" d="M4 12h6l8-7v22l-8-7H4z"/><path fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" d="${S.sound?'M22 12q3 4 0 8M26 8q6 8 0 16':'M23 13l6 6M29 13l-6 6'}"/></svg>`;
/* Play opens today's next game; after all three, the game played least */
function nextUp(){const ms=missions();return ms.find(k=>!S.done.includes(k))||Object.keys(ACT).filter(z=>z!=='world').sort((a,b)=>(S.plays[a]||0)-(S.plays[b]||0))[0]}

function home(){sweep();cur=null;dayCheck();document.title='Funny Kids - learn, laugh and play';
app.innerHTML=`<main><section class="home" style="${tones('violet')}"><svg class="hills" viewBox="0 0 1440 500" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--r4)" d="M0 60Q317-60 720 31T1440-12V500H0z"/><path fill="var(--r5)" d="M0 210Q432 130 864 180T1440 160V500H0z"/></svg><svg class="hb l" viewBox="-114 -146 234 146" aria-hidden="true">${bush(0,0,1)}</svg><svg class="hb r" viewBox="-114 -146 234 146" aria-hidden="true">${bush(0,0,1)}</svg><header><img class="logo" src="img/logo.svg" alt="Funny Kids">${chips()}</header>
<div class="hero"><button class="mascot tap" aria-label="Tap for a joke">${junnuSvg()}</button><div class="say"><h1 aria-live="polite">Hi! Let us play.</h1><button class="big" id="go">Play</button></div></div>
<nav class="doors" aria-label="Rooms">${Object.entries(ROOM).map(([k,r])=>`<button class="door tap" data-go="${k}" style="${tones(r[1])}"><span class="art">${DOOR[k]()}</span><b>${r[0]}</b></button>`).join('')}</nav></section>
<section class="grown"><div><h2>For grown-ups</h2><button class="big w" id="gr">Progress and settings</button></div><div><p>Made for ages 3 to 8. Children practise reading, numbers, Telugu, Hindi, thinking, music, art and movement. After a while we ask them to stop, stretch and look away from the screen.</p><p>No ads, no chat, no sign-up. Progress stays only on this device.</p><p>Designed and made by Sree Creative, Hyderabad.</p></div></section></main>`;
const h=$('.say h1'),m=$('.mascot'),u=$('.j',m);let j=-1;
m.onclick=()=>{u.classList.remove('hop');void u.getBoundingClientRect();u.classList.add('hop');fx.pop();j=(j<0?rnd(JOKES.length):j+1)%JOKES.length;const[a,b]=JOKES[j];h.classList.add('joke');h.textContent=a;const pun=()=>{if(h.isConnected&&h.textContent===a){h.textContent=b;fx.ok();say(b)}};say(a,'en',{end:()=>later(pun,700)})||later(pun,2600)};
$('#go').onclick=()=>{fx.tap();go('#'+nextUp())};$('#wd').onclick=()=>go('#world');$('#snd').onclick=e=>{S.sound=!S.sound;save();if(!S.sound)hush();e.currentTarget.innerHTML=sndSvg()};$('#gr').onclick=gate;$$('[data-go]').forEach(b=>b.onclick=()=>{fx.tap();go('#'+b.dataset.go)});
if(!opened)intro()}

const shell=(h,t,body)=>`<main class="stage" style="${tones(h)}">${scene()}<header class="bar"><button class="round" aria-label="Back">${homeSvg}</button><h1>${t}</h1><div class="count" aria-label="Stars">${starSvg}<span class="nstars">${S.stars}</span></div></header>${body}</main>`;
function room(k){sweep();cur=null;const r=ROOM[k],t=r[0];document.title=t+' - Funny Kids';
app.innerHTML=shell(r[1],'',`<section class="play room"><h1>${t}</h1><div class="shelf n${inRoom(k).length}">${inRoom(k).map(z=>`<button class="doorc tap" data-go="${z}"><span class="art">${CARD[z]()}</span><b>${ACT[z][0]}</b></button>`).join('')}</div></section>`);
$('.round').onclick=()=>go('#');$$('[data-go]').forEach(b=>b.onclick=()=>{fx.tap();go('#'+b.dataset.go)});scrollTo(0,0)}

/* start page: shown once each time the site is opened */
let opened=false;
function intro(){opened=true;const L=c=>`<span>${c}</span>`;const l=layer(`<div class="start"><img src="img/logo.svg" alt="Funny Kids"><h2 aria-label="Junnu">${L('J')}${L(uSvg('look'))}${L('n')}${L('n')}${L('u')}</h2><p>Smart games that transform little minds</p><button class="big">Let us play!</button></div>`,'t');$('button',l).onclick=()=>{closeLayer();if(S.age){fx.win();confetti();say('Hello! Let us play!')}else{fx.tap();ageAsk()}}}

function ageAsk(){const l=layer(`${uSvg('look')}<h2>Hello! How old are you?</h2><div class="btns">${[[1,'3 or 4'],[2,'5 or 6'],[3,'7 or 8']].map(a=>`<button class="big w" data-a="${a[0]}" style="font-size:34px;min-height:92px">${a[1]}</button>`).join('')}</div>`,'t');$$('[data-a]',l).forEach(b=>b.onclick=()=>{S.age=+b.dataset.a;save();fx.win();confetti();closeLayer();say('Hello! I am so happy you are here. Let us play!')})}

const PACK={abc:['abc'],telugu:['telugu'],hindi:['hindi'],count:['count'],quiz:['quiz'],spell:['words','abc'],memory:['words'],story:['story-en','story-te'],music:['music'],wow:['wow']};packs('main');
function run(k){sweep();cur=k;packs(...(PACK[k]||[]));const a=ACT[k];document.title=a[0]+' - Funny Kids';app.innerHTML=shell(a[1],a[0],'<section class="play g-'+k+'"></section>');$('.round').onclick=()=>go('#'+a[4]);scrollTo(0,0);const el=$('.play');Promise.all((PACK[k]||[]).map(packReady)).then(()=>{if(el.isConnected)a[2](el)})}

/* the end of one game always opens the door to the next one */
function finish(st,msg,extra='',show=''){const k=cur;hush();mark(k,st);const before=S.eggs;addStars(st);const eg=S.eggs>before;fx.win();confetti(60);const left=missions().filter(z=>!S.done.includes(z)),same=ACT[k][3],opts=Object.keys(ACT).filter(z=>z!==k&&z!=='world'&&ACT[z][3]!==same);const nx=left[0]||opts.sort((a,b)=>(S.plays[a]||0)-(S.plays[b]||0))[0];
const h=pick(['Hooray!','You did it!','Super work!','Wonderful!']);const l=layer(`${uSvg('hop')}<h2>${h}</h2><div class="stars3">${Array(st).fill(0).map((_,i)=>starSvg.replace('class="star"',`style="animation-delay:${i*.18}s"`)).join('')}</div><p>${msg||(st===3?'You really thought about that.':'You kept trying. That is how brains grow!')}</p>${show}<div class="btns">${eg?'<button class="big" data-x="egg">Open your egg!</button>':''}<button class="big ${eg?'w':''}" data-x="nx">Next: ${ACT[nx][0]}</button><button class="big w" data-x="re">Play again</button>${extra}<button class="link" data-x="hm">Home</button></div>`,'t');say(msg?[h,msg]:h);
$$('[data-x]',l).forEach(b=>b.onclick=()=>{const x=b.dataset.x;closeLayer();x==='nx'?go('#'+nx):x==='re'?run(k):x==='egg'?hatch(()=>go('#world')):go('#')})}

/* screen break: counted only while the page is in view */
let used=0,due=false;setInterval(()=>{if(document.hidden)return;used+=10;const t=S.time;t[today()]=(t[today()]||0)+10;const ks=Object.keys(t);if(ks.length>14)delete t[ks[0]];save();if(S.brk&&used>=S.brk*60)due=true;if(due&&used>=S.brk*60+300&&!$('#layer').innerHTML)brk()},10000);
function brk(){used=0;due=false;sweep();let t=60;const l=layer(`<div class="mv" style="margin-top:auto">🐸</div><h2>Frog break!</h2><p>Stand up, jump, drink water, and look at something far away.</p><div class="ring">${t}</div><div class="btns"><button class="big w" data-b="bye">Bye for today</button></div>`,'t');say('Frog break! Stand up and jump. Then look at something far away.');const i=setInterval(()=>{if(!l.isConnected)return clearInterval(i);t--;$('.ring',l).textContent=t;if(t<=0){clearInterval(i);$('.ring',l).remove();$('.btns',l).insertAdjacentHTML('afterbegin','<button class="big" data-b="go">I am ready</button>');$('[data-b=go]',l).onclick=()=>{closeLayer();route()}}},1000);$('[data-b=bye]',l).onclick=()=>{clearInterval(i);const e=layer(`${uSvg()}<h2>Bye bye! See you tomorrow.</h2><p>Your stars and stickers are safe.</p><div class="btns"><button class="link">Home</button></div>`,'t');say('Bye bye! See you tomorrow.');$('button',e).onclick=()=>{closeLayer();go('#')}}}

function gate(){const a=6+rnd(4),b=6+rnd(4);const l=layer(`<form class="gate" style="margin:auto;display:grid;gap:20px;justify-items:center"><h2 style="font-size:46px">Grown-ups only</h2><p>What is ${a} × ${b}?</p><input inputmode="numeric" aria-label="Answer" autocomplete="off"><div class="btns" style="margin:0"><button class="big" type="submit">Open</button><button class="link" type="button">Back</button></div></form>`,'wh');$('input',l).focus();$('.link',l).onclick=closeLayer;$('form',l).onsubmit=e=>{e.preventDefault();if(+$('input',l).value===a*b)parents();else{$('input',l).value='';fx.no()}}}
function parents(){const sk={};Object.entries(S.plays).forEach(([k,n])=>{const s=ACT[k]&&ACT[k][3];if(s)sk[s]=(sk[s]||0)+n});const mx=Math.max(1,...Object.values(sk));const min=Math.round((S.time[today()]||0)/60);
const ch=(id,o,v)=>`<div class="tabs" id="${id}">${o.map(x=>`<button data-v="${x[0]}" class="${x[0]===v?'on':''}">${x[1]}</button>`).join('')}</div>`;
const l=layer(`<div class="set"><div style="display:flex;justify-content:space-between;align-items:center"><h2>For grown-ups</h2><button class="big" id="cx">Close</button></div>
<p>Today: ${min} minute${min===1?'':'s'}. Letters traced: English ${(S.got.en||[]).length} of 26, Telugu ${(S.got.te||[]).length} of ${TE.length}, Hindi ${(S.got.hi||[]).length} of ${HI.length}.</p>
<div><h3>Games finished</h3>${Object.keys(sk).length?`<div class="bars">${Object.entries(sk).sort((a,b)=>b[1]-a[1]).map(([s,n])=>`<span>${s}</span><i style="width:${n/mx*100}%"></i><span>${n}</span>`).join('')}</div>`:'<p>Nothing yet. Play the first one together!</p>'}</div>
<div><h3>Level</h3>${ch('ag',[[1,'Ages 3-4'],[2,'Ages 5-6'],[3,'Ages 7-8']],lvl())}</div><div><h3>Ask for a break every</h3>${ch('br',[[10,'10 min'],[20,'20 min'],[30,'30 min'],[0,'Never']],S.brk)}</div>
<div></div>
<button class="link" id="rs" style="justify-self:start">Erase all progress</button></div>`,'wh');$('#cx').onclick=()=>{closeLayer();route()};
[['ag','age'],['br','brk']].forEach(([i,k])=>$$('#'+i+' button').forEach(b=>b.onclick=()=>{S[k]=+b.dataset.v;used=0;due=false;save();$$('#'+i+' button').forEach(z=>z.classList.toggle('on',z===b))}));let sure=false;$('#rs').onclick=e=>{if(!sure){sure=true;e.target.textContent='Tap again to erase stars, stickers and progress';return}localStorage.removeItem(KEY);location.hash='';location.reload()}}

function route(){closeLayer();if(location.hash.slice(1))opened=true;if(due)return brk();const k=location.hash.slice(1);ACT[k]?run(k):ROOM[k]?room(k):home()}
addEventListener('hashchange',route);route();
