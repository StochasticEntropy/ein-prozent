// Sprachbilder. Die Signatur bindet jeden Hinweis an genau seine Fragen- und Schrittversion.
(function(root) {
  'use strict';
  function stamp(q,s) {
    const input=[q.q,s.text,s.board,s.big].join('|');
    let h=0;
    for(const c of input) h=Math.imul(31,h)+c.charCodeAt(0)|0;
    return (h>>>0).toString(36);
  }
  const scenes=new Map();
  function plan(id,index,key,draw,...args){scenes.set(id+'/'+index,{key,draw,args});}
  const ink='#092c31',cream='#fff4dc',gold='#ffd276',mint='#84e7c2',red='#ff9781',blue='#94d9fa',shade='#235052';
  const css=`<style>
    @keyframes sprPlusIn {from{opacity:0;transform:translate(var(--dx),var(--dy))}}
    @keyframes sprPlusDraw {from{stroke-dashoffset:1}}
    @keyframes sprPlusTurn {from{transform:rotate(180deg)}}
    @keyframes sprPlusFlip {from{transform:scale(var(--sx),var(--sy))}}
    @media(prefers-reduced-motion:no-preference) {
      .sml-sprache .sp-ein {animation:sprPlusIn .6s cubic-bezier(.27,.1,.2,1) var(--t) both}
      .sml-sprache .sp-zug {stroke-dasharray:1;animation:sprPlusDraw .46s ease var(--t) both}
      .sml-sprache .sp-dreh {animation:sprPlusTurn 1.05s ease-in-out var(--t) both}
      .sml-sprache .sp-spiegel {animation:sprPlusFlip 1.05s ease-in-out var(--t) both}
      .ws-paused .sml-sprache * {animation-play-state:paused!important}
      .calm .sml-sprache * {animation:none!important}
    }
  </style>`;
  const join=(a,f)=>Array.from(a,f).join(''),rep=(n,f)=>join({length:n},(_,j)=>f(j));
  const rect=(x,y,w,h,c=shade,r=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c=cream)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c=cream,w=5,fill='none',t=null)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"${t===null?'':` class="sp-zug" pathLength="1" style="--t:${t}ms"`}/>`;
  const stroke=(d,c=gold,t=0,w=5)=>path(d,c,w,'none',t);
  const at=(x,y,body,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;
  const fly=(body,t=0,x=0,y=14)=>`<g class="sp-ein" style="--t:${t}ms;--dx:${x}px;--dy:${y}px">${body}</g>`;
  function text(x,y,s,c=cream,size=34,width=580){
    const len=Array.from(String(s)).reduce((sum,ch)=>sum+(/[MWmw]/.test(ch) ? .98 : /[iIl., ]/.test(ch) ? .36 : /[A-ZÄÖÜ]/.test(ch) ? .79 : .64),0);
    const n=Math.min(size,width/Math.max(.5,len));
    return `<text x="${x}" y="${y+n*.34}" font-size="${n}" fill="${c}">${s}</text>`;
  }
  const tile=(x,y,w,h,s,c=shade)=>rect(x-w/2,y-h/2,w,h,c)+text(x,y,s,c===shade?cream:ink,Math.min(39,h*.64),w-14);
  const arrow=(x,y,X,Y,c=gold,t=0)=>{
    const a=Math.atan2(Y-y,X-x),u=Math.cos(a),v=Math.sin(a);
    return stroke(`M${x} ${y}L${X} ${Y}`,c,t)+fly(path(`M${X-12*u-8*v} ${Y-12*v+8*u}L${X} ${Y}L${X-12*u+8*v} ${Y-12*v-8*u}`,c),t+240,0,0);
  };
  // Ein einziges Wortstück verteilt sich auf alle offenen Stellen.
  function insert(common,ends,first=false) {
    const a=ends.split(' '),dy=Math.min(80,270/a.length),width=Math.min(205,46+common.length*30);
    const from=first?107:533,into=first?326:314;
    return tile(from,150,194,71,common,gold)+join(a,(word,k)=>{
      const bad=word.endsWith('!'),y=150+dy*(k-(a.length-1)/2),t=k*270;
      const edge=into+(first?1:-1)*width/2;
      const outer=first?614:26;
      const w=Math.min(191,Math.abs(outer-edge)-4);
      const x=first?edge+4+w/2:edge-4-w/2;
      return tile(x,y,w,54,word.replace('!',''))+
        fly(tile(into,y,width,54,common,bad?red:mint),210+t,from-into,150-y)+
        (bad?stroke(`M${Math.min(x,into)-w*.42} ${y+24}L${Math.max(x,into)+w*.42} ${y-24}`,red,490+t,6):'');
    });
  }
  function bridge(left,middle,right){
    const a=left.split(' '),b=right.split(' '),width=Math.min(216,65+middle.length*26);
    return tile(320,150,width,71,middle,gold)+join([a,b],(row,j)=>join(row,(word,k)=>{
      const x=j?530:110,y=150+86*(k-(row.length-1)/2),end=j?433:207;
      return stroke(`M${320+(j?1:-1)*width/2} 150L${end} ${y}`,j?mint:blue,180+j*550+k*155,4)+
        fly(tile(x,y,190,66,word,j?mint:blue),280+j*550+k*155,j?-62:62,0);
    }));
  }
  // Mit jedem Silbenbogen erscheint genau ein Punkt.
  function syllables(list){
    const rows=list.split(' '),h=Math.min(89,274/rows.length);
    return join(rows,(str,j)=>{
      const parts=str.split('-'),w=Math.min(113,446/parts.length),y=142+h*(j-(rows.length-1)/2);
      return join(parts,(s,k)=>{
        const x=248+w*(k-(parts.length-1)/2),t=j*240+k*180;
        return fly(text(x,y,s,cream,Math.min(36,h*.51),w-9),t)+
          stroke(`M${x-w*.44} ${y+h*.24}q${w*.44} ${h*.32} ${w*.88} 0`,k%2?mint:gold,t+90,4)+
          fly(dot(495+k*21,y,8,k%2?mint:gold),t+320,x-495-k*21,h*.38);
      })+fly(text(613,y,parts.length,mint,31),j*240+parts.length*180+300);
    });
  }
  function countWords(sentence){
    const words=sentence.split(' '),widths=words.map(s=>s.length*14+34),total=widths.reduce((a,b)=>a+b);
    let x=(640-total)/2;
    return join(words,(s,k)=>{
      const w=widths[k],t=k*230,c=/nicht|fünf/.test(s)?gold:shade;
      x+=(w+(widths[k-1]||0))/2;
      return tile(x,103,w-5,64,s,c)+stroke(`M${x} 141v31`,mint,t)+fly(dot(x,212,29,mint)+text(x,212,k+1,ink,32),t+170,0,-55);
    });
  }
  function alphabet(rows){
    return join(rows.split(' '),(word,j)=>{
      const x=k=>125+k*130,y=rows.includes(' ')?68+144*j:143;
      return join(word,(a,k)=>{
        const n=a.charCodeAt(0)-64,t=j*650+k*210,c=k&&a<word[k-1]?red:mint;
        return tile(x(k),y-23,76,61,a)+fly(text(x(k),y+36,n,c,35),t,0,-41)+
          (k?arrow(x(k)-87,y+36,x(k)-43,y+36,c,t-130):'');
      });
    });
  }
  function zig(i){
    const x=j=>49+j*77;
    return join('AZBYCXD'+(i===2?'W':'?'),(c,j)=>{
      const use=i===2||j%2===i&&j!==7,y=i===2?150:j%2?214:86;
      return (use&&j>1?stroke(`M${x(j-2)} ${y+(j%2?39:-39)}q77 ${j%2?61:-61} 154 0`,j%2?gold:mint,j*140):'')+
        fly(tile(x(j),y,66,64,c,use?j%2?gold:mint:shade),j*145,0,(j%2?1:-1)*(i===2?65:-55))+
        text(x(j),i===2?262:150,j+1,cream,25);
    });
  }
  function classRoom(i){
    return rep(20,k=>{
      const x=66+(k%10)*56,y=70+Math.floor(k/10)*81;
      const c=k<19||!i?mint:i===1?gold:red;
      return fly(dot(x,y-16,13,c)+rect(x-19,y+1,38,28,c,12),k*34)+
        (k===19&&i===1?stroke(`M${x-21} ${y+24}l42 -49`,red,920):'');
    })+fly(text(320,246,['20 gesund','höchstens 19 gesund','mindestens 1 krank','19 gesund + 1 krank genügt'][i],i?gold:mint,35),760);
  }
  function slots(i){
    return join('KLMNOP',(c,k)=>{
      const x=85+k*94,inside=k>0&&k<5;
      return fly(tile(x,125,72,65,c,i>1&&inside?mint:shade)+text(x,58,k+11,gold,26),75*k)+
        (i===1&&k<5?stroke(`M${x} 174q47 68 94 0`,gold,215*k)+fly(text(x+47,241,k+1,gold,28),k*215+250):'')+
        (i>=2&&inside?fly(dot(x,228,27,mint)+text(x,228,k,ink,32),k*180,0,-82):'');
    });
  }
  // Einheitliche Blockschrift. Jeder Eintrag ist ein eigener Strich.
  const strokes={
    A:['M-30 41L0 -41','M0 -41L30 41','M-20 14H20'],
    B:['M-26 -40V40','M-26 -40H6C38 -40 38 0 6 0H-26','M-26 0H6C38 0 38 40 6 40H-26'],
    C:['M27 -28C-46 -91 -46 91 27 28'],
    D:['M-26 -40V40','M-26 -40H-5C42 -40 42 40 -5 40H-26'],
    E:['M-27 -40V40','M-27 -40H27','M-27 0H19','M-27 40H27'],
    F:['M-27 -40V40','M-27 -40H27','M-27 0H19'],
    G:['M28 -28C-34 -89 -53 55 5 41L28 34V2H7'],
    H:['M-28 -40V40','M28 -40V40','M-28 0H28'],
    I:['M0 -40V40'],J:['M24 -40V15Q24 62 -22 31'],
    K:['M-28 -40V40','M-28 7L26 -40','M-16 -3L28 40'],
    L:['M-26 -40V40','M-26 40H26'],
    M:['M-30 40V-40','M-30 -40L0 21','M0 21L30 -40','M30 -40V40'],
    N:['M-28 40V-40','M-28 -40L28 40','M28 40V-40'],
    O:['M0 -41C-40 -41 -40 41 0 41C40 41 40 -41 0 -41Z'],
    P:['M-27 -40V40','M-27 -40H4C37 -40 37 4 4 4H-27'],
    S:['M26 -30C-8 -65 -61 -13 0 0C61 13 8 65 -26 30'],
    T:['M-30 -40H30','M0 -40V40'],
    U:['M-27 -40V14Q-27 40 0 40Q27 40 27 14V-40'],
    W:['M-30 -40L-18 40','M-18 40L0 0','M0 0L18 40','M18 40L30 -40'],
    X:['M-29 -40L29 40','M29 -40L-29 40'],
    Y:['M-27 -40L0 0','M0 0L27 -40','M0 0V40'],
    Z:['M-27 -40H27','M27 -40L-27 40','M-27 40H27']
  };
  strokes.Q=[...strokes.O,'M11 20L34 45'];
  strokes.R=[...strokes.P,'M0 4L30 40'];
  strokes.Ö=[...strokes.O,'M-13 -59h1','M12 -59h1'];
  const glyph=(c,col)=>join(strokes[c],d=>path(d,col,9));
  function drawStrokes(word,mode) {
    const w=Math.min(153,601/word.length),scale=Math.min(1.46,w/85);
    let count=0;
    return join(word,(a,j)=>{
      const x=320+w*(j-(word.length-1)/2),t=110*count;
      const body=join(strokes[a],(d,k)=>{
        const c=mode==='count'?[gold,mint,blue,red][k]:/[CQ]/.test(d)?red:mint;
        return stroke(d,c,110*count++,9);
      });
      return at(x,mode==='count'?112:154,glyph(a,shade)+body,scale)+
        (mode==='count'?fly(text(x,240,strokes[a].length,cream,40),t+350)+
          join(strokes[a],(_,k)=>fly(dot(x+(k-(strokes[a].length-1)/2)*23,279,8,[gold,mint,blue,red][k]),t+k*110)):'');
    });
  }
  function transform(word,mode='turn'){
    const w=Math.min(170,600/word.length);
    return join(word,(c,j)=>{
      const x=320+w*(j-(word.length-1)/2),t=160+j*155,turn=mode==='turn';
      const tr=turn?'rotate(180)':mode==='x'?'scale(-1 1)':'scale(1 -1)';
      const layer=turn?'sp-dreh':'sp-spiegel';
      const shape=`<g transform="${tr}"><g class="${layer}" style="--sx:${mode==='x'?-1:1};--sy:${mode==='y'?-1:1};--t:${t}ms">${glyph(c,mint)}</g></g>`;
      return at(x,69,glyph(c,cream))+at(x,222,shape)+
        (turn?arrow(x,123,x,162,gold,t):
          at(x,222,stroke(mode==='x'?'M0 -58V58':'M-43 0H43',gold,t,3)));
    });
  }
  function holes(word){
    const w=590/word.length;
    return join(word,(c,k)=>{
      const core=c==='A'?path('M0 -27L-13 9H13Z',gold,2,gold):
        c==='B'?rep(2,j=>path(`M-20 ${j*40-34}h25c23 0 23 28 0 28h-25Z`,gold,2,gold)):
        c==='D'?path('M-20 -34H-5C35 -34 35 34 -5 34H-20Z',gold,2,gold):
        /[PR]/.test(c)?path('M-21 -34H4C29 -34 29 -2 4 -2H-21Z',gold,2,gold):
        path('M0 -35C-33 -35 -33 35 0 35C33 35 33 -35 0 -35Z',gold,2,gold);
      return at(320+w*(k-(word.length-1)/2),126,fly(core,230*k)+glyph(c,cream),Math.min(w/82,1.9))+
        fly(text(320+w*(k-(word.length-1)/2),254,c==='B'?2:1,gold,37),k*230+250);
    });
  }
  function dots(i){
    const word='frühjahrsmüdigkeit';
    let total=0;
    return join(word,(c,j)=>{
      const x=320+(j-(word.length-1)/2)*33;
      const n=(i===1||i===3)&&c==='ü'?2:(i===2||i===3)&&/[ij]/.test(c)?1:0;
      const base=total;
      total+=n;
      return text(x,85,c,n?gold:cream,36,32)+(!n?'':stroke(`M${x} 117v37`,gold,base*180)+
        rep(n,k=>fly(dot(x+(k-(n-1)/2)*16,173,7,mint),300+(base+k)*180,0,-106))+
        fly(text(x,222,n,mint,30),500+base*180));
    })+(i===3?fly(text(320,270,'2 + 1 + 2 + 1 + 1 = 7',gold,28),1390):'');
  }
  function umlaut(){
    return text(127,151,'BAR',cream,82)+arrow(236,156,402,156,mint,120)+
      moveDots(515,151);
  }
  function moveDots(x,y){
    return text(x-66,y,'B',cream,82)+text(x,y,'A',gold,82)+text(x+66,y,'R',cream,82)+
      join([-12,12],(dx,j)=>fly(dot(x+dx,y-44,6,gold),480+j*250,0,-85));
  }
  // Zwei- und dreideutige Wörter als Paar oder Reihe konkreter Gegenstände.
  const pictures={
    glas:()=>path('M-34 -40L-24 47H24L34 -40Z',cream,4)+path('M-26 -7H26L20 41H-20Z',blue,3,blue),
    leer:()=>path('M-34 -40L-24 47H24L34 -40Z',cream,4)+path('M-23 23H23L20 41H-20Z',blue,3,blue),
    tafel:()=>rect(-61,-36,122,77,gold,5)+rect(-56,-31,112,66,ink,3)+at(-32,0,glyph('A',cream),.38)+at(0,0,glyph('B',cream),.38)+at(32,0,glyph('C',cream),.38)+path('M-37 41l-6 14M37 41l6 14',gold,7),
    buch:()=>rect(-39,-48,78,97,blue)+rect(-30,32,68,11,cream,3)+path('M-27 -43V28M-14 -24H23M-14 -10H16',ink,4),
    band:()=>path('M-62 -14Q-31 -38 0 -12T62 -11V18Q29 44 0 17T-62 18Z',red,3,red)+path('M-62 0Q-31 -23 0 3T62 3',gold,4),
    gruppe:()=>join([-40,0,40],(x,j)=>at(x,j===1?-12:6,dot(0,-14,14,j===1?gold:cream)+rect(-17,5,34,32,j===1?gold:cream,15)))+
      path('M17 53V12l-15 -9',blue,5)+dot(1,2,7,ink),
    leiter:()=>path('M-19 -52L-49 51M39 -52L9 51',gold,9)+rep(5,j=>path(`M${-22-6*j} ${-41+21*j}h58`,cream,6)),
    chef:()=>dot(0,-34,18,cream)+rect(-23,-11,46,22,gold,9)+path('M0 11V23M-45 33V23H45V33',cream,4)+join([-45,0,45],x=>rect(x-15,33,30,17,mint,8)),
    speise:()=>dot(0,0,49,cream)+dot(0,0,39,shade)+dot(0,0,35,gold)+dot(-8,-9,6,mint)+dot(8,4,8,red)+dot(-17,12,4,cream)+path('M-62 -42V42M-70 -42V-16H-54V-42M61 -13V42',cream,4)+dot(61,-27,10,cream),
    recht:()=>path('M0 -47V42M-28 42H28M-52 -27H52M-41 -27L-62 13H-20L-41 -27M41 -27L20 13H62L41 -27',gold,5)+dot(0,-30,8,gold)+path('M-63 13q21 35 44 0M19 13q21 35 44 0',mint,4,mint),
    reisepass:()=>rect(-41,-49,82,98,red)+dot(0,-4,26,gold)+path('M-25 -4H25M0 -29Q-22 -4 0 21Q22 -4 0 -29Z',ink,3)+path('M-22 35H22',gold,4),
    berg:()=>path('M-72 41L-35 -49L0 0L32 -44L70 41Z',mint,3,mint)+path('M-46 -21L-35 -49L-12 -17L-34 -25Z',cream,2,cream)+path('M3 42Q28 22 0 0',ink,8),
    ball:()=>dot(-49,0,11,cream)+arrow(-30,0,32,0,mint,300)+dot(49,0,11,cream)+path('M-66 26l14 -9M69 27l-17 -10',gold,9),
    fisch:()=>path('M-64 0Q-24 -53 32 0L65 -30V30L32 0Q-24 53 -64 0Z',blue,3,blue)+dot(-39,-4,5,ink)+path('M-10 -12Q-27 0 -10 12',ink,3),
    zelt:()=>path('M-70 45H70M-37 43L-4 -46L42 43Z',gold,4,gold)+path('M-28 42L-5 -32L0 43Z',ink,3,ink)+path('M-4 -46L62 36',cream,3)+path('M55 27L65 48M50 30l9 -4',red,6),
    schuh:()=>path('M-55 -33H-13Q0 11 50 14Q67 14 67 34H-55Z',blue,3,blue)+rect(-56,34,35,15,gold,3)+path('M-20 1L0 -9M-10 11L7 1',ink,4),
    text:()=>rect(-47,-51,94,102,cream,2)+rep(6,j=>path(`M-33 ${-36+j*12+(j>2?14:0)}h${j%3===2?37:66}`,j<3?ink:'#137959',5)),
    waren:()=>rep(3,j=>rect(-54+39*j,39-28*(j+1),31,28*(j+1),[blue,mint,gold][j],2))+path('M-64 42H60',cream,3),
    lampe:()=>dot(0,-11,34,gold)+path('M-25 -1L-14 23H14L25 -1Z',gold,7,gold)+rect(-19,22,38,26,blue,4)+path('M-17 33H17M-17 42H17',ink,3),
    brille:()=>join([-32,32],x=>dot(x,5,27,gold)+dot(x,5,21,blue))+path('M-8 0H8M-57 -6L-48 -35M57 -6L48 -35',gold,6),
    wal:()=>path('M-67 -1Q-61 -38 -28 -28Q27 0 41 -18Q22 -37 18 -53Q36 -53 48 -38Q49 -54 71 -51L58 -20Q64 51 -28 38Q-75 34 -67 -1Z',blue,3,blue)+dot(-43,-9,5,ink)+path('M-60 12Q-45 26 -20 11',ink,4),
    wahl:()=>join([-39,5],(y,j)=>rect(-48,y,33,33,cream,3)+path(`M-3 ${y+16}h50`,cream,6)+(j?stroke('M-42 12l20 20M-22 12l-20 20',ink,420,5):'')),
    katze:()=>path('M-49 -48L-15 -29Q0 -35 15 -29L49 -48L45 22Q0 69 -45 22Z',gold,2,gold)+dot(-20,0,6,ink)+dot(20,0,6,ink)+path('M-6 15H6L0 19ZM-18 17l-39 -6M18 17l39 -6M-18 22l-40 5M18 22l40 5',ink,4),
    kopf:()=>dot(0,6,40,cream)+path('M-24 -3l10 5M24 -3l-10 5M-12 25q12 -10 24 0',ink,5)+path('M-13 -50l-15 17 20 -3 -12 19M30 -51L14 -37l20 2 -12 16',red,6),
    tee:()=>path('M33 -13Q68 -14 40 17H28',cream,8)+path('M-38 -18H38Q32 37 0 37T-38 -18Z',cream,4,cream)+path('M-47 41H47M-14 -29q-9 -9 0 -19M11 -29q-9 -9 0 -19',gold,5),
    saft:()=>path('M-29 -34H29L21 43H-21Z',cream,4,blue)+path('M-22 -13H22L17 39H-17Z',gold,2,gold)+path('M5 10L17 -49H38',red,5),
    gitarre:()=>dot(-30,18,26,gold)+dot(-8,2,21,gold)+dot(-15,8,11,ink)+path('M-11 4L48 -41',cream,9)+path('M-35 22L48 -41',ink,3),
    fach:()=>rect(-62,-46,124,92,gold,4)+rep(4,k=>rect(-55+(k%2)*59,-39+Math.floor(k/2)*42,51,36,shade,2)),
    faecher:()=>path('M0 48L-64 -27Q0 -83 64 -27Z',red,4,red)+rep(7,j=>path(`M0 48L${(j-3)*20} ${-47+(j-3)**2*2.5}`,gold,4))+dot(0,42,8,cream),
    sturm:()=>rep(4,j=>`<g transform="rotate(${90*j})">${path('M0 -20Q56 -18 13 51',blue,11)}</g>`)+dot(0,0,11,gold),
    wuerfel:()=>rect(-45,-45,90,90,cream,12)+join([-26,26],x=>join([-26,26],y=>dot(x,y,8,ink)))+dot(0,0,8,gold),
    knolle:()=>path('M-58 -20Q-21 -48 24 -34Q70 -25 48 23Q29 52 -31 36Q-73 26 -58 -20Z',gold,3,gold)+dot(-22,-7,7,ink)+dot(29,12,5,ink)+path('M-22 -7Q-12 -27 -36 -44',mint,6),
    nadel:()=>path('M-53 47L33 -24Q55 -51 31 -44L-53 47',cream,4)+dot(35,-35,4,ink),
    faden:()=>stroke('M-62 23C-4 60 17 -54 -18 -33C-63 3 22 57 65 -26',red,190,7)
  };
  function meanings(key,...cards){
    const w=610/cards.length;
    return tile(320,48,Math.min(390,Math.max(143,43+key.length*24)),61,key,gold)+join(cards,(item,k)=>{
      const [name,label]=item.split(':'),x=320+(k-(cards.length-1)/2)*w,t=200+335*k;
      return stroke(`M320 84L${x} 117`,mint,t,4)+fly(at(x,179,pictures[name]())+
        text(x,264,label,cream,31,w-10),t+160,(320-x)*.35,-55);
    });
  }
  plan('snow',0,'1c1wx7z',insert,'SCHNEE','MANN BALL FLOCKE',1);
  plan('s-drei',0,'1irme9d',insert,'EIN','SATZ KLANG RAD',1);
  plan('s-drei',1,'147do8b',insert,'EIN','SATZ KLANG RAD ECK!',1);
  plan('s-drei',2,'pjgd8g',insert,'DREI','SATZ KLANG RAD ECK',1);
  plan('s-acht',0,'9jbge1',insert,'EIN','N M W');
  plan('s-acht',1,'1vmjilq',insert,'EIN','N M W Y!');
  plan('s-acht',3,'1ud1jgw',insert,'ACHT','N M W Y');
  plan('s2a-h-davor',1,'omtqb1',insert,'H','ASE OSE ERZ UND',1);
  plan('s-schirm',1,'rlvymt',insert,'SCHIRM','BILD REGEN SONNEN');
  plan('s-licht',1,'dx76xd',bridge,'KERZEN','LICHT','JAHR');
  plan('w2a-schuh',0,'g8aqy5',bridge,'HAND TURN HAUS','?','LÖFFEL KARTON GRÖSSE');
  plan('w2a-schuh',2,'100hkes',bridge,'HAND TURN HAUS','SCHUH','LÖFFEL KARTON GRÖSSE');
  plan('w2a-uhr',1,'1jr07du',bridge,'SAND','UHR','ZEIT');
  plan('w2a-uhr',2,'bt8xke',bridge,'TURM','UHR','WERK');
  plan('w2a-nase',1,'82mp22',insert,'?','RÜCKEN FLÜGEL WURZEL',1);
  plan('w2a-nase',2,'9uytq1',insert,'NASEN','RÜCKEN FLÜGEL WURZEL',1);
  plan('w2a-ei',0,'1426mct',insert,'?','BL BR FR SCHR');
  plan('w2a-ei',1,'7whmwq',insert,'UT','BL BR FR!');
  plan('w2a-ei',3,'kgfxw7',insert,'EI','BL BR FR SCHR');
  plan('w2a-weh',2,'pe2exx',bridge,'HEIM','WEH','MUT');
  plan('w2a-zahlbruecke',1,'1pf1542',bridge,'JAHR','TAUSEND','SASSA');
  plan('w2a-zahlbruecke',2,'1kzu92t',bridge,'FUSSBALL','ELF','METER');
  plan('w-fluegel',2,'18220e',insert,'FLÜGEL','KONZERT VOGEL OST');
  plan('smle-pass-doppelsinn',2,'1k0txcm',insert,'PASS','REISE GEBIRGS STEIL');
  plan('smld-absatz',0,'16rd9j8',insert,'?','TEXT SCHUH WAREN');
  plan('s2c-verlernen',0,'pz8gwy',insert,'VER','LIEBEN BESSERN STECKEN LERNEN',1);
  plan('s2a-otter-kette',0,'fc0e9j',bridge,'ERB','SE','GEL');
  plan('s2a-otter-kette',1,'1b7cqj6',bridge,'SEG','EL','CH');
  plan('month-syllables',1,'tj2cyo',syllables,'Ja-nu-ar Fe-bru-ar März A-pril Mai');
  plan('month-syllables',2,'118hu3y',syllables,'Ju-ni Ju-li Au-gust');
  plan('month-syllables',3,'7v4df0',syllables,'Sep-tem-ber Ok-to-ber No-vem-ber De-zem-ber');
  plan('s2b-alphabet-silben',2,'1h7jl0t',syllables,'Yp-si-lon');
  plan('s2b-zahlwort-silben',1,'1lrntq3',syllables,'eins zwei drei sie-ben');
  plan('s2b-zahlwort-silben',2,'1ckfufb',syllables,'drei-zehn sieb-zehn zwan-zig sieb-zig');
  plan('s2b-zahlwort-silben',3,'72c5go',syllables,'ein-und-zwan-zig sie-ben-und-zwan-zig');
  plan('w-montage',3,'e6ioy1',syllables,'Mon-ta-ge Mon-ta-sche');
  plan('h3b-fuenf-woerter',0,'uq42zl',countWords,'Dieser Satz hat fünf Wörter');
  plan('h3b-fuenf-woerter',1,'lcye1a',countWords,'Dieser Satz hat nicht fünf Wörter');
  plan('s-satz-woerter',1,'185xdr1',countWords,'Dieser Satz hat genau fünf Wörter');
  plan('s-acht-eins',1,'v8ne0n',alphabet,'EINS');
  plan('s-acht-eins',2,'1rnbg15',alphabet,'ACHT ZWEI');
  plan('s-zickzack',0,'1x5v7ju',zig,0);
  plan('s-zickzack',1,'1hnfuer',zig,1);
  plan('s-zickzack',2,'1qlxf4h',zig,2);
  plan('s2c-nicht-nicht-krank',0,'fswdjr',classRoom,0);
  plan('s2c-nicht-nicht-krank',1,'35dgs0',classRoom,1);
  plan('s2c-nicht-nicht-krank',2,'1prlwpe',classRoom,2);
  plan('s2c-nicht-nicht-krank',3,'1vy8tt5',classRoom,3);
  plan('s2b-abc-zwischen',0,'1i2ogdy',slots,0);
  plan('s2b-abc-zwischen',1,'1wx1co4',slots,1);
  plan('s2b-abc-zwischen',2,'tsw5gm',slots,2);
  plan('straight-letters',1,'18llsv0',drawStrokes,'BCDGJ');
  plan('straight-letters',2,'v31w7p',drawStrokes,'AEFHIKLMN');
  plan('straight-letters',3,'gpxoxa',drawStrokes,'OPQRS');
  plan('straight-letters',4,'88pctx',drawStrokes,'T');
  plan('s2b-striche-zaehlen',1,'1qs6kv2',drawStrokes,'TAL','count');
  plan('s2b-striche-zaehlen',2,'mtmhnm',drawStrokes,'ELF','count');
  plan('s2b-striche-zaehlen',3,'10ff0x8',drawStrokes,'NETZ','count');
  plan('s2b-gerade-zahlwoerter',1,'1aw1vea',drawStrokes,'ZWÖLF');
  plan('s2b-gerade-zahlwoerter',2,'cuyst9',drawStrokes,'ELF');
  plan('s-drehung',1,'19vjthf',transform,'HINOSX');
  plan('s-drehung',2,'1b34hka',transform,'YZ');
  plan('s2b-kopfstand-m',0,'9vobkm',transform,'M');
  plan('s2b-kopfstand-m',1,'13kjkxo',transform,'OHX');
  plan('s2b-sos-kopfstand',1,'13e2f02',transform,'SOS');
  plan('s2b-sos-kopfstand',2,'1jnn4gf',transform,'TU');
  plan('s2b-doppelt-symmetrisch',1,'qpyc2u',transform,'AMT','x');
  plan('s2b-doppelt-symmetrisch',2,'1s4cmmj',transform,'BCE','y');
  plan('s2b-doppelt-symmetrisch',3,'zjnteh',transform,'NSZ');
  plan('s2b-doppelt-symmetrisch',4,'c64rq4',transform,'NSZ','x');
  plan('s-loecher-folge',1,'1awhj36',holes,'ABDOPQ');
  plan('s-loecher-folge',2,'1mobuno',holes,'QR');
  plan('s2a-punkte-fruehjahr',1,'1457c7x',dots,1);
  plan('s2a-punkte-fruehjahr',2,'9625nq',dots,2);
  plan('s2a-punkte-fruehjahr',3,'1uqkq6d',dots,3);
  plan('s-baer',1,'ysp43',umlaut);
  plan('w-leiter',1,'k9668g',meanings,'Leiter','leiter:die Leiter','chef:der Leiter');
  plan('w-band',1,'1arda3i',meanings,'Band','buch:der Band','gruppe:die Band','band:das Band');
  plan('w-lehrer',1,'xacpbw',meanings,'leerer','glas:mehr Inhalt','leer:weniger Inhalt');
  plan('w-lehrer',2,'1cti5jl',meanings,'gleicher Klang','leer:leerer','tafel:Lehrer');
  plan('ww-kellner',0,'1jjezb6',meanings,'Jan spricht','tee:mir · Jan','saft:dir · Bea');
  plan('ww-kellner',2,'qvo2u4',meanings,'Bea spricht','tee:dir · Jan','saft:mir · Bea');
  plan('smle-gericht-doppelsinn',0,'14tfiap',meanings,'?','speise:Speisekarte','recht:Rechtsstaat');
  plan('smle-gericht-doppelsinn',1,'whrnn7',meanings,'Gericht','speise:Speise','recht:Behörde');
  plan('smle-pass-doppelsinn',0,'7joq49',meanings,'?','reisepass:Grenze','berg:Gebirge','ball:Fußball');
  plan('smle-pass-doppelsinn',1,'1lpykod',meanings,'Pass','reisepass:Reisepass','berg:Gebirgspass','ball:Steilpass');
  plan('smlf-fassung-doppelsinn',0,'1ps7qbu',meanings,'?','lampe:Glühbirne','brille:Brillengläser');
  plan('smlf-fassung-doppelsinn',1,'1m9ht2o',meanings,'Fassung','lampe:Lampe','brille:Brille');
  plan('smld-faden-verlieren',0,'18m0q25',meanings,'Nähen','nadel:Nadel','faden:Faden');
  plan('smld-wal-wahl',1,'1lc05r5',meanings,'gleicher Klang','wahl:Wahl','wal:Wal');
  plan('smld-hering-zelt',0,'ootktv',meanings,'?','zelt:Zeltplatz','fisch:Meer');
  plan('smld-hering-zelt',2,'131eah1',meanings,'Hering','zelt:Zeltnagel','fisch:Schwarmfisch');
  plan('smld-absatz',1,'4vdp21',meanings,'Absatz','text:Textabsatz','schuh:Schuhabsatz','waren:Warenabsatz');
  plan('smld-augen',0,'zufkt1',meanings,'?','knolle:Kartoffel','wuerfel:Würfel','sturm:Wirbelsturm');
  plan('smld-augen',1,'pnteh',meanings,'Auge','knolle:Trieb','wuerfel:Punkt','sturm:Zentrum');
  plan('s2c-faecher',2,'1ti1fjs',meanings,'Fächer','faecher:der Fächer','fach:die Fächer');
  plan('w-saite',1,'1ecofgm',meanings,'gleicher Klang','gitarre:Saite','buch:Seite');
  plan('w2a-kater',1,'1wjo0nz',meanings,'Kater','katze:männliche Katze','kopf:Kopfweh');
  function draw(q,s,i,steps){
    const scene=scenes.get(q?.id+'/'+i);
    if(!scene||!s||q.svg||scene.key!==stamp(q,s))return null;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const [k,v] of Object.entries({class:'sml-sprache',viewBox:'0 0 640 300',width:'100%',height:'100%',
      'font-family':'Arial, sans-serif','font-weight':'700','text-anchor':'middle','stroke-linejoin':'round',
      'stroke-linecap':'round','aria-hidden':'true'}))svg.setAttribute(k,v);
    svg.innerHTML=css+scene.draw(...scene.args);
    return svg;
  }
  root.SMLSprachplus={draw};
})(window);
