// Ergänzende Schaubilder der Modellfragen für Geräte ohne WebGL.
// Pro Szene sind ausschließlich die bezeichneten Lösungsschritte freigegeben.
(function (root) {
  'use strict';
  const ink='#082a32', dark='#15444a', dim='#719b9d', cream='#fff2d6', gold='#ffd16a',
    mint='#7fe7c3', rose='#ff927d', blue='#86cafb', lilac='#cab8ff';
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const g=(t,s)=>`<g transform="${t}">${s}</g>`;
  const at=(x,y,s,k=1)=>g(`translate(${x} ${y}) scale(${k})`,s);
  const label=(x,y,s,c=cream,n=27)=>`<text x="${x}" y="${y}" font-size="${n}" fill="${c}" text-anchor="middle">${s}</text>`;
  const disk=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const box=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const line=(d,c=cream,w=5,more='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${more}/>`;
  const poly=(d,c,b=ink,w=3)=>`<polygon points="${d}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
  const xy=(r,a)=>[Math.cos(a*Math.PI/180)*r,Math.sin(a*Math.PI/180)*r].map(v=>+v.toFixed(2));
  const arrow=(x,y,angle,c=mint,k=1)=>at(x,y,g('rotate('+angle+')',line('M-34 0H0M-12 -10L0 0 -12 10',c,5)),k);
  const reveal=(s,ms)=>`<g style="animation:ersatz-in 240ms ease-out ${ms}ms both">${s}</g>`;
  const styles=`<style>
    @keyframes ersatz-in {from{opacity:0}to{opacity:1}}
    @keyframes ersatz-line {from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    .ws-paused .sml-ersatz *{animation-play-state:paused!important}
    .calm .sml-ersatz *,.sml-ersatz[data-still] *{animation:none!important}
    @media(prefers-reduced-motion:reduce){.sml-ersatz *{animation:none!important}}
  </style>`;

  function grid(n) {
    const pos=k=>[42+80*(k%4),30+80*Math.floor(k/4)];
    let board=seq(4,k=>line('M'+pos(k)+'v240M'+pos(4*k)+'h240',dim,5));
    if(n===2) return board+line('M42 110H122V190',mint,9)+disk(122,110,12,gold)+
      arrow(100,110,0,cream,.86)+arrow(122,170,90,cream,.86)+
      arrow(399,112,0)+label(497,121,'hinein')+reveal(arrow(381,202,90)+label(497,198,'hinaus'),460);
    if(n===4) return board+seq(16,k=>[1,2,4,7,8,11,13,14].includes(k)?disk(...pos(k),13,gold):'')+
      label(464,76,'8 Endpunkte',gold)+line('M371 159Q411 106 461 156T558 155',mint,7)+
      disk(371,159,12,gold)+disk(558,155,12,gold)+label(464,246,'2 pro Zug');
    // Wie im Drehmodell wird derselbe Weg um das Zentrum gedreht.
    let path=[4,0,1,5,9,13,14];
    const colors=[gold,mint,rose,lilac];
    return board+seq(4,k=>{
      const c=colors[k],start=pos(path[0]),end=pos(path[6]),d='M'+path.map(pos).join('L');
      path=path.map(j=>4*(j%4)+3-Math.floor(j/4));
      return line(d,c,9,`pathLength="1" stroke-dasharray="1 1" style="animation:ersatz-line 700ms linear ${k*710}ms both"`)+
        reveal(disk(...start,12,c)+disk(...end,12,c)+line('M371 '+(58+k*61)+'h55',c,9)+label(503,67+k*61,'Zug '+(k+1),c),k*710);
    });
  }

  // Zwei voneinander getrennte Schichten, unten in der Untersicht.
  function layer(surfaces) {
    return seq(9,k=>{
      const a=k%3,b=Math.floor(k/3);
      return at(38*(a-b),21*(a+b),
        poly('-38,21 0,42 0,84 -38,63',surfaces?dim:'#ed866d')+
        poly('38,21 0,42 0,84 38,63',surfaces?dark:'#b64b4a')+
        poly('0,0 38,21 0,42 -38,21',surfaces?'#ff665c':'#ffb49a'));
    });
  }
  function painted(n) {
    const face=n===2;
    return at(164,34,layer(face))+reveal(at(476,202,g('scale(1 -1)',layer(face))),400)+
      label(164,263,face?'Deckel':'Oben · 3 × 3',face?rose:gold)+label(476,263,face?'Boden':'Unten · 3 × 3',face?rose:gold);
  }
  function net(n){
    const map=[[0,0,4],[0,1,2],[1,1,6],[2,1,1],[2,2,5],[3,2,3]];
    const cells=map.map(([x,y,d])=>at(28+x*71,45+y*71,
      box(0,0,68,68,d===3&&n===3?mint:d===6?gold:d===1||d===2?blue:dark)+
      label(34,46,d,[4,5].includes(d)||d===3&&n===1?cream:ink,33))).join('');
    const right=n===1?
      poly('371,46 422,97 422,224 371,173',blue)+poly('422,97 549,97 549,224 422,224',gold)+
      poly('549,97 600,46 600,173 549,224',blue)+label(397,147,2,ink)+label(486,173,6,ink,39)+label(574,147,1,ink)+
      label(485,265,'Vorn',gold):
      line('M239.5 188V255',mint,5,'stroke-dasharray="6 8"')+
      poly('387,88 442,43 576,43 521,88',cream)+poly('521,88 576,43 576,177 521,222',blue)+
      poly('387,88 521,88 521,222 387,222',mint)+label(482,75,4,ink,23)+label(548,145,2,ink)+
      label(454,169,3,ink,40)+label(482,264,'Von hinten',mint);
    return cells+disk(28,45,11,gold)+arrow(352,150,0,cream,.9)+reveal(right,320);
  }
  function tetra(){
    return poly('184,18 35,276 333,276',dark,mint,4)+
      poly('109.5,147 258.5,147 184,276',gold,gold,1)+line('M109.5 147H258.5L184 276Z',ink,4,'stroke-dasharray="7 9"')+
      label(184,198,'Boden',ink,22)+seq(3,k=>disk(...[[184,90],[107,235],[261,235]][k],21,mint)+
        label(...[[184,99],[107,244],[261,244]][k],k+1,ink))+
      label(480,104,'3 Seiten',mint,32)+seq(3,k=>arrow(437+43*k,166,-90,mint))+label(480,231,'1 Boden',gold,32);
  }

  // Positive Drehrichtung im SVG-Koordinatensystem ist im Uhrzeigersinn.
  function wheel(x,y,name,c,cw=true){
    return at(x,y,disk(0,0,43,c)+disk(0,0,37,ink)+label(0,10,name,c,29)+
      g(cw?'scale(1 1)':'scale(-1 1)',line('M-23 13A26 26 0 1 1 23 13M21 2L23 13 34 9',c,4)));
  }
  function belts(n){
    if(n===1) return line('M191 80H449A66 66 0 0 1 449 212H191A66 66 0 0 1 191 80Z',cream,6)+
      at(191,146,wheel(0,0,'A',mint),1.53)+at(449,146,wheel(0,0,'B',mint),1.53)+
      arrow(337,80,0,gold)+arrow(303,212,180,gold)+label(320,270,'Parallel',mint);
    return line('M78 103H221M78 189H221M419 103H562M419 189H562',cream)+
      line('M239.68 107.27L400.32 184.73M239.68 184.73L400.32 107.27',gold)+
      seq(4,k=>wheel([78,221,419,562][k],146,'ABCD'[k],k<2?mint:rose,k<2))+
      label(150,241,'offen',cream)+label(320,61,'gekreuzt',gold)+label(490,241,'offen',cream);
  }
  function snake(n){
    // Dieselben Tangenten wie in der Aufgabe. Die Füllung zeigt die Innenseite.
    const d='M74.5 37L143.3 71.4A15 15 0 0 0 157.1 71.2L225.6 34.6A22 22 0 0 1 257.3 59.6L244.5 108.4A14 14 0 0 0 244.7 116.5L260.6 163.7A26 26 0 0 1 235 198L75.2 192A22 22 0 0 1 54.4 174L34.5 67.1A28 28 0 0 1 74.5 37Z';
    const wheels=[[62,62,28],[236,54,22],[236,172,26],[76,170,22],[150,58,15],[258,112,14]];
    return at(-5,-19,`<path d="${d}" fill="${n===2?dark:'none'}" stroke="${gold}" stroke-width="5"/>`+
      wheels.map(([x,y,r],k)=>disk(x,y,r-2,k===0?mint:cream)+label(x,y+5,'ABCDEF'[k],ink,15)).join('')+
      line('M99 62A37 37 0 0 1 53 98M61 94L53 98 57 106',mint,3)+
      (n===2?label(151,123,'innen',mint,20):''),1.5)+
      reveal(wheel(530,115,'A',mint)+label(530,204,n===1?'Alle so?':'Innen wie A',n===1?gold:mint,25),240);
  }

  function face(d,c=cream) {
    const pips=['','4','08','048','0268','02468','023568'][d];
    return box(-48,-48,96,96,c,11)+[...pips].map(k=>disk(27*(k%3-1),27*(Math.floor(k/3)-1),8,ink)).join('');
  }
  function dice(n){
    if(n===1)return seq(3,k=>reveal(at(160+160*k,121,face(6-k),1.25),k*230))+label(320,251,'An einer Ecke?',gold,31);
    if(n===2)return seq(3,k=>reveal(at(145+k*175,63,face(k+1,cream))+
      at(145+k*175,237,face(6-k,mint))+label(145+k*175,162,'↕',gold,34),k*250));
    // Lokale Seitenkoordinaten der drei angrenzenden Flächen.
    return g('matrix(1.2 .64 -1.2 .64 190 85)',face(6,gold))+
      g('matrix(1.2 .64 0 1.24 132.4 175.24)',face(5,cream))+
      g('matrix(1.2 -.64 0 1.24 247.6 175.24)',face(4,mint))+
      disk(190,146.44,10,rose)+label(456,133,'6 + 5 + 4')+reveal(label(456,204,'15 Augen',mint,39),360);
  }
  function clock(x,y,r,h,m=0,mode='ticks',turn=0) {
    const full=mode==='numbers';
    let body=disk(0,0,100,cream)+disk(0,0,95,ink);
    body+=seq(12,k=>{
      const a=30*k-90+turn;
      const [u,v]=xy(full?74:72,a);
      return line('M'+xy(full||mode==='watch'?90:k%3?85:80,a)+'L'+xy(93,a),dim,3)+
        (full||mode==='watch'&&k%3===0?label(u,v+8,k||12,k?cream:gold,22):'');
    });
    if(h!==null)body+=line('M0 0L'+xy(43,30*h+m/2-90+turn),gold,9)+
      line('M0 0L'+xy(mode==='ticks'?76:51,6*m-90+turn),cream,5)+disk(0,0,7,gold);
    return at(x,y,(mode==='watch'?g('rotate('+turn+')',disk(0,-111,11,gold)+disk(0,-111,7,ink)):'')+body,r/100);
  }
  function stopped(n){
    if(n===1)return clock(187,151,119,9,0,'numbers')+box(454,66,21,75,gold)+box(492,66,21,75,gold)+
      label(483,207,'Immer falsch?',cream,29);
    if(n===3)return clock(160,121,97,9,0,'numbers')+label(160,266,'9:00 Uhr',gold,30)+
      reveal(clock(480,121,97,9,0,'numbers')+label(480,266,'21:00 Uhr',mint,30),500);
    return line('M56 185H584',dim,7)+seq(25,k=>line('M'+(56+22*k)+' 185v'+(k%12?8:17),cream,3))+
      seq(3,k=>label(56+k*264,240,12*k+' Uhr',cream,23))+
      seq(2,k=>reveal(at(254+k*264,0,clock(0,76,53,9)+line('M0 130V185',mint)+disk(0,185,10,mint)+
        label(-93,87,k?'21:00':'9:00',mint,26)),k*300))+label(320,285,'2 Treffer',mint);
  }
  function sequence(n){
    return seq(3,k=>clock(109+211*k,125,78,k+1,k*15)+label(109+211*k,249,['1:00','2:15','3:30'][k],gold,31))+
      seq(2,k=>reveal(arrow(231+211*k,125,0,mint,.95)+
        (n===2?label(214+211*k,36,'+ 1 h 15 min',mint,23):''),k*440));
  }
  function tilted(n){
    return clock(163,159,115,9,0,'watch',n===1?90:0)+(n===1?
      label(456,108,'Erster Blick',cream)+label(456,184,'12:15 Uhr?',rose,36)+line('M354 190L557 146',gold,5):
      label(452,98,'Kurz → 9',gold)+label(452,148,'Lang → 12')+reveal(label(452,222,'9:00 Uhr',mint,38),350));
  }
  function digits(){
    return clock(166,150,129,null,0,'numbers')+label(457,117,'12 Zahlen',gold,34)+
      reveal(label(457,187,'12 Ziffern?',cream,35),350);
  }
  function fold(){
    return box(34,83,276,145,cream)+box(172,83,138,145,mint)+
      line('M172 77V236',ink,4,'stroke-dasharray="7 9"')+
      line('M235 65Q172 6 109 65M110 49L109 65 126 62',gold)+arrow(364,154,0)+
      box(418,92,138,145,cream)+box(409,83,138,145,mint)+
      label(172,276,'In der Mitte')+label(479,276,'2 Lagen',mint);
  }
  function wood(n){
    const block=poly('0,0 100,48 0,96 -100,48','#f6c68c')+poly('-100,48 0,96 0,208 -100,160','#d58e50')+
      poly('100,48 0,96 0,208 100,160','#a35c3a');
    const edges=line('M-100 48L0 96',gold,7)+line('M0 96L100 48',mint,7)+line('M0 96V208',blue,7);
    if(n<3)return at(129,131,block+(n===2?edges:''),.5)+arrow(279,172,0)+at(451,26,block+(n===2?edges:''))+
      label(129,278,'1 kg')+(n===1?label(451,278,'2 kg?',gold,32):
        label(317,83,'× 2',gold,23)+label(585,83,'× 2',mint,23)+label(451,269,'× 2',blue,23));
    const four=seq(4,k=>at((k%2-Math.floor(k/2))*53,(k%2+Math.floor(k/2))*26,block,.5));
    return at(153,54,four)+label(320,150,'+',gold,36)+reveal(at(487,54,four),400)+label(320,274,'4 + 4 = 8 Würfel',mint,31);
  }
  function foil(n) {
    const sheet=box(31,83,298,140,dark)+line('M180 72V234',dim,4,'stroke-dasharray="7 8"')+
      line('M68 115V191H148',blue,11)+line('M212 115H292V191',gold,11)+
      line('M247 63Q180 17 113 63M116 47L113 63 130 63',cream,4);
    if(n===1)return sheet+label(180,269,'Vor der Falte')+line('M453 115V191H533',blue,11)+
      line('M453 115H533V191',gold,11)+label(496,269,'A?',rose,30)+line('M432 212L554 94',rose,6);
    return sheet+arrow(396,154,0)+reveal(line('M444 115V191H524',blue,12)+
      line('M524 115H444V191',gold,7)+arrow(567,152,0,mint,1.3)+label(498,267,'B · rechts offen',mint),320);
  }
  function stacks(n){
    const pile=(x,h,front)=>seq(h,k=>box(x-25,210-52*(k+1),50,50,k<front?gold:mint));
    if(n===1)return label(164,38,'Linke Spalte')+pile(105,1,1)+pile(227,2,0)+
      label(105,253,'vorn',gold,24)+label(227,253,'hinten',mint,24)+arrow(344,182,0)+
      reveal(pile(472,2,1)+label(472,253,'Von vorn'),360);
    return seq(3,k=>{
      const a=[1,3,1][k],b=[2,3,3][k];
      return pile(108+k*52,a,a)+reveal(pile(426+k*52,b,a)+label(426+k*52,243,b,mint,25),k*280);
    })+label(160,279,'A · nur vorn',gold,26)+label(478,279,'B · ganze Ansicht',mint,26)+arrow(336,171,0);
  }
  function teeth(n){
    const count=n===1?12:6, c=n===1?gold:mint;
    const ring=seq(count,k=>g('rotate('+(360*k/count)+')',box(-12,-99,24,30,c,4)))+
      disk(0,0,79,c)+disk(0,0,55,ink)+label(0,15,n===1?'A':'C',c,42);
    const strip=(y,num,color)=>seq(num,k=>reveal(box(300+k*(num===12?25:50),y,num===12?20:42,39,color,4)+
      label(300+k*(num===12?25:50)+(num===12?10:21),y+27,k+1,ink,num===12?16:21),k*80+(y>150?500:0)));
    return at(143,151,ring+line('M-61 -100A117 117 0 0 1 61 -100M54 -115L61 -100 44 -99',cream,5))+
      (n===1?label(450,97,'Eine Drehung',gold)+strip(130,12,gold)+label(450,227,'12 Zähne'):
        label(450,49,'12 Zähne weiter')+strip(78,6,gold)+label(450,150,'1. Runde',gold,23)+
        strip(174,6,mint)+label(450,248,'2. Runde',mint,23));
  }

  const scenes=new Map([
    ['b2a-gitter-zuege',[grid,[2,4,5],'Züge im Gitter']],
    ['b2a-bemalter-quader',[painted,[1,2],'Die beiden Würfelschichten']],
    ['b2b-netz-ecke',[net,[1,3],'Das Würfelnetz falten']],
    ['b2b-tetraeder-kanten',[tetra,[1],'Boden und Seitenflächen']],
    ['p2-riemen-schlange',[snake,[1,2],'Räder am Riemen']],
    ['z-wuerfelecke',[dice,[1,2,3],'Sichtbare Würfelaugen']],
    ['t-stopped-clock',[stopped,[1,3,4],'Stehende Uhr und Tageszeit']],
    ['hfb-falten',[fold,[1],'Die erste Papierfalte']],
    ['z2c-zifferblatt-ziffern',[digits,[1],'Zahlen auf dem Zifferblatt']],
    ['h3a-holzwuerfel',[wood,[1,2,3],'Kanten und Gewicht']],
    ['b-riemen',[belts,[1,3],'Riemen und Drehrichtung']],
    ['smle-folie-klappen',[foil,[1,3],'Die Folie nach links klappen']],
    ['smle-hoehenplan',[stacks,[1,3],'Die Türme von vorne']],
    ['b-uhrenfolge',[sequence,[1,2],'Die drei Uhrzeiten']],
    ['smle-zahnrad-dreier',[teeth,[1,3],'Die Zähne je Umdrehung']],
    ['smle-uhr-gedreht',[tilted,[1,3],'Zeiger und Zifferblatt']]
  ]);
  function draw(q,s,i,steps){
    const scene=scenes.get(q?.id);
    if(!scene||!Number.isInteger(i)||i<0)return null;
    const [paint,allowed,title]=scene;
    const n=Math.min(i+1,steps?.length??i+1);
    if(!allowed.includes(n))return null;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const [k,v] of Object.entries({viewBox:'0 0 640 300',class:'sml-ersatz',role:'img',
      'aria-label':title,'font-family':'system-ui, sans-serif','font-weight':'700',
      'stroke-linecap':'round','stroke-linejoin':'round'}))svg.setAttribute(k,v);
    if(i>=steps?.length)svg.setAttribute('data-still','');
    svg.innerHTML=styles+'<title>'+title+'</title>'+paint(n);
    return svg;
  }
  root.SMLErsatz={draw};
})(window);
