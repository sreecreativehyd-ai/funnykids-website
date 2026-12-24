/* Funny Kids - the look: one colour family per room, each in seven tones (0 lightest, 6 deepest) */
const INK='#2B1B5A',YEL='#FFC72C',CORAL='#FF6B4A';
const HUE={
violet:['#EFEDFF','#D6D2FF','#B0A7FF','#8A75F1','#6B4FD1','#5035A5','#362373'],
coral:['#FFECE8','#FFCAC1','#FF9D92','#FC6F61','#E64246','#C31F3E','#8F0D35'],
blue:['#DFF3FF','#ACE1FF','#68C5FF','#00A6F6','#007CCA','#004D83','#002F51'],
orange:['#FFF1DA','#FFD9A7','#FFBF6E','#FF9D36','#F4741E','#DF481A','#9A1C2E'],
pink:['#FFEBF3','#FFC8DD','#FD9BC2','#F167A4','#D83E87','#B21D68','#801149'],
teal:['#DAF7F8','#9DE9ED','#32D2DA','#00B8C3','#008E9A','#005962','#00373C'],
green:['#DFF7EB','#ABE9CD','#60D4A7','#00BA81','#00915B','#005B36','#003820']};
const tones=h=>HUE[h].map((c,i)=>`--r${i}:${c}`).join(';');
/* hills and bushes behind every screen; the colours come from the room */
const scene=()=>`<svg class="scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="var(--r3)" d="M0 720Q317 590 720 691T1440 648V900H0z"/>${bush(60,735,1)}${bush(1384,664,1.1)}<path fill="var(--r4)" d="M0 830Q432 770 864 810T1440 790V900H0z"/></svg>`;
const bush=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="var(--r4)" d="M-90 0a46 46 0 0 1 18-84 58 58 0 0 1 106-14A44 44 0 0 1 92-40 26 26 0 0 1 88 0z"/><path fill="var(--r5)" d="M10 0a60 60 0 0 0 24-98A44 44 0 0 1 92-40 26 26 0 0 1 88 0z"/></g>`;
/* Junnu with arms and feet */
const junnuSvg=()=>`<svg class="j" viewBox="164 326 500 424" aria-hidden="true"><path d="M352 640V712M452 640V712" stroke="#E9A400" stroke-width="34" stroke-linecap="round"/><path d="M322 728h58M424 728h58" stroke="${CORAL}" stroke-width="34" stroke-linecap="round"/><g class="wave"><path d="M292 560Q215 560 196 470" fill="none" stroke="#E9A400" stroke-width="32" stroke-linecap="round"/><circle cx="196" cy="466" r="25" fill="${YEL}"/></g><path d="M512 560Q560 600 556 650" fill="none" stroke="#E9A400" stroke-width="32" stroke-linecap="round"/><circle cx="556" cy="652" r="25" fill="${YEL}"/>${uSvg('look').replace('<svg ','<svg x="262" y="336" width="280" height="330" ')}</svg>`;
/* a flat shape with a solid edge to the lower right, like cut card */
const cut=(d,x='',dx=8,dy=9)=>`<g transform="translate(${dx} ${dy})" class="edge">${d}</g><g class="top">${d}</g>${x}`;
const pic=(vb,s)=>`<svg viewBox="${vb}" aria-hidden="true">${s}</svg>`;
const word=(t,z=1)=>`<span class="glyphs" style="--z:${z}">${t}</span>`;
const P_A='<path d="M100 12c17 0 25 10 31 26l48 132c6 17-3 28-19 28-14 0-20-7-25-20l-5-14H70l-5 14c-5 13-11 20-25 20-16 0-25-11-19-28L69 38c6-16 14-26 31-26z"/>';
const P_BOOK='<path d="M16 38Q70 18 120 48Q170 18 224 38V176Q170 156 120 186Q70 156 16 176z"/>';
const P_NOTE='<path d="M74 40l104-26v118h-22V56L96 71v88H74z"/><ellipse cx="64" cy="156" rx="40" ry="33"/><ellipse cx="146" cy="130" rx="36" ry="30"/>';
const P_FROG='<ellipse cx="32" cy="172" rx="36" ry="15"/><ellipse cx="188" cy="172" rx="36" ry="15"/><ellipse cx="110" cy="130" rx="88" ry="58"/><circle cx="68" cy="72" r="29"/><circle cx="152" cy="72" r="29"/>';
/* art for the five doors on the home page */
const DOOR={
letters:()=>pic('0 0 208 212',cut(P_A,face(100,82,.95))),
think:()=>pic('0 0 208 212',cut('<circle cx="100" cy="102" r="92"/>',`<text x="100" y="98" text-anchor="middle" font-size="78" font-weight="800" fill="${INK}">123</text>${face(100,126,.78)}`)),
story:()=>pic('0 0 246 206',cut(P_BOOK,`<path d="M120 48v138" stroke="var(--r1)" stroke-width="6"/>${face(120,96,1.1)}`)),
music:()=>pic('10 0 192 204',cut(P_NOTE,face(64,146,.68))),
draw:()=>pic('4 0 200 208',cut('<path transform="rotate(20 100 100)" d="M62 62L92 10q8-12 16 0l30 52v136H62z"/>',`<g transform="rotate(20 100 100)"><path fill="var(--r5)" d="M62 80h76v12H62z"/>${face(100,118,.95)}</g>`)),
move:()=>pic('-8 34 238 160',`<g fill="var(--r1)">${P_FROG.replaceAll('ry="15"','ry="15" fill="var(--r4)"')}</g><circle cx="68" cy="70" r="18" fill="#fff"/><circle cx="152" cy="70" r="18" fill="#fff"/><circle cx="71" cy="71" r="10.500" fill="${INK}"/><circle cx="155" cy="71" r="10.500" fill="${INK}"/><path fill="${INK}" d="M66 118Q110 134 154 118Q150 164 110 164T66 118z"/><path fill="#FF7A78" d="M88 154Q110 138 132 154Q124 164 110 164T88 154z"/>`)};
/* art on the cards inside a room */
const CARD={
abc:()=>word('A'),telugu:()=>word('అ'),hindi:()=>word('अ'),spell:()=>word('CAT',.5),
count:()=>pic('0 0 200 212',`<path d="M100 168q10 14 0 34" stroke="${INK}" stroke-width="5" fill="none"/>`+cut('<path d="M100 8c44 0 70 32 70 72 0 46-38 82-62 88l7 13H85l7-13C68 162 30 126 30 80 30 40 56 8 100 8z"/>',face(100,68,1.2))),
quiz:()=>word('?',1.1),
memory:()=>pic('0 0 208 206',cut('<rect x="10" y="30" width="96" height="136" rx="20" transform="rotate(-10 58 98)"/>')+`<g transform="rotate(8 140 104)"><rect x="98" y="35" width="96" height="136" rx="20" fill="var(--r5)"/><rect x="90" y="26" width="96" height="136" rx="20" fill="${YEL}"/></g>${face(138,82,.9)}`),
puzzle:()=>pic('0 0 208 208',cut('<path d="M22 62h48c-14-34 8-50 28-50s42 16 28 50h52v50c34-14 42 8 42 26s-8 42-42 28v40H22z" transform="scale(.86) translate(-4 4)"/>',face(82,104,1.1))),
wow:()=>pic('0 0 220 212',cut('<path stroke-width="22" stroke-linejoin="round" d="M108 22l25 51 57 8-41 40 10 57-51-27-51 27 10-57-41-40 57-8z"/>',face(108,94,.95)))};
/* the balloon used in the sums game */
const balloonSvg=h=>`<svg viewBox="-84 -96 168 292" aria-hidden="true"><path d="M0 92q16 44-4 100" stroke="${INK}" stroke-width="4" fill="none"/><path fill="${HUE[h][3]}" d="M0-92c54 0 80 38 80 84 0 52-42 88-68 96l8 16h-40l8-16c-26-8-68-44-68-96 0-46 26-84 80-84z"/><path fill="${HUE[h][4]}" d="M34-84c30 14 46 42 46 76 0 52-42 88-68 96l8 16H0C44 60 62-20 34-84z"/><path d="M-50-28q4-28 26-38" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;
/* అమ్మ has her own picture */
const ammaSvg=`<svg viewBox="-112 -128 224 278" aria-label="అమ్మ"><path fill="${INK}" d="M-66-20Q-74-122 0-122T66-20Q66 20 44 40H-44Q-66 20-66-20z"/><path d="M52 10Q84 50 76 130" stroke="${INK}" stroke-width="26" stroke-linecap="round" fill="none"/><circle cx="62" cy="26" r="9" fill="#fff"/><circle cx="74" cy="42" r="9" fill="#fff"/><circle cx="56" cy="42" r="9" fill="#fff"/><path fill="#B9714A" d="M-24 40h48v44h-48z"/><path fill="#CF8659" d="M-54-34Q-56-88 0-88T54-34Q52 54 0 54T-54-34z"/><path fill="${INK}" d="M0-98Q-62-92-58-22Q-34-34 0-86Q34-34 58-22Q62-92 0-98z"/><circle cy="-44" r="6" fill="${CORAL}"/><ellipse cx="-22" cy="-14" rx="6.500" ry="8" fill="${INK}"/><ellipse cx="22" cy="-14" rx="6.500" ry="8" fill="${INK}"/><path d="M-18 16Q0 36 18 16" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-54" cy="8" r="7" fill="${YEL}"/><circle cx="54" cy="8" r="7" fill="${YEL}"/><path fill="#7C5CFF" d="M-104 150Q-104 74-24 70Q0 92 24 70Q104 74 104 150z"/><path fill="${YEL}" d="M24 70Q44 72 58 78L-40 150H-76z"/></svg>`;
