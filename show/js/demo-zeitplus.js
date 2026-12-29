// Zweite Staffel der Zeitbilder. Die Bindung an Frage und Erklärschritt schützt vor veralteten Abbildungen.
(function(root) {
  'use strict';
  const ns='http://www.w3.org/2000/svg', cream='#fff3d4', gold='#ffc969', mint='#7fe7c2',
    ink='#07302f', faint='#215354', dim='#9bcac3', coral='#ffa78c';
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const rect=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line=(d,c,w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
  function text(x,y,value,c=cream,px=30,limit=600) {
    // Kompakte Maße für fette Arial. Die Spalten bleiben auch bei 8 Marken getrennt.
    let width=0;
    for(const k of String(value)) width+=/[ .,:il]/.test(k)?.31:/[0-9]/.test(k)?.56:/[mwMW]/.test(k)?.93:/[frt]/.test(k)?.43:/[A-ZÄÖÜ]/.test(k)?.77:.61;
    return `<text x="${x}" y="${y}" fill="${c}" font-size="${Math.min(px,Math.floor(limit/width))}">${value}</text>`;
  }
  const styles=`<style>
@keyframes smlZeitplusAuf {from{opacity:0;transform:translateY(7px)}}
@keyframes smlZeitplusHand {from{transform:rotate(var(--from))}}
@keyframes smlZeitplusFlip {from{transform:scaleX(-1)}}
@keyframes smlZeitplusShift {from{transform:translateX(var(--from))}}
@keyframes smlZeitplusDauer {from{transform:scaleX(0)}}
@media (prefers-reduced-motion:no-preference) {
.sml-zeitplus .sz-beat{animation:var(--sz) var(--sz-d) ease-in-out var(--sz-t) both}
.sml-zeitplus .sz-fill{transform-box:fill-box;transform-origin:left center}
.ws-paused .sml-zeitplus .sz-beat{animation-play-state:paused!important}
.calm .sml-zeitplus .sz-beat,[data-final="true"] .sml-zeitplus .sz-beat{animation:none!important}
}</style>`;
  function beat(body,delay,ms=280,grow=false) {
    return `<g class="sz-beat${grow?' sz-fill':''}" style="--sz:smlZeitplus${grow?'Dauer':'Auf'};--sz-t:${Math.round(delay)}ms;--sz-d:${Math.round(ms)}ms">${body}</g>`;
  }
  const plans=new Map();
  function add(id,...steps){plans.set(id,steps);}


  const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
  function move(body,kind,from,ms=1300,wait=120){
    return `<g class="sz-beat" style="--sz:smlZeitplus${kind};--sz-d:${ms}ms;--sz-t:${wait}ms;--from:${from}">${body}</g>`;
  }
  const pad=n=>String(n).padStart(2,'0');
  // Jede Stunde oder Minute hat genau einen Platz. Gesuchte Stellen und
  // ausgeschlossene Felder werden in derselben Reihenfolge eingefärbt.
  function grid(n,cols,legend,cell) {
    return ()=>{
      const w=608/cols,h=Math.min(96,238/Math.ceil(n/cols));
      return text(320,37,legend,gold,28)+seq(n,k=>{
        const x=16+(k%cols)*w,y=173+(Math.floor(k/cols)-Math.ceil(n/cols)/2)*h;
        const [v,c,off]=cell(k);
        return rect(x+2,y+2,w-4,h-4,faint,6)+beat((c?rect(x+2,y+2,w-4,h-4,c,6):'')
          +text(x+w/2,y+h*.68,v,c?ink:cream,Math.min(37,h*.66),w-10)
          +(off?line(`M${x+8} ${y+h*.66}l${w-16} ${-.32*h}`,coral,4):''),1500*k/n);
      });
    };
  }
  const hours=(legend,cb)=>grid(24,6,legend,cb);
  add('t-five-minutes',hours('Stunden mit einer Fünf',j=>[pad(j),j%10===5?gold:null]),
    hours('Die beiden Stunden sind schon gezählt',j=>[pad(j),null,j%10===5]),
    grid(60,10,'Minuten in den übrigen Stunden',j=>[pad(j),j>=50?mint:j%10===5?gold:null]));
  add('t-palindrome-clock',null,null,hours('Stunde und gespiegelte Minute',j=>{
    const a=pad(j),b=a[1]+a[0];return [a+':'+b,+b<=59?mint:null,+b>59];
  }));
  add('t2b-stunde-gleich-minute',null,null,hours('Ein Treffer in jeder Stunde',j=>[pad(j)+':'+pad(j),mint]));
  add('smlb-sommerzeit-sonntag',null,null,hours('Stundenbeginn am Sonntag',j=>[pad(j),j===2?null:mint,j===2]));
  add('t2b-mittelstrich',null,null,null,null,grid(8,4,'Die Minuten enden bei 59',j=>{
    const good=j<4;return [(j%4>=2?'18':'10')+':'+(good?'0':'8')+(j%2?'8':'0'),good?mint:null,!good];
  }));
  add('t-same-digits',null,grid(10,5,'Welche Stunden sind möglich?',j=>[String(j).repeat(2)+':'+String(j).repeat(2),j<3?mint:null,j>2]));
  add('t-consecutive-digits',null,null,null,grid(7,4,'Stunde kleiner als 24',j=>[''+j+(j+1)+':'+(j+2)+(j+3),j<3?mint:null,j>2]));

  // Die vertikalen Segmente der gespiegelten Eins sitzen tatsächlich links.
  const strokes=['M-17 -42H17','M22 -36V-6','M22 6V36','M-17 42H17','M-22 6V36','M-22 -36V-6','M-17 0H17'];
  const lit=['012345','12','01346','01236','1256','02356','023456','012','0123456','012356'];
  function display(num,color,highlight=false) {
    return seq(4,k=>group([-136,-58,58,136][k],0,
      strokes.map((d,i)=>line(d,lit[num[k]].includes(i)?(highlight&&i===6?coral:color(k)):faint,8)).join('')))
      +dot(0,-14,6,cream)+dot(0,14,6,cream);
  }
  function change(before,after,legend) {
    return ()=>text(320,34,legend,cream,28)
      +group(320,98,display(before,()=>gold))
      +group(320,234,beat(display(after,j=>after[j]===before[j]?dim:mint),610))
      +beat(line('M90 105v106m-14 -14 14 14 14 -14M550 105v106m-14 -14 14 14 14 -14',mint,6),200);
  }
  add('t2b-alle-ziffern',null,change('0159','0200','Die erste Ziffer bleibt stehen'),
    change('0959','1000','Auch die Zehnerstelle wechselt'),
    grid(6,2,'Vorher und eine Minute später',j=>[['09:59','10:00','19:59','20:00','23:59','00:00'][j],j%2?mint:gold]));
  plans.get('t2b-mittelstrich')[2]=()=>text(320,35,'Beispiel für eine einzelne Ziffer')+group(190,150,displayDigit('8'))+beat(group(450,150,displayDigit('0')),700)+line('M270 150H370m-16 -14 16 14 -16 14',gold,6)+text(320,270,'Mittelstrich ausgefallen',mint);
  function displayDigit(n){return strokes.map((d,i)=>line(d,lit[n].includes(i)?i===6?coral:gold:faint,8)).join('');}
  add('t2b-spiegel-digital',()=>text(320,52,'Blick in den Spiegel')+
    group(320,157,`<g transform="scale(-1 1)">${beat(display('1520',()=>gold),100)}</g>`),
    null,null,()=>text(320,52,'Von der Spiegelseite zurück')+group(320,157,move(display('1520',()=>mint),'Flip','0px')));
  add('t-digit-sum-max',null,null,()=>group(320,101,beat(display('1959',k=>k<2?gold:mint),60))
    +beat(text(221,224,'Stunden',gold)+text(419,224,'Minuten',mint),680)
    +beat(text(221,267,10,gold,34)+text(419,267,14,mint,34),1120));

  // Zwei Zifferblätter. Die rechte Uhr legt die angegebene Differenz zurück.
  // Auch der Stundenzeiger bewegt sich um ein halbes Grad pro Minute.
  function dial(x,y,start,delta,shade){
    const hand=(a,len,w,c,k)=>move(`<g transform="rotate(${(start+delta)*a})">${line('M0 5V-'+len,c,w)}</g>`,'Hand',-delta*a+'deg',k);
    return group(x,y,dot(0,0,95,faint)+seq(60,k=>`<g transform="rotate(${6*k})">${line('M0 -88v'+(k%5?4:11),k%5?dim:cream,k%5?2:4)}</g>`)
      +hand(.5,48,13,gold,1450)+(Math.abs(delta)>120?
        beat(`<g transform="rotate(${(start+delta)*6})">${line('M0 3V-68',shade,7)}</g>`,1380):hand(6,68,7,shade,1450))
      +dot(0,0,8,ink)+dot(0,0,4,cream));
  }
  function clocks(a,delta,left,right){
    const stamp=t=>pad(Math.floor(((t+1440)%1440)/60))+':'+pad((t+1440)%60);
    const gap=Math.abs(delta);
    const amount=(delta<0?'−':'+')+(gap%60?gap+' min':gap/60+' h');
    return ()=>text(131,36,left,cream,29,245)+text(509,36,right,cream,29,245)
      +dial(131,146,a,0,cream)+dial(509,146,a,delta,mint)
      +text(131,283,stamp(a),cream,37)+beat(text(509,283,stamp(a+delta),mint,37),1400)
      +beat(text(320,126,amount,gold,32,169)+line('M246 159H394m-16 -14 16 14 -16 14',gold,6),80);
  }
  const d=clocks;
  add('smlb-grenze-portugal',d(600,40,'Abfahrt','Spanische Zeit'),d(640,-60,'Spanien','Portugal'));
  add('smlb-buero-new-york',null,d(540,360,'New York','Berlin'));
  add('smlb-silvester-sydney',null,d(0,-600,'Sydney · 1. Jan.','Berlin · 31. Dez.'));
  add('smle-flug-mitternacht',null,null,d(15,-120,'Dienstag','Montag'));
  add('t-bedtime',d(400,-480,'Aufstehen','Einschlafen'),d(1360,-15,'Einschlafen','Ins Bett'));
  add('smle-parkschein-uebertrag',d(1050,30,'Heute','Gebührenende'),null,d(480,30,'Morgen','Ablauf'));
  add('t2c-verspaetung',null,d(501,7,'Plan','Ankunft'));
  add('h4t-nachtzug',null,d(1439,13,'Freitag','Samstag'));
  add('smlb-flug-hin-rueck',grid(4,2,'Abflug und Landung in Ortszeit',i=>[['Hin 9 Uhr','11 Uhr','Zurück 9 Uhr','19 Uhr'][i],i%2?mint:gold]),
    null,null,null,d(900,-240,'Hin · Startort','Hin · Zielort'));

  // Zwölf herausnehmbare Monatsblätter. Gleiche Positionen über alle
  // Schritte, die Animation folgt der Zählrichtung statt der Leserichtung.
  const months='Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez'.split(' ');
  const lengths=[31,28,31,30,31,30,31,31,30,31,30,31];
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  function year(order,legend,tag=(m,i)=>i+1,paint=()=>mint,letters=months){
    return ()=>text(320,35,legend,cream,29)+seq(12,j=>{
      const x=70+j%6*100,y=54+Math.floor(j/6)*119;
      const k=order.indexOf(j+1),color=paint(j+1,k);
      return rect(x-45,y,90,107,faint,9)+text(x,y+38,letters[j],cream,28)
        +dot(x-25,y,4,gold)+dot(x+25,y,4,gold)
        +(k<0?'':beat(rect(x-44,y+47,88,59,color,7)+text(x,y+87,tag(j+1,k),ink,33,78),k*1500/order.length));
    });
  }
  const whole=range(1,12),position=(m,k)=>k+1;
  add('a-dritter-j',year(whole,'Die zwölf Monatsnamen',m=>months[m-1][0],()=>gold),year([1,6,7],'Monate mit J'));
  add('a-juni-kette',year([6,7],'Im Kalender'),year([6,7],'Alphabetisch sortiert',(_,i)=>i+6,()=>gold,
    'Apr Aug Dez Feb Jan Jul Jun Mai Mär Nov Okt Sep'.split(' ')));
  add('t-months-backward',null,year([12,11,10,9],'Vom Dezember zurück',m=>months[m-1][0]),year([12,11,10,9,8,7,6,5],'Vier weitere Schritte',m=>months[m-1][0],m=>m===5?mint:gold));
  add('a-monate-dreier',year([1,4,7],'Monatsnummern',m=>m),year([1,4,7,10],'Immer drei Monate weiter',m=>m,m=>m===10?mint:gold));
  add('t-month-plus',year([8,9,10,11,12],'Nach dem Juli'),year([8,9,10,11,12,1,2,3],'Weiter im neuen Jahr',position,m=>m>7?gold:mint));
  add('h4t-oktober',year(range(1,10),'Start im Januar'),year(range(3,10),'Start im März'));
  add('t2a-mind-30-tage',null,year(whole,'Tage im Monat',m=>m===2?'28/29':lengths[m-1],m=>m===2?coral:mint));
  add('smlb-zwei-monate-60',null,year([1,2,3],'Monate rund um den Februar',m=>lengths[m-1],m=>m===2?gold:mint),
    year(whole,'Je zwei Nachbarn vergleichen',m=>lengths[m-1],m=>lengths[m-1]===31?gold:mint));
  add('t2a-fuenf-sonntage',null,null,null,year(whole,'Vier sichere Sonntage je Monat',()=>4),
    year(whole,'Sonntage im Beispieljahr 2018',m=>[4,7,9,12].includes(m)?5:4,m=>[4,7,9,12].includes(m)?gold:mint));
  add('smlb-sommerzeit-laenger',null,year(range(4,10),'Jeweils zum Monatsende ab April'),year(whole,'Sommer und Winter · grob in Monaten',m=>m>3&&m<11?'S':'W',m=>m>3&&m<11?gold:mint));

  // Gekoppelte Datumsblätter für Zeitpunkte, keine maßstäbliche Achse.
  function leaves(legend,...pairs){
    return ()=>{
      const n=pairs.length,w=602/n;
      return text(320,42,legend,cream,30)
        +pairs.map(([label,value,tone],i)=>{
          const x=19+(i+.5)*w,y=84,col=tone||((i===n-1)?mint:gold);
          return beat(rect(x-w/2+7,y,w-14,169,faint,14)
            +dot(x-w*.26,y,8,cream)+dot(x+w*.26,y,8,cream)
            +text(x,y+53,label,cream,29,w-24)
            +rect(x-w/2+7,y+76,w-14,93,col,12)
            +text(x,y+135,value,ink,39,w-26),i*1400/n);
        }).join('');
    };
  }
  const leaf=leaves;
  add('t2c-opa-silvester',null,leaf('Jahresende',['30. Dez.','70'],['31. Dez.','71']),
    leaf('Am 31. Dezember',['Vorjahr',71],['dieses Jahr',72],['Folgejahr',73]),leaf('Kein Geburtstag am Neujahrstag',['31. Dez.',71],['1. Jan.',71]));
  add('t-new-year-age',null,null,leaf('Geburtstage von Max',['31.12.2010','Geburt'],['31.12.2011','1 Jahr'],['1.1.2012','1 Jahr']));
  add('h2t-jahrgang-abstand',null,leaf('Weitestmöglicher Abstand',['1. Jan. 1950','Opa'],['31. Dez. 1952','Oma']),
    leaf('Zum dritten Geburtstag fehlt ein Tag',['31. Dez. 1952','Geburt'],['1. Jan. 1953','Opa wird 3']));
  add('h2t-52-wochen',null,leaf('52 Wochen ab dem 1. März',['Beginn','1. März'],['364 Tage später','28. Feb.']),
    leaf('Was folgt auf den 28. Februar?',['Normaljahr','1. März'],['Schaltjahr','29. Feb.']));
  add('h2t-drei-kalendertage',null,null,leaf('Zugfahrt von 23 Uhr bis 1 Uhr',['Tag 1','1 h'],['Tag 2','24 h'],['Tag 3','1 h']));
  add('hfa-der-dreissigste',null,leaf('Der Monat endet am Mittwoch oder Donnerstag',['30 Tage','Do, 1.'],['31 Tage','Fr, 1.']));
  add('h1t-geburtstag-vorbei',null,null,leaf('Tage seit dem letzten Geburtstag',['5. Mai',0],['8. Mai',3],['5. Mai danach',365]));
  add('h4t-einen-tag-aelter',null,leaf('Leas Alter im Mai',['9. Mai',29],['10. Mai',30]));
  add('smlb-kuendigung-monatsende',leaf('Frist von einem Monat',['Kündigung','2. April'],['Fristende','2. Mai']),
    leaf('Beide Termine scheiden aus',['30. April','zu früh',coral],['2. Mai','kein Monatsende',coral]),
    leaf('Erstes Monatsende nach der Frist',['Fristende','2. Mai'],['Vertragsende','31. Mai']));
  add('smlb-datum-folgejahr',null,leaf('Beispiel mit Start am Montag',['Ausgangstag','Mo'],['365 Tage','Di'],['366 Tage','Mi']));
  add('h1t-lebensjahr',null,leaf('Bis zum ersten Geburtstag',['Alter',0],['Lebensjahr','1.']),leaf('Nach dem 49. Geburtstag',['Alter',49],['Lebensjahr','50.']));
  add('h3a-drei-schlaege',null,null,leaf('Je ein Schlag',['halb','0:30'],['voll','1:00'],['halb','1:30']));
  add('t2a-wochenendtage',null,null,leaf('52 Wochen Abstand',['Tag 1','Sa'],['Tag 365','Sa']),leaf('Wochenendtage',['Samstag',53],['Sonntag',52]));
  add('h4t-alter-plus-geburtsjahr',null,leaf('Beispiel nach dem Geburtstag',['Geburt',1990],['40 Jahre später',2030]));
  add('h1t-tausend-wochen',null,leaf('Grobe Schätzung mit 52 Wochen pro Jahr',['19 Jahre','988 Wo.'],['20 Jahre','1040 Wo.']));

  // Jede Figur hat ihren eigenen Platz. Der fünfte wartet nur auf die
  // ersten vier. Beim Durchschnitt steht die Zahl für den Anteil je Person.
  function people(legend,labels,focus=-1) {
    return ()=>text(320,46,legend)+labels.map((v,i)=>{
      const x=320+(i-(labels.length-1)/2)*120;
      const color=focus===i?gold:mint;
      return beat(dot(x,110,24,color)+rect(x-34,142,68,65,color,19)
        +line(`M${x-17} 174v34M${x+17} 174v34`,ink,5),i*125)
        +beat(text(x,266,v,color,31,112),500+i*230);
    }).join('');
  }
  add('h2t-fuenfter-in-schlange',null,people('Reihenfolge',[1,2,3,4,'du'],4),people('Beginn nach …',['0 min','3 min','6 min','9 min','12 min'],4));
  add('h2t-baby-schnitt',people('Durchschnitt vorher',['30 J.','30 J.']),null,people('Durchschnitt nach der Geburt',['20 J.','20 J.','20 J.']));
  add('h2t-bruder-damals',null,null,leaf('Gleiches Alter, drei Jahre versetzt',['Ich damals','10'],['Er damals','13'],['Ich heute','13']));
  add('h4t-mutter-doppelt',people('Beispiel heute',['Du · 30','Sie · 60']),people('Bei deiner Geburt im Beispiel',['Du · 0','Sie · 30']));
  add('h1t-bruder',null,leaf('An Evas zweitem Geburtstag',['Eva','2 Jahre'],['Jan','noch nicht da']));
  add('t-advent-doors',null,()=>text(320,42,'Das erste Türchen zählt mit')+seq(16,i=>{
    const x=54+i%8*76,y=73+109*Math.floor(i/8);
    return rect(x-34,y,68,95,faint)+beat(rect(x-32,y+2,61,91,i?mint:gold,4)
      +text(x,y+47,i+5,ink,30)+dot(x+18,y+68,5,ink),i*110);
  }));
  add('t2a-urlaub-naechte',null,()=>text(320,43,'Nächte zwischen den Augusttagen')
    +line('M40 107H600V239H40',faint,4)
    +seq(16,i=>{
      const x=i<8?40+80*i:600-80*(i-8),y=i<8?107:239;
      const mx=i===7?x:x+(i<8?40:-40),my=i===7?173:y;
      return beat(dot(x,y,25,ink)+text(x,y+10,i+1,i===0||i===15?gold:cream,29),i*106)
        +(i===15?'':beat(dot(mx,my,17,mint)+dot(mx+7,my-6,15,ink),64+i*106));
    }));
  add('a-buchstabe-e',null,spell(['ENDE','WOCHE']),spell(['SEKUNDE','MONAT']));
  function spell(words){
    return ()=>words.map((word,j)=>seq(word.length,k=>{
      const x=320+(k-(word.length-1)/2)*78,y=42+j*120,on=word[k]==='E';
      return rect(x-34,y,68,91,faint)+beat((on?rect(x-34,y,68,91,gold):'')
        +text(x,y+62,word[k],on?ink:cream,47),j*750+k*105);
    })).join('');
  }
  add('a-jahreszeiten-initialen',null,()=>['Frühling','Sommer','Herbst','Winter'].map((word,i)=>{
    const x=102+268*(i%2),y=85+125*Math.floor(i/2);
    return beat(dot(x-38,y,39,i===3?mint:gold)+text(x-38,y+15,word[0],ink,44)
      +text(x+81,y+12,word.slice(1),cream,37,156),i*390);
  }).join(''));

  // Sechs Paare mit je dreizehn Schlägen. Zwei Farben pro Spalte.
  add('t-cuckoo',()=>text(320,40,'Rufe der vollen Stunden')
    +seq(6,i=>{
      const x=70+i*100;
      return beat(text(x,80,i+1,gold,28)+text(x,286,12-i,mint,28),i*210)
        +seq(13,k=>beat(rect(x-32,92+k*12,64,10,k<=i?gold:mint,3),i*210+k*24));
    }));
  // Hundert Kandidaten. Der letzte je Jahrhundert fällt zunächst weg.
  function centuries(step){
    return ()=>text(320,48,'Vier Jahrhunderte bis zum Jahr 2000')+
      seq(4,row=>text(77,102+54*row,[1700,1800,1900,2000][row],cream,28)
        +seq(25,j=>{
          const x=146+j*19,y=92+54*row,off=j===24&&step>0&&!(step===2&&row===3);
          return beat(off?line(`M${x-6} ${y-6}l12 12m0 -12 -12 12`,coral,3):dot(x,y,8,j===24?gold:mint),row*305+j*15);
        }));
  }
  add('t2a-schaltjahre-400',centuries(0),centuries(1),centuries(2));
  add('h2t-halbe-stunden',null,null,()=>text(320,45,'Zwei Hälften pro Stunde')
    +seq(12,i=>{
      const x=69+(i%6)*100,y=81+108*Math.floor(i/6);
      return text(x,y,i+1,cream,25)+beat(rect(x-44,y+12,42,55,gold),i*135)+beat(rect(x+2,y+12,42,55,mint),i*135+67);
    }));
  add('h2t-sekunden-minuten',null,()=>text(320,43,'Gruppen zu je 60')
    +['Sekunden','Minuten'].map((label,i)=>text(90,119+109*i,label,i?gold:mint,29)
      +seq(i?24:60,k=>beat(dot(187+k%20*22,88+Math.floor(k/20)*23+i*109,9,i?gold:mint),k*24))).join(''));
  add('smlc-pace-kmh',grid(12,4,'Minuten nach jedem Kilometer',i=>[(i+1)*5,i===11?mint:gold]));
  add('smlb-silvester-countdown',null,null,()=>text(320,41,'Countdown ab 23:59 Uhr')+text(320,96,'Gerufene Zahl',gold,26)
    +text(320,274,'Sekunden auf der Uhr',mint,26)
    +seq(10,i=>beat(rect(21+60*i,112,56,118,faint,6)+text(49+60*i,153,10-i,gold,32)
      +text(49+60*i,212,50+i,mint,32),i*150)));
  add('h3a-vorrat',null,()=>text(320,42,'Je eine ganze und eine halbe Ration')
    +seq(20,i=>{
      const x=56+(i%10)*59,y=100+110*Math.floor(i/10);
      return beat(rect(x-19,y-27,24,51,mint,4)+rect(x+9,y-27,12,51,gold,3)+text(x,y+56,i+1,cream,24),i*79);
    }));

  // Eine Ampelphase dauert im Bild genauso lang wie ihr Anteil am Zyklus.
  function lights(green) {
    return ()=>{
      const w=540*60/(60+green);
      return [0,1].map(i=>{
        const start=i?50+w:50,len=i?540-w:w,x=start+len/2;
        return rect(x-38,17,76,138,faint,21)+dot(x,55,26,ink)+dot(x,118,26,ink)
          +beat(dot(x,i?118:55,26,i?mint:coral),i*900)
          +beat(rect(start+2,170,len-4,56,i?mint:coral),i*900,900*len/w,true)
          +beat(text(x,269,i?green+' s':'60 s',cream,31),i*900+150);
      }).join('');
    };
  }
  add('h3a-ampel-warten',lights(60),null,leaf('Mittlere Wartezeit je Farbe',['Bei Rot','30 s',coral],['Bei Grün','0 s']));
  add('t2c-ampel-gruen',lights(30),null,null,()=>text(320,43,'40 Schaltzyklen in einer Stunde')
    +seq(40,i=>{
      const x=29+i%10*59,y=71+54*Math.floor(i/10);
      return beat(rect(x,y,36,37,coral,3)+rect(x+36,y,18,37,mint,3),i*43);
    }));
  add('st26-probe',null,null,()=>text(320,52,'Seit Beginn der Probe')
    +['35 min','10 min','25 min'].map((v,i)=>{
      const x=[40,320,400][i],w=[280,80,200][i],color=[mint,gold,dim][i];
      return beat(rect(x+1,119,w-2,70,color),i*480,490,true)+beat(text(x+w/2,163,v,ink,28,w-6),i*480+300);
    }).join('')
    +text(320,97,'Mitte',cream,26)+text(400,233,'Jetzt',gold)+line('M400 190v13',gold));
  function countdown(n) {
    const dist=(15-n)*16;
    return ()=>text(320,39,'Uhr und Countdown',cream,29)
      +line('M80 151H560',faint,9)+seq(31,k=>dot(80+k*16,151,k%5?3:6,dim))
      +move(dot(320-dist,151,9,mint)+line(`M${320-dist} 141v-24`,mint)
        +text(320-dist,105,20+n,mint,37),'Shift',-n*16+'px')
      +move(dot(320+dist,151,7,gold)+line(`M${320+dist} 161v24`,gold)
        +text(320+dist,224,50-n,gold,37),'Shift',n*16+'px')
      +beat(text(320,283,n===0?'Beim Start':n===1?'Nach einer Minute':'Nach 15 Minuten',cream,26),1180);
  }
  add('st26-countdown',countdown(0),countdown(1),null,countdown(15));
  add('h3a-laufband',null,()=>text(320,41,'Gleich lange Pause zum Schuhebinden')
    +['Boden','Band'].map((label,i)=>{
      const y=128+i*125;
      return text(75,y,label)+rect(162,y+8,430,23,faint,11)
        +(i?seq(12,k=>dot(178+k*36,y+19,7,dim)):line('M174 147H580',dim,4))
        +move(group(185+260*i,y,rect(0,-29,46,26,gold)+rect(0,-55,23,39,gold)+line('M1 -4h47',cream,5)),'Shift',-260*i+'px',1550)
        +(i?beat(line('M193 231H403m-12 -11 12 11 -12 11',mint),1200):'');
    }).join(''));
  add('h2t-sanduhr',null,()=>{
    const glass=line('M-65 -86H65M-65 86H65',gold,9)
      +line('M-56 -80V-55L56 55V80M56 -80V-55L-56 55V80',cream,4)
      +dot(-14,-57,11,mint)+dot(14,-57,11,mint)
      +dot(-28,57,11,gold)+dot(0,57,11,gold)+dot(28,57,11,gold);
    return group(132,131,glass)+text(132,272,'Vorher')+line('M249 130H391m-15 -15 15 15 -15 15',gold,6)
      +group(508,131,move('<g transform="rotate(180)">'+glass+'</g>','Hand','-180deg'))+beat(text(508,272,'Nachher'),1300);
  });
  function film(cut) {
    return ()=>text(320,47,'Drei Aufnahmen desselben Sprungs')
      +seq(3,i=>{
        const x=40+i*188;
        return beat(rect(x,79,182,154,faint)+seq(7,k=>rect(x+10+24*k,88,16,14,ink,2)+rect(x+10+24*k,209,16,14,ink,2))
          +text(x+91,169,'8 s',i&&cut?dim:mint,40),i*280)
          +(cut&&i?beat(line(`M${x+24} 111l134 87m0 -87 -134 87`,coral,7),700+i*280):'');
      });
  }
  add('st26-schnitt',film(false),film(true));
  function fraction(full,part,unit) {
    return ()=>[full,part].map((n,i)=>{
      const x=185+i*270;
      return dot(x,126,100,faint)+seq(60,k=>`<g transform="rotate(${6*k} ${x} 126)">${line(`M${x} 39v${k%5?7:15}`,dim,3)}
        ${k<n?beat(line(`M${x} 39v${k%5?7:15}`,i?mint:gold,5),k*17+i*700):''}</g>`)
        +beat(text(x,141,n,i?mint:gold,45),n*17+i*700)
        +text(x,271,unit,cream,29);
    }).join('')+text(320,140,full===60?'+':'',cream,40);
  }
  add('t-stopwatch',null,null,fraction(60,45,'Sekunden'));
  add('h1t-stundenzettel',null,()=>text(320,42,'Eine Stunde hat vier Viertel')
    +seq(4,i=>beat(rect(42+i*140,109,136,82,i===0?mint:faint)
      +text(110+i*140,160,'15 min',i===0?ink:cream,29),i*280))
    +beat(line('M42 217v11H178v-11',mint)+text(110,271,'0,25 h',mint),1230));
  // Ein später überarbeiteter Schritt fällt auf das Standardbild zurück.
  function stamp(q,s) {
    let h=0;
    for(const c of [q.q,s.text,s.board,s.big].join('|'))h=Math.imul(31,h)+c.charCodeAt(0)|0;
    return (h>>>0).toString(36);
  }
  const reviewed={
    't-five-minutes':["wm0mrp","qgrnht","170xc7t"],
    't-palindrome-clock':[null,null,"1k75r5h"],
    't2b-stunde-gleich-minute':[null,null,"8i0q8s"],
    'smlb-sommerzeit-sonntag':[null,null,"qbx1kb"],
    't2b-mittelstrich':[null,null,"cwynbk",null,"9gupka"],
    't-same-digits':[null,"1vh9mhj"],
    't-consecutive-digits':[null,null,null,"107efbx"],
    't2b-alle-ziffern':[null,"11mfzf7","1axnz0z","8xcxzv"],
    't2b-spiegel-digital':["1noop86",null,null,"y8aykw"],
    't-digit-sum-max':[null,null,"fl5s7u"],
    'smlb-grenze-portugal':["1qvy0el","5bvs4i"],
    'smlb-buero-new-york':[null,"wjys7c"],
    'smlb-silvester-sydney':[null,"czsk4m"],
    'smle-flug-mitternacht':[null,null,"alsfue"],
    't-bedtime':["oqq1m0","i7n7zh"],
    'smle-parkschein-uebertrag':["2knetg",null,"12ly67q"],
    't2c-verspaetung':[null,"1bl5o0m"],
    'h4t-nachtzug':[null,"ju4cv"],
    'smlb-flug-hin-rueck':["12r9sgr",null,null,null,"1wb0cej"],
    'a-dritter-j':["1oje7ye","15wu8p6"],
    'a-juni-kette':["18a1avw","rlpw64"],
    't-months-backward':[null,"l0d7c","g88r0c"],
    'a-monate-dreier':["1xgiglb","hp1bxc"],
    't-month-plus':["a8yqo","ztc3o3"],
    'h4t-oktober':["1jdt9vf","17pny8t"],
    't2a-mind-30-tage':[null,"vrxidt"],
    'smlb-zwei-monate-60':[null,"drm2y4","12lvv0r"],
    't2a-fuenf-sonntage':[null,null,null,"7g1ksq","1rav1z6"],
    'smlb-sommerzeit-laenger':[null,"9t2ubw","pl7dyl"],
    't2c-opa-silvester':[null,"g88xug","dv56nf","j7bwhe"],
    't-new-year-age':[null,null,"gdod0q"],
    'h2t-jahrgang-abstand':[null,"177xlyb","1rsuc3a"],
    'h2t-52-wochen':[null,"g56fyu","1xe6ytd"],
    'h2t-drei-kalendertage':[null,null,"173q4dh"],
    'hfa-der-dreissigste':[null,"1s5znyw"],
    'h1t-geburtstag-vorbei':[null,null,"1evb1ob"],
    'h4t-einen-tag-aelter':[null,"x9vaw4"],
    'smlb-kuendigung-monatsende':["1f3hb0y","1jpt49g","1tku7pv"],
    'smlb-datum-folgejahr':[null,"wn0buz"],
    'h1t-lebensjahr':[null,"lg839y","4rs6kd"],
    'h3a-drei-schlaege':[null,null,"29hv4k"],
    't2a-wochenendtage':[null,null,"1ripnpt","wvgb11"],
    'h4t-alter-plus-geburtsjahr':[null,"ojgjf2"],
    'h1t-tausend-wochen':[null,"18d7vmm"],
    'h2t-fuenfter-in-schlange':[null,"wi1nfp","1ju9gmw"],
    'h2t-baby-schnitt':["18gwryr",null,"1oawbjx"],
    'h2t-bruder-damals':[null,null,"q0hgka"],
    'h4t-mutter-doppelt':["10pdis6","170gvj0"],
    'h1t-bruder':[null,"eyzi7h"],
    't-advent-doors':[null,"o193x2"],
    't2a-urlaub-naechte':[null,"ob7flh"],
    'a-buchstabe-e':[null,"1rssm52","prbz9y"],
    'a-jahreszeiten-initialen':[null,"1v2if49"],
    't-cuckoo':["11tceg3"],
    't2a-schaltjahre-400':["1q3o0sb","1ivoq6k","1hjlaxg"],
    'h2t-halbe-stunden':[null,null,"1q4u958"],
    'h2t-sekunden-minuten':[null,"14jp0k"],
    'smlc-pace-kmh':["4wwnra"],
    'smlb-silvester-countdown':[null,null,"nzwmxk"],
    'h3a-vorrat':[null,"5x2kq2"],
    'h3a-ampel-warten':["1mzo7ly",null,"ii93ki"],
    't2c-ampel-gruen':["1nnsja8",null,null,"jt1l6j"],
    'st26-probe':[null,null,"1avzj5b"],
    'st26-countdown':["q6y6rj","3h44j1",null,"1umhatt"],
    'h3a-laufband':[null,"nhkhi2"],
    'h2t-sanduhr':[null,"l9uw9i"],
    'st26-schnitt':["w9g5r9","lcctps"],
    't-stopwatch':[null,null,"1obqavc"],
    'h1t-stundenzettel':[null,"9dgwvc"]
  };
  function draw(q,step,index,steps){
    if(q?.cat!=='Zeit'||q.wechsel||!step?.text||!Number.isInteger(index))return null;
    const frame=plans.get(q.id)?.[index];
    if(!frame||reviewed[q.id]?.[index]!==stamp(q,step))return null;
    const svg=document.createElementNS(ns,'svg');
    for(const [k,v] of Object.entries({xmlns:ns,'class':'sml-zeitplus',viewBox:'0 0 640 300',
      width:'100%',height:'100%','text-anchor':'middle','font-family':'Arial, sans-serif',
      'font-weight':'700','aria-hidden':'true'}))svg.setAttribute(k,v);
    svg.innerHTML=styles+frame();
    return svg;
  }
  root.SMLZeitplus={draw};
})(window);
