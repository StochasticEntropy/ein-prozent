// Spezifische Lösungsbilder zum Show-Pool. Jeder Schritt kann einzeln aufgerufen
// werden. Die SVG-Attribute zeigen ohne Bewegung den jeweiligen Endzustand.
(function(root) {
  'use strict';
  const gold='#ffd267',mint='#80efc8',pink='#ff86b4',cream='#fff0d5',
    ink='#092c31',dim='#78a6a4',slate='#224955',blue='#6dd6ee',purple='#b6a4fa';
  const scenes=new Map();
  const add=(id,n,name,draw)=>scenes.set(id,{n,name,draw});
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const xy=(r,a)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)].map(v=>+v.toFixed(3));
  const transform=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
  const g=(x,y,s)=>transform('translate('+x+' '+y+')',s);
  const rot=(a,s)=>transform('rotate('+a+')',s);
  const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
  const ring=(x,y,r,c,w=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';
  const box=(x,y,w,h,c,rx=4,b='none',bw=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+bw+'"/>';
  const txt=(x,y,t,c=cream,n=26)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" fill="'+c+'" text-anchor="middle">'+t+'</text>';
  const line=(d,c,w=5,other='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" '+other+'/>';
  const dash=(d,c=dim,w=3)=>line(d,c,w,'stroke-dasharray="6 10"');
  const polygon=(points,c)=>'<polygon points="'+points.join(' ')+'" fill="'+c+'"/>';
  const shape=(n,r,c)=>polygon(Array.from({length:n},(_,i)=>xy(r,i*360/n+(n===4?-45:-90))),c);
  const star=c=>polygon(Array.from({length:10},(_,i)=>xy(i%2?13:29,-90+i*36)),c);
  const arrow=(x,y,a,l,c=gold,w=6)=>g(x,y,rot(a,line('M0 0H'+l+'l-15 -13m15 13 -15 13',c,w)));
  const trace=(d,c,w,delay=0,time=850)=>line(d,c,w,'pathLength="1" stroke-dasharray="1 1" style="animation:bp-line '+time+'ms linear '+delay+'ms both"');
  const show=(s,t=100)=>'<g style="animation:bp-in 220ms ease-out '+t+'ms both">'+s+'</g>';
  // Vom früheren Ort relativ zur Zielposition. Animationen ohne eigene Timer.
  const move=(s,x,y,delay=100,time=1100)=>'<g style="--bp-x:'+x+'px;--bp-y:'+y+'px;animation:bp-move '+time+'ms ease-in-out '+delay+'ms both">'+s+'</g>';
  const turn=(s,angle,time=1200,delay=100)=>rot(angle,'<g style="--bp-a:'+(-angle)+'deg;animation:bp-turn '+time+'ms linear '+delay+'ms both">'+s+'</g>');
  const notes=(x,rows)=>rows.map((entry,j)=>{
    const [label,c=cream]=Array.isArray(entry)?entry:[entry];
    return show(txt(x,159+50*(j-(rows.length-1)/2),label,c),j*420);
  }).join('');
  const css='<style>'+
    '@keyframes bp-in{from{opacity:0}to{opacity:1}}'+
    '@keyframes bp-line{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}'+
    '@keyframes bp-move{from{transform:translate(var(--bp-x),var(--bp-y))}to{transform:translate(0,0)}}'+
    '@keyframes bp-turn{from{transform:rotate(var(--bp-a))}to{transform:rotate(0deg)}}'+
    '@keyframes bp-wheel{from{transform:translateX(-490.088px)}to{transform:translateX(0)}}'+
    '.ws-paused .sml-bildplus *{animation-play-state:paused!important}'+
    '.calm .sml-bildplus *,.sml-bildplus[data-still] *{animation:none!important}'+
    '@media(prefers-reduced-motion:reduce){.sml-bildplus *{animation:none!important}}</style>';

  // Raster und Spiegelungen
  const grid=(w,h,k,color)=>seq(w*h,j=>box((j%w)*k,Math.floor(j/w)*k,k-2,k-2,color(j%w,Math.floor(j/w),j),3,dim,1.3));
  add('b-raster-drehen',3,'Vierteldrehung eines Musters',i=>{
    const pattern=g(-90,-90,grid(3,3,60,(x,y,j)=>[0,1,5,6].includes(j)?pink:slate)+box(-2,-2,182,62,'none',5,gold,5));
    const selected=i===2?pattern:g(-90,-90,grid(3,3,60,(x,y)=>i&&y===0&&x<2?pink:slate)+box(-2,-2,182,62,'none',5,gold,5));
    return g(151,144,pattern)+arrow(276,144,0,85)+g(489,144,turn(selected,90))+
      txt(151,277,'Obere Zeile')+show(txt(489,277,i===2?'C':'Rechte Spalte',mint),1300);
  });
  add('b-folien',3,'Zwei durchsichtige Folien',i=>{
    const foil=(cells,c)=>grid(3,3,66,()=> 'none')+cells.map((p,j)=>show(dot(32+p%3*66,32+Math.floor(p/3)*66,16,c),j*190)).join('');
    const first=foil([0,2,4,6,8],mint),second=foil([1,4,7],gold);
    if(i<2)return g(75,50,first)+g(370,50,i?second:grid(3,3,66,()=> 'none'))+txt(320,162,'+',cream,42);
    return g(222,50,first+move(second,165,0,130,1100)+
      show(ring(32,98,22,pink)+ring(164,98,22,pink),1320));
  });
  add('b-spiegeln-ergaenzen',3,'Spiegelachse durch die mittlere Spalte',i=>{
    const left=[1,7,9,15],on=[3,17];
    return g(110,32,grid(7,4,60,(x,y,j)=>left.includes(j)?blue:on.includes(j)?i?gold:blue:slate)+
      dash('M209 -20V257',cream)+left.map((j,k)=>{
        const x=j%7,y=Math.floor(j/7);
        return move(box((6-x)*60+2,y*60+2,54,54,i===2?mint:'none',4,mint,3),120*(x-3),0,k*240,900);
      }).join('')+(i===1?on.map(j=>show(dot(209,29+Math.floor(j/7)*60,8,ink),500)).join(''):''));
  });
  add('b2b-halbes-m',3,'Eine Figur spiegeln',i=>dash('M320 10V290',gold)+
    trace('M199 256V43L320 196',cream,14)+(i?trace('M320 196L441 43V256',mint,14,950):'')+
    (i===1?dash('M199 43H441M199 256H441'):''));
  add('b2b-pfeil-see',2,'Pfeil und Wasserlinie',i=>line('M90 150H550',blue,5)+
    arrow(221,122,-24,208,gold,10)+(i?dash('M221 122V178M411 37V263')+
      show(arrow(221,178,24,208,mint,10),540):txt(320,226,'?',mint,42)));
  add('smla-spiegel-schraeg',4,'Pfeil am schrägen Spiegel',i=>{
    // Die Spiegelgerade x+y=420 tauscht die Endpunkte (176,82) und (338,244).
    return line('M141 279L402 18',cream,5)+arrow(176,82,0,132,pink,10)+
      (i===1?dash('M242 82L338 178')+line('M338 115V239',mint,5):'')+
      (i>=2?trace('M308 82L338 112',gold,3)+show(dot(338,112,9,gold),820):'')+
      (i===3?trace('M176 82L338 244',dim,4)+show(arrow(338,244,-90,132,mint,10),990):'');
  });
  add('b2b-quadrat-kippen',3,'Quadrat um die untere Ecke kippen',i=>{
    const n=i+1;
    const square=box(-60,-60,120,120,slate,5,cream,4)+dot(-41,-41,13,gold);
    const pivot=125+(n-.5)*120;
    return line('M36 232H606',dim,4)+seq(n,k=>g(125+k*120,172,
      box(-60,-60,120,120,'none',5,dim)+dot(...xy(Math.sqrt(2)*41,-135+90*k),9,dim)))+
      g(pivot,232,turn(g(-60,-60,rot(90*(n-1),square)),90))+dot(pivot,232,7,mint)+
      seq(n+1,k=>txt(125+120*k,277,k||'Start',k===n?mint:cream));
  });
  add('b-pfeil-dreht',3,'Eine Vierteldrehung pro Feld',i=>seq(4,k=>{
    const x=119+k*134;
    const symbol=arrow(-40,0,0,80,k===3?mint:gold,10);
    return g(x,150,box(-59,-59,118,118,slate,15)+
      (k===3&&i!==2?txt(0,14,'?',cream,42):i&&k?rot(90*(k-1),turn(symbol,90,620,(k-1)*715)):show(rot(90*k,symbol),k*300)));
  }));
  add('b-wachsende-figur',3,'Kästchen anbauen',i=>{
    const leg=(n,k)=>box(0,0,k-2,k-2,gold)+seq(n-1,j=>show(
      box(0,-(j+1)*k,k-2,k-2,mint)+box((j+1)*k,0,k-2,k-2,blue),j*180+200));
    return !i?seq(4,j=>g(52+j*142,187,leg(j+1,32)+txt(j*16+15,259-187,2*j+1))):
      g(94,247,leg(10,25))+notes(478,i===1?['9-mal', ['zwei neue',mint]]:[['10 hoch',mint],['10 breit',blue],['1 Eckfeld',gold]]);
  });
  add('b-domino-brett',4,'Dominosteine auf einem Brett mit zwei fehlenden Ecken',i=>{
    const board=grid(4,4,61,(x,y,j)=>j===0||j===15?'none':!i?slate:(x+y)%2?mint:purple);
    const pairs=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]];
    return g(68,29,board+seq(2,j=>line(j?'M190 190L235 235M235 190L190 235':'M7 7L52 52M52 7L7 52',pink,4))+
      (i===3?pairs.map(([x,y],j)=>show(g(61*x+2,61*y+3,box(0,0,116,53,ink,10,cream)+
        dot(27,26,8,(x+y)%2?mint:purple)+dot(87,26,8,(x+y)%2?purple:mint)),j*300)).join(''):''))+
      notes(465,[['14 Felder','7 Steine?'],['Beide Ecken',['gleiche Farbe',purple]],[['8 helle Felder',mint],['6 violette',purple]],['6 Steine',['2 Felder frei',mint]]][i]);
  });

  // Punktmengen, Formen und ihr Wachstum
  const pips=(n,c)=>Array.from(
    ['','4','08','048','0268','02468','023568','0234568'][n],
    p=>dot((p%3-1)*21,(Math.floor(p/3)-1)*21,8,c)).join('');
  add('b2c-domino-folge',3,'Obere und untere Dominosteinhälfte',i=>
    seq(5,k=>g(105+k*106,145,box(-42,-84,84,168,slate,11,k===4?gold:dim,3)+line('M-42 0H42',dim,3)+
      (k===4&&i<2?txt(0,14,'?',cream,40):
        show(g(0,-42,pips(k+1,mint))+g(0,42,pips(6-k,gold)),k*310))+
      (i&&k&&k<4?show(txt(-53,-104,'+1',mint,23)+txt(-53,121,'−1',gold,23),k*310):''))));
  add('b2c-punkte-addieren',3,'Punkte zeilenweise zusammenlegen',i=>
    [[1,4],[3,3],[2,5]].map(([a,b],k)=>g(0,56+k*94,
      g(108,0,pips(a,mint))+g(281,0,pips(b,gold))+
      (i?show(txt(194,11,'+',cream,34)+txt(370,11,'=',cream,34),k*430):'')+
      (k===2&&i<2?txt(492,10,'?',cream,32):
      seq(a+b,j=>show(dot(492+(j-(a+b-1)/2)*29,0,10,j<a?mint:gold),k*520+j*100))))).join(''));
  add('b2c-ecken-zeilensumme',3,'Ecken in der Matrix zählen',i=>
    seq(9,j=>{
      const n=[3,5,4,6,3,3,3,4,5][j],last=j===7;
      return g(151+j%3*114,61+Math.floor(j/3)*91,last&&i<2?txt(0,9,'?',cream,30):
        show(shape(n,42,last?mint:gold)+txt(0,10,n,ink,24),last?1620:j*120));
    })+(i?seq(i===2?3:2,k=>show(txt(487,70+k*91,'= 12',mint,29),k*600+500)):''));
  add('b2c-symbole-rotieren',2,'Zeichen rücken um eine Stelle weiter',i=>
    seq(4,k=>g(320,48+k*68,
      k===3&&!i?txt(0,10,'?',cream,30):
      show(seq(3,j=>g((j-1)*103,0,[star(gold),dot(0,0,22,blue),shape(3,27,pink)][(j+3-k)%3])),k*465)))+
    (i?show(txt(535,259,'C',mint,33),1550):''));
  add('b2c-perlen-periode',4,'Die Kette in Fünfergruppen zerlegen',i=>{
    const pearl=(x,y,r,k)=>g(x,y,dot(0,0,r,i===2&&k>=2?slate:[pink,pink,blue,gold,blue][k])+
      dot(-r*.25,-r*.35,r*.18,i===2&&k>=2?dim:cream));
    if(!i)return seq(2,j=>show(g(30+295*j,148,box(0,-37,283,74,'none',24,dim,3)+
      seq(5,k=>pearl(32+k*55,0,21,k))),j*700));
    return seq(10,j=>show(g(54+211*(j%2),43+Math.floor(j/2)*53,
      seq(5,k=>pearl(k*34,0,14,k))),j*125))+
      (i===3?show(pearl(493,150,22,0)+pearl(555,150,22,1)+txt(493,211,51)+txt(555,211,52),1420):
        notes(516,i===1?['50 Perlen',['+ 2',gold]]:[['20 pinke',pink]]));
  });
  add('b2c-sierpinski-loecher',4,'Neue und frühere Dreieckslöcher',i=>{
    const level=[1,3,3,4][i],h=236,w=272;
    function holes(x,y,width,height,k) {
      if(k>level)return '';
      const half=width/2,m=height/2;
      const path=[[x-half/2,y+m],[x+half/2,y+m],[x,y+height]];
      return show(polygon(path,ink)+(k===level&&i>1?line('M'+path.join('L')+'Z',gold,1.8):''),k*380)+
        holes(x,y,half,m,k+1)+holes(x-half/2,y+m,half,m,k+1)+holes(x+half/2,y+m,half,m,k+1);
    }
    return polygon([[180,31],[44,267],[316,267]],pink)+holes(180,31,w,h,1)+
      notes(466,[['1 Loch',['3 volle',pink]],['Volle Dreiecke',['1 → 3 → 9 → 27',pink]],
        ['4 alte Löcher',['9 neue',gold]],['13 alte Löcher',['27 neue',gold]]][i]);
  });
  const seg=(n,lit,off)=>['M-23 -51H23','M29 -43V-8','M29 8V43','M-23 51H23','M-29 43V8','M-29 -8V-43','M-23 0H23']
    .map((d,j)=>line(d,['012345','12','01643','01623','5612','05623'][n].includes(j)?lit:off,9)).join('');
  add('b2c-segment-negativ',4,'Leuchtende und dunkle Segmente',i=>
    seq(i<2?4:5,k=>g(320+(k-(i<2?1.5:2))*116,138,
      box(-48,-79,96,158,slate,14)+show(seg(k+1,i===0||i===3?ink:mint,i===0||i===3?gold:dim),k*300)+
      (i===1||i===2?show(txt(0,122,k+1,mint,30),k*300+330):''))));
  add('b-digital-kopfstand',4,'Digitaluhr auf den Kopf stellen',i=>{
    const clock=seq(4,k=>g([-171,-72,72,171][k],0,seg([1,0,5,1][k],i===2&&[0,3].includes(k)?mint:gold,slate)))+
      dot(0,-20,7,cream)+dot(0,20,7,cream);
    // Beim Umdrehen die ganze Uhr einschließlich der Ecken im Bild halten.
    return g(320,150,i===1?turn(transform('scale(.64)',clock),180,1550):i?show(rot(180,clock)):show(clock));
  });

  // Das Originalbrett ist oben links hell. Ein Zug des Läufers ändert die
  // Parität der Summe von Zeile und Spalte nie.
  const board=k=>grid(8,8,k,(x,y)=>(x+y)%2?slate:cream);
  add('h2b-schachbrett',2,'Nachbarecken des Schachbretts',i=>
    [-1,1].map((dir,j)=>{
      const surface=g(-84,-84,board(21))+dot(dir===1?73:-74,dir===1?-74:73,8,gold);
      return g(174+j*292,130,(i?turn(surface,dir*90):show(surface))+
        txt(0,144,j?'Rechtsherum':'Linksherum'));
    }).join(''));
  add('h6-laeufer-felder',2,'Diagonalen des Läufers',i=>g(60,23,board(32)+
    (i?seq(64,j=>((j%8+Math.floor(j/8))%2)?show(dot(15+(j%8)*32,15+Math.floor(j/8)*32,8,mint),j*27):''):
      trace('M79 239L15 175',gold,5)+trace('M79 239L239 79',gold,5))+
      dot(79,239,14,gold)+txt(79,246,'L',ink,20))+
    notes(472,i?['8 Reihen',['je 4 dunkel',mint]]:['Schräg ziehen',['Farbe bleibt',gold]]));

  // Richtungen und gemeinsamer Drehpunkt
  function compass(north,count) {
    return ring(0,0,85,dim,3)+seq(4,k=>{
      const a=north+90*k,[x,y]=xy(122,a);
      return arrow(0,0,a,78,k===0&&count.includes(k)?pink:dim,4)+
        (count.includes(k)?show(txt(x,y+10,'NOSW'[k],k===0?pink:cream,32),k*240):txt(x,y+10,'?',dim));
    })+dot(0,0,10,gold);
  }
  add('b2b-karte-verkehrt',3,'Stern und Nordpfeil',i=>
    g(380,150,compass(90,[[0],[0,2],[0,1,2,3]][i]))+
    g(133,150,star(gold))+(i===2?trace('M168 150H229',gold,5):''));
  add('h2b-karte-osten',3,'Eine Karte ausrichten',i=>g(206,150,
    !i?compass(-90,[0,1,2,3]):compass(-180,i===1?[1]:[0,1,2,3]))+
    notes(472,[['Im Uhrzeigersinn',['N → O → S → W',mint]],['Osten oben',['N vor O',pink]],['Vierteldrehung',['nach links',pink]]][i]));
  add('h1b-windfahne',2,'Windrichtung am Mast',i=>
    line('M263 59V239',cream,8)+dot(263,50,12,gold)+
    '<path d="M266 71C338 34 371 106 461 65V155C376 197 334 117 266 160Z" fill="'+pink+'"/>'+
    show(arrow(77,203,0,482,mint,8),220)+txt(102,259,'West',i?gold:cream)+
    txt(535,259,'Ost',i?cream:gold)+(i?show(txt(136,113,'Von hier',gold),650):''));
  add('h2b-karussell',2,'Zwei Plätze auf einer Scheibe',i=>{
    const bar=line('M0 0V-116',cream,5)+dot(0,-49,14,pink)+dot(0,-112,14,gold);
    return g(188,150,dot(0,0,139,slate)+ring(0,0,49,pink,3)+ring(0,0,112,gold,3)+
      (i?turn(bar,360,2600):show(bar))+dot(0,0,9,cream))+
      notes(461,i?[['Innen',pink],['Außen',gold],'Ein Umlauf']:[['Kurzer Weg',pink],['Langer Weg',gold]]);
  });
  add('h2b-gluecksrad',3,'Rad unter festem Zeiger',i=>{
    const wheel=seq(8,k=>rot(45*k,'<path d="M0 0L-46 -111A120 120 0 0 1 46 -111Z" fill="'+
      (k%2?slate:'#277261')+'" stroke="'+dim+'" stroke-width="2"/>'+txt(0,-69,k+1,cream,29)));
    // Erst ein Feld, dann weiter unter dem unbewegten Pfeil.
    return g(182,161,(i===0?wheel:i===1?turn(wheel,45):rot(45,turn(wheel,90,1800)))+
      dot(0,0,11,cream)+polygon([[-17,-150],[17,-150],[0,-110]],gold))+
      notes(467,[['Der Zeiger',['bleibt stehen',gold]],['Rad nach rechts',['8 folgt auf 1',mint]],['Unter dem Zeiger',['1 → 8 → 7 → 6',gold]]][i]);
  });
  const car=c=>box(-30,-16,60,32,c,8)+box(-14,-14,24,28,ink,5)+
    box(22,-12,7,8,cream)+box(22,4,7,8,cream);
  add('h1b-kreisverkehr',2,'Fahrtrichtung im Kreisel',i=>g(320,150,
    ring(0,0,108,slate,58)+ring(0,0,108,dim,2)+dot(0,0,70,'#26665c')+
    trace('M-108 0A108 108 0 1 0 108 0',mint,6,0,1300)+
    arrow(30,-108,180,60,mint)+arrow(-108,-30,90,60,mint)+
    (i?turn(g(0,108,car(pink)),-39,1400):show(g(0,108,car(pink))))));
  add('smlf-abbiegen-draufsicht',3,'Links aus Fahrersicht',i=>
    box(277,6,86,285,slate)+box(43,118,554,86,slate)+
    txt(74,171,'A')+txt(568,171,'B',i===2?mint:cream)+txt(320,274,'C')+txt(320,35,'D')+
    g(320,83,rot(90,car(blue)))+
    (i===0?show(arrow(320,118,90,70)):
      i===1?show(arrow(358,88,0,112))+txt(518,97,'links',gold):
      trace('M320 119Q320 160 374 160H518',mint,8)+show(arrow(484,160,0,40,mint,8),880)));
  add('p2-wasserrad',3,'Wasser links der Achse',i=>{
    const rotor=ring(0,0,85,gold,12)+seq(8,k=>rot(k*45,
      line('M0 0V-97',cream,6)+box(-20,-111,40,22,gold,3)));
    return g(310,171,(i===2?turn(rotor,-128,2200):show(rotor))+dot(0,0,15,cream))+
      seq(3,j=>trace('M'+(198+j*13)+' 16v130',blue,7,j*90,560))+
      (i?show(arrow(141,109,90,112,blue,8),660):'')+
      (i===2?show(arrow(477,220,-90,112,mint,8),860):'');
  });

  // Strecken und Maßstäbe
  add('h1b-lineal',3,'Anfang und Ende des Stifts',i=>{
    const ruler=box(-16,140,551,92,cream)+seq(41,j=>line('M'+13*j+' 141v'+(j%5?13:31),ink,3)+
      (j%5?'':txt(j*13,211,j/5,ink,26)));
    return g(60,0,(i===2?g(130,0,move(box(-14,140,353,91,cream)+seq(26,j=>line('M'+13*j+' 141v'+(j%5?13:31),ink,3)+
      (j%5?'':txt(j*13,211,j/5,ink,26))),-130,0)):ruler)+
      box(130,69,279,42,gold,5)+box(130,69,28,42,pink)+
      polygon([[409,69],[455,90],[409,111]],cream)+polygon([[439,82],[455,90],[439,98]],ink)+
      dash('M455 69V172',pink,4)+(i?dash('M130 58V172',mint,4):'')+
      (i===2?show(txt(292,274,'5 cm',mint),1300):''));
  });
  add('h1b-wegweiser',3,'Zwei Strecken ab dem Wegweiser',i=>
    line('M83 146H552',slate,22)+seq(8,j=>dot(83+j*67,146,6,cream))+
    txt(83,83,'Bahnhof')+txt(284,83,'Du',gold)+txt(552,83,'Markt')+
    (i?trace('M83 146H284',mint,9,0,810)+trace('M284 146H552',gold,9,810,1080):
      show(arrow(280,146,180,193,mint))+show(arrow(289,146,0,258,gold)))+
    txt(183,218,'3 km',mint)+txt(418,218,'4 km',gold)+
    (i===2?show(txt(318,271,'7 km',cream,30),1900):''));
  add('h1b-tankanzeige',2,'Ein Viertel im Tank',i=>
    box(96,33,212,237,'none',23,cream,5)+
    seq(4,k=>show(box(106,207-55*k,192,50,!k?blue:i?mint:slate,8)+
      (!k||i?txt(203,241-55*k,'10 l',ink,25):''),k*330))+
    notes(454,i?[['3 Viertel frei',mint],['1 Viertel drin',blue]]:['40 Liter',['davon ¼',blue]]));
  add('smla-thermometer-minus',3,'Teilstriche am Thermometer',i=>
    box(145,23,36,227,'none',18,cream,4)+dot(163,249,27,cream)+
    dot(163,249,21,pink)+box(153,170,20,80,pink,4)+
    seq(8,j=>line('M202 '+(42+32*j)+'h'+(j%5?22:43),cream,4)+
      (j%5===0?txt(281,51+32*j,j?'−5':'0'):i&&j<=4?show(txt(281,51+32*j,'−'+j,j===4?gold:dim),j*340):''))+
    trace('M166 170H243',gold,3)+notes(462,[['Ein Strich',['über −5',gold]],['Ab null',['nach unten',gold]],['−4 °C',['wärmer als −5',gold]]][i]));

  add('h3b-zaun',2,'Weiden in gleich große Teilflächen zerlegen',i=>
    [4,5].map((w,j)=>{
      const h=8-w;
      return g(j?332:50,135-h*25,grid(w,h,50,()=>slate)+
        seq(w*h,k=>show(box(3+(k%w)*50,3+Math.floor(k/w)*50,42,42,
          i&&k===15?gold:mint),k*96))+
        txt(w*25,h*50+(j?77:52),(j?'B · 50 × 30 m':'A · 40 × 40 m'),cream,24));
    }).join(''));
  add('h3b-kerbe',2,'Rand einer Platte mit Kerbe',i=>{
    const d='M202 33H283V114H357V33H438V269H202Z';
    return line(d,dim,7)+dash('M283 33H357',gold,6)+
      (i?move(line('M283 114H357',gold,7),0,-81)+
        trace('M283 33V114',mint,8,1050)+trace('M357 33V114',mint,8,1050)+
        show(txt(320,199,'2 neue Seiten',mint),1700):trace(d,cream,6,0,1800));
  });
  add('h3b-halbkreise',3,'Zwei Wege auf Halbkreisen',i=>{
    const small=seq(3,k=>'M'+(104+k*144)+' 237a72 72 0 0 1 144 0');
    return txt(72,246,'A')+txt(568,246,'B')+line('M104 237H536',dim,3)+
      trace('M104 237a216 216 0 0 1 432 0',pink,7,0,2100)+trace(small,mint,7,0,2100)+
      (i?seq(3,k=>show(txt(176+k*144,277,'⅓',mint,29),k*630+300)):'')+
      (i===2?show(txt(320,118,'1',pink,35),1880):'');
  });
  add('hfa-treppenweg',2,'Stufen auf die beiden Randstrecken schieben',i=>{
    const x=[0,75,150,240,300],y=[0,-52.5,-112.5,-150,-210];
    let art=line('M0 0H300V-210',cream,12);
    for(let k=0;k<4;k++){
      const v='M'+x[k]+' '+y[k]+'V'+y[k+1],h='M'+x[k]+' '+y[k+1]+'H'+x[k+1];
      art+=line(v,gold,5)+line(h,gold,5)+
        move(line('M'+x[k]+' 0H'+x[k+1],mint,8),0,i?0:y[k+1],k*240)+
        (i?move(line('M300 '+y[k]+'V'+y[k+1],blue,8),x[k]-300,0,k*240):'');
    }
    return g(165,256,art+txt(-27,13,'A')+txt(325,-203,'B'));
  });
  add('hfa-weg-zeit',2,'Entfernung vom Start im Zeitverlauf',i=>
    txt(208,33,'Entfernung vom Start')+line('M94 61V235H560',dim,4)+
    txt(523,275,'Zeit')+txt(62,244,'0')+line('M94 235L230 85H342',cream,6)+
    trace('M342 85L502 235',gold,7,120,1650)+
    (i?show(dot(502,235,11,mint)+txt(516,194,'0',mint,29),1770):show(arrow(59,203,-90,127,mint))));
  add('h6-kaugummi-spur',3,'Kaugummi am rollenden Rad',i=>{
    const r=39,period=2*Math.PI*r;
    const point=t=>[+(r*(t-Math.sin(t))).toFixed(2),+(r*(Math.cos(t)-1)).toFixed(2)];
    const arc=(a,b)=>'M'+Array.from({length:97},(_,k)=>point(a+(b-a)*k/96)).join('L');
    const wheel=ring(0,0,r,cream,6)+seq(6,k=>rot(60*k,line('M0 0V39',dim,2)))+
      dot(0,0,6,cream)+dot(0,r,9,pink);
    // Bogenlänge ist nicht proportional zur Zeit. Rad und Kaugummi
    // erhalten daher drehwinkelsynchrone Bewegungen vor der ruhenden Spur.
    const rolls=i===2;
    return g(75,209,line('M-51 0H542',dim,4)+
      (rolls?line(arc(0,4*Math.PI),gold,5):i===1?line(arc(1.45*Math.PI,2.55*Math.PI),gold,6):'')+
      (rolls?g(2*period,-r,'<g style="animation:bp-wheel 3000ms linear both">'+turn(wheel,720,3000,0)+'</g>'):
        g(period,-r,show(wheel)))+
      (i===1?show(arrow(period-52,-113,90,81,mint,4)+arrow(period+52,-32,-90,81,mint,4)):
        txt(period,57,i===2?'B':'?',mint,34)));
  });

  // Gezielte Ergänzungen. Wo bereits eine passgenaue Tafel vorhanden ist,
  // bleibt sie zuständig. Die Schrittnummern im Plan beginnen bei eins.
  const part=(id,n,name,frames)=>add(id,n,name,i=>frames[i+1]?.());
  part('we-wachgang',4,'Eingänge und Ausgänge', {1:()=>
    [0,1,2].map(j=>g(111+209*j,144,box(-53,-52,106,104,slate,12,dim)+
      txt(0,8,['A','B–E','F'][j],cream,28)+
      (j?show(arrow(-93,0,0,33,mint),j*550):'')+
      (j<2?show(arrow(58,0,0,33,gold),j*550+240):'')+
      txt(0,104,['Start','Durchgang','Ziel'][j],j===1?cream:gold))).join('')});
  const letters=(s,x,y,hit,k=38)=>seq(s.length,j=>g(x+k*j,y,
    box(-k*.45,-25,k*.9,47,j===hit?gold:slate,5)+txt(0,8,s[j],j===hit?ink:cream,24)));
  const dates=rows=>rows.map(([date,month,n],k)=>g(0,89+120*k,
    txt(92,8,date,mint)+show(letters(month,183,0,n-1,45),200+640*k))).join('');
  part('we-lichtkalender',4,'Im Monatsnamen abzählen',{
    1:()=>dates([['02.11.','NOVEMBER',2],['01.11.','NOVEMBER',1]]),
    2:()=>dates([['01.09.','SEPTEMBER',1],['02.02.','FEBRUAR',2]]),
    3:()=>dates([['05.04.','APRIL',5],['02.05.','MAI',2]])
  });
  const hotplate=(numbers,focus)=>seq(4,j=>g(62+120*(j%2),62+120*Math.floor(j/2),
    ring(0,0,51,j===focus?gold:dim,4)+dot(0,0,39,j===focus?gold:slate)+txt(0,11,numbers[j],j===focus?ink:cream,31)));
  part('we-kochfeld',2,'Die Markierung auf Taste eins',{1:()=>
    g(110,30,hotplate(['','','',''],3))+notes(469,['Taste 1',['unten rechts',gold]])});
  part('we-topftausch',3,'Platte und Topf vergleichen',{
    1:()=>g(30,7,hotplate([3,1,4,2],-1)+txt(122,275,'Jetzt'))+
      g(360,7,show(hotplate([2,4,3,1],-1),500)+txt(122,275,'Soll',gold)),
    2:()=>g(320,150,seq(4,k=>rot(k*90,show(arrow(-48,-98,0,96,mint),k*430)))+
      [3,4,1,2].map((n,k)=>g([-98,98,98,-98][k],[-98,-98,98,98][k],
        dot(0,0,36,slate)+txt(0,10,n,gold,32))).join(''))
  });
  const inserted=(word,pos,k)=>g(0,91+120*k,
    txt(106,8,word.slice(0,pos)+word.slice(pos+1))+arrow(217,0,0,67,mint)+show(letters(word,356,0,pos,56),k*590+200));
  part('we-fundmarke',4,'Ein Buchstabe kommt hinzu',{
    2:()=>inserted('BAND',2,0)+inserted('HAUT',1,1),
    3:()=>inserted('REIS',0,0)+inserted('BROT',0,1)
  });
  part('wk-kompass',3,'Anfangsbuchstaben als Richtungen',{1:()=>
    ['Wer','nimmt','ohne','Oma','sechs','Säcke','Weizen','weg'].map((word,j)=>{
      const x=99+(j%4)*146,y=54+140*Math.floor(j/4);
      const n='WNOOSSWW'[j];
      return g(x,y,txt(0,0,word)+show(txt(-24,52,n,gold,30)+
        arrow(n==='W'?45:n==='O'?6:25,n==='N'?66:n==='S'?27:42,{W:180,N:-90,O:0,S:90}[n],39,mint,4),j*265));
    }).join('')});
  part('we-gummiring',3,'Den geschlossenen Ring öffnen',{
    2:()=>g(194,150,trace('M-11 -108A109 109 0 1 0 11 -108',gold,13,0,1550)+
      dot(-11,-108,8,pink)+dot(11,-108,8,pink))+notes(471,['Ein Schnitt',['zwei Enden',pink]]),
    3:()=>dash('M35 145H605')+[
      'M73 122V82a43 43 0 0 1 86 0V122','M233 122V82a43 43 0 0 1 86 0V122',
      'M393 122V95a67 67 0 0 1 134 0V122','M159 167V190a37 37 0 0 0 74 0V167',
      'M319 167V190a37 37 0 0 0 74 0V167','M73 167V202Q73 274 143 274H457Q527 274 527 202V167'
    ].map((d,j)=>trace(d,j<3?gold:mint,12,j*350,420)).join('')
  });
  function sign(word,n,left,y){
    return g(320,y,polygon(left?[[-204,0],[-157,-44],[183,-44],[183,44],[-157,44]]:
      [[204,0],[157,-44],[-183,-44],[-183,44],[157,44]],'#29514e')+
      show(letters(word,-88,0,left?n-1:word.length-n,58),300)+
      seq(n,k=>show(txt((left?k:word.length-1-k)*58-88,72,k+1,gold,22),130+k*330)));
  }
  part('we-wanderpass',4,'Von der Spitze des Schilds aus zählen',{
    1:()=>sign('BURG',2,true,133),2:()=>sign('WALD',2,false,133),
    3:()=>sign('UFER',2,true,55)+sign('PARK',3,false,204)
  });
  part('we-bahnsteig',3,'Verspätung am Bahnsteig',{2:()=>
    ['Mitte','Nord'].map((s,k)=>g(0,92+k*116,txt(91,9,s)+txt(230,9,k?'08.12':'08.09',dim)+
      txt(356,-24,'+8 min',gold,22)+arrow(317,0,0,84,gold)+show(txt(509,9,k?'08.20':'08.17',mint,29),k*700+480))).join('')});
  part('we-wartelos',2,'Die letzten Nummern der A-Reihe',{1:()=>
    seq(3,j=>g(129+j*190,151,show(box(-76,-50,152,100,j?mint:dim,11)+
      txt(0,11,'A'+(97+j),ink,33)+(!j?line('M-57 23L57 -25',ink,4):''),j*470)))});
  part('we-ringlinie',2,'Die ersten Halte ab Zoo',{1:()=>
    seq(3,k=>g(109+k*205,139,show(dot(0,0,26,k?mint:gold)+txt(0,75,['Zoo','See','Post'][k])+
      (k?txt(0,9,k,ink):'')+(k<2?arrow(44,0,0,117):''),k*710)))});
  part('we-weckliste',2,'Uhrzeiten und Schalter am Freitag',{1:()=>
    txt(320,49,'Freitag · 07.10 Uhr',gold)+seq(2,k=>g(0,125+k*93,
      txt(134,10,k?'07.15':'06.50')+box(247,-24,86,48,k?slate:mint,24)+
      dot(k?271:309,0,17,k?cream:ink)+show(txt(466,10,k?'aus':'vorbei',pink),k*700+200)))});
  part('we-kinogang',2,'Die vier Sitze in Reihe B',{1:()=>
    txt(320,57,'Reihe B',gold)+dash('M320 83V208')+txt(320,255,'Gang',dim)+
    [115,224,416,525].map((x,k)=>g(x,140,box(-35,-44,70,78,k?purple:slate,10)+
      line('M-41 0V37H41V0',dim,8)+(k?show(txt(0,8,k,ink,28),k*450):line('M-14 -19L14 9M-14 9L14 -19',cream,5)))).join('')});
  part('we-klingelgast',2,'Namen zusammenlesen',{1:()=>
    [['B','Aum'],['P','Irat']].map(([a,b],k)=>g(0,94+k*112,
      txt(135,9,a+'. '+b)+arrow(250,0,0,87)+show(txt(478,10,a+b.toLowerCase(),mint,31),k*640+200))).join('')});

  function draw(q,s,i,steps){
    const scene=scenes.get(q?.id);
    if(!scene||!Number.isInteger(i)||i<0||i>=scene.n||steps?.length!==scene.n)return null;
    const body=scene.draw(i);
    if(!body)return null;
    const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
    node.setAttribute('viewBox','0 0 640 300');
    node.setAttribute('class','sml-bildplus');
    node.setAttribute('aria-label',scene.name);
    node.setAttribute('role','img');
    node.setAttribute('font-family','system-ui,sans-serif');
    node.setAttribute('font-weight','700');
    node.setAttribute('stroke-linecap','round');
    node.setAttribute('stroke-linejoin','round');
    node.innerHTML=css+body;
    return node;
  }
  root.SMLBildplus={draw};
})(window);
