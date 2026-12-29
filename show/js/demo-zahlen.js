// Zahlen im Studio · 640 × 300. Die Daten stammen aus den geprüften
// Schrittmodellen (siehe test-zahlen.cjs), nie aus Freitext oder Antwortreihenfolgen.
(function (root) {
  'use strict';
  const cream='#fff8e0', gold='#ffd477', mint='#91eed0', blue='#9ed8ff', ink='#0b3232', track='#295558';
  const motion=`<style>
    @keyframes smlZMove{from{transform:translate(var(--zx,0px),var(--zy,0px))}to{transform:translate(0,0)}}
    @keyframes smlZLight{from{opacity:0}to{opacity:1}}
    @keyframes smlZDraw{from{stroke-dashoffset:var(--zd)}to{stroke-dashoffset:0}}
    @keyframes smlZFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
    @keyframes smlZPour{from{transform:scaleY(0)}to{transform:scaleY(1)}}
    .sml-zahlen .sz-motion{animation:var(--zm) var(--zt) cubic-bezier(.22,.6,.24,1) var(--zs) both}
    .ws-paused .sml-zahlen .sz-motion{animation-play-state:paused}
    .calm .sml-zahlen .sz-motion{animation:none}
    @media(prefers-reduced-motion:reduce){.sml-zahlen .sz-motion{animation:none}}
  </style>`;
  const round=n=>Math.round(n*100)/100;
  const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const label=(x,y,s,c=cream,size=32,w=580)=>{
    const units=[...String(s)].reduce((a,ch)=>a+(/[iIjl1 .,:'|]/.test(ch) ? .42 : /[MW@%]/.test(ch)?1:.69),0);
    const f=round(Math.min(size,w/Math.max(1,units)));
    return `<text x="${round(x)}" y="${round(y+.34*f)}" fill="${c}" font-size="${f}">${esc(s)}</text>`;
  };
  const rect=(x,y,w,h,c,r=5)=>`<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${Math.min(r,w/2,h/2)}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="${c}"/>`;
  const path=(d,c=cream,w=3,attrs='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${attrs}/>`;
  const line=(x,y,u,v,c,w,attrs)=>path('M'+x+' '+y+' L'+u+' '+v,c,w,attrs);
  const css=(type,start,time,more='')=>`class="sz-motion" style="--zm:smlZ${type};--zs:${Math.round(start)}ms;--zt:${Math.round(time)}ms;${more}"`;
  const fade=(start,s)=>`<g ${css('Light',start,300)}>${s}</g>`;
  const move=(start,x,y,s,time=560)=>`<g ${css('Move',start,time,'--zx:'+x+'px;--zy:'+y+'px')}>${s}</g>`;
  const grow=(type,start,time,x,y,s)=>`<g ${css(type,start,time,'transform-origin:'+x+'px '+y+'px')}>${s}</g>`;
  const trace=(start,time,d,c,w=4,length=112)=>path(d,c,w,'stroke-dasharray="'+length+' '+length+'" '+css('Draw',start,time,'--zd:'+length));
  const heading=t=>t?label(320,25,t,cream,29,610):'';

  // Eine gemeinsame Null und derselbe Maßstab. Trennstriche zeigen die Einheiten.
  function bars(t,...rows) {
    const ymax=rows.length, max=Math.max(...rows.map(r=>r[1])), dy=232/ymax;
    const axis=each(5,k=>line(176+k*82,55,176+k*82,286,track,1.8,'stroke-dasharray="3 7"'));
    return heading(t)+axis+rows.map(([name,value,n=1,v,color],k)=>{
      const c=color||(k===ymax-1?gold:mint), y=54+(k+.5)*dy, w=328*value/max;
      const start=450*k, duration=800, h=Math.min(46,dy*.54);
      const bar=rect(176,y-h/2,w,h,c,Math.min(w/n/4,6))+
        each(n-1,j=>line(176+w*(j+1)/n,y-h/2,176+w*(j+1)/n,y+h/2,ink,2.4));
      return label(86,y,name,cream,27,158)+rect(176,y-h/2,328,h,track)+
        grow('Fill',start,duration,176,y,bar)+
        fade(start+duration*.75,label(572,y,v??String(value).replace('.',','),c,31,116));
    }).join('');
  }

  // Erst entsteht das Ganze, dann werden seine Anteile der Reihe nach
  // eingefärbt. Rechts zeigt jede Skala denselben Nenner wie der Ring.
  function split(t,...rows) {
    const total=rows.reduce((s,r)=>s+r[1],0), dy=222/rows.length;
    const R=84, full=2*Math.PI*R, cx=141, cy=166;
    let offset=0;
    const disk=`<circle cx="${cx}" cy="${cy}" r="${R}" stroke="${track}" stroke-width="45" fill="none"/>`;
    return heading(t)+disk+rows.map(([name,value,n=1,color],i)=>{
      const f=value/total, c=color||[mint,gold,blue][i], y=55+(i+.5)*dy;
      const start=offset*1100, duration=300+f*680;
      const at=offset*360-90, arc=f*full;
      const segment=`<g transform="rotate(${at} ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${c}" stroke-width="45" stroke-dasharray="${arc} ${full}" ${css('Draw',start,duration,'--zd:'+arc)}/></g>`;
      const cuts=each(n,j=>'<g transform="rotate('+(at+360*j*f/n)+' '+cx+' '+cy+')">'+line(cx+61,cy,cx+107,cy,ink,2.6)+'</g>');
      offset+=f;
      const meter=rect(286,y+12,310*f,15,c,2)+each(n-1,j=>line(286+(j+1)*310*f/n,y+12,286+(j+1)*310*f/n,y+27,ink,2));
      return segment+cuts+fade(start,label(441,y-13,name,c,29,345))+
        rect(286,y+12,310,15,track,2)+grow('Fill',start,duration,286,y,meter);
    }).join('');
  }

  // In der Folge sind die Abstände der Stationen absichtlich gleich.
  // Nur der beschriftete Pfeil gibt an, was mit dem Wert geschieht.
  function walk(t,values,operations) {
    const n=values.length, dx=Math.min(255,590/n), x0=320-(n-1)*dx/2, ms=Math.min(760,2050/n);
    return heading(t)+values.map((v,k)=>{
      const x=x0+k*dx,start=ms*k,end=k===n-1,w=Math.min(174,dx-8);
      let body=fade(start,move(start,0,15,rect(x-w/2,169,w,67,end?gold:track,16)+label(x,202,v,end?ink:cream,36,w-8)));
      if(!end)body+=fade(start+100,label(x+dx/2,84,operations[k],mint,31,dx-6))+
        trace(start+110,ms,'M'+x+' 156 q'+dx/2+' -87 '+dx+' 0',mint,4,dx+85)+
        fade(start+ms,path('M'+(x+dx-14)+' 151 l14 5 -1 -15',mint,4));
      return body;
    }).join('');
  }

  function pairs(t,input,output) {
    const n=input.length,dx=Math.min(224,608/n);
    return heading(t)+input.map((v,k)=>{
      const x=320+(k-(n-1)/2)*dx, start=k*1350/n;
      return label(x,82,v,cream,35,dx-7)+trace(start,450,'M'+x+' 116v57l-9 -10m9 10 9 -10',mint,4)+
        fade(start+335,move(start+335,0,-36,rect(x-dx/2+3,196,dx-6,64,track,9)+label(x,228,output[k],gold,34,dx-11)));
    }).join('');
  }

  function grid(t,cols,rows,colors,foot,square) {
    const height=foot?185:224,dy=Math.min(80,height/rows),dx=Math.min(80,592/cols,square||cols===rows?dy:90);
    const r=Math.min(dx,dy)*.37;
    return heading(t)+colors.map((c,j)=>{
      const x=320+(j%cols-(cols-1)/2)*dx,y=52+height/2+(Math.floor(j/cols)-(rows-1)/2)*dy;
      const ms=j*1450/colors.length;
      return fade(ms,move(ms,0,-dy*.45,dot(x,y,r,c)+dot(x-r*.26,y-r*.27,r*.17,cream)));
    }).join('')+fade(1250,label(320,270,foot,gold,27));
  }

  // 35 identische Stunden. Die oberen zehn wandern zu Samstag und Sonntag.
  function week(i) {
    const days=['Mo','Di','Mi','Do','Fr','Sa','So'];
    const x=k=>74+k*82, y=j=>243-26*j;
    return heading(i===2?'Auf sieben Tage verteilt':'Arbeitszeit in Stunden')+
      days.map((d,k)=>label(x(k),278,d,k>4?gold:cream,24)+
        each(7,j=>rect(x(k)-30,y(j)-10,60,21,track,3))).join('')+
      each(35,n=>{
        const day=Math.floor(n/7),hour=n%7,extra=hour>=5,dest=i===2&&extra;
        const X=x(dest?hour:day),Y=y(dest?day:hour);
        const tile=rect(X-30,Y-10,60,21,extra?gold:mint,3);
        return dest?move(370+day*170+(hour-5)*100,x(day)-X,y(hour)-Y,tile,770):
          i===2?tile:fade(n*36,tile);
      })+(i===2?fade(1930,line(32,124,608,124,cream,2,'stroke-dasharray="6 6"')):'');
  }

  // Die Beträge behalten ihre Identität, während sie den Besitzer wechseln.
  function cash(i) {
    const send=[0,2,1,1][i], left=5-send;
    let scene=heading(i===0?'Beispiel vor der Übergabe':send===2?'Versuch mit 20 €':'Übergabe von 10 €');
    for(let k=0;k<2;k++){
      const y=100+k*126;
      scene+=label(65,y,k?'Ben':'Anna',cream,28,119)+line(138,y+38,509,y+38,track,4)+
        fade(send?1450:200,label(571,y,10*(k?8-left:left)+' €',mint,31,104));
    }
    return scene+each(8,k=>{
      const from=k>=5?1:0, col=from?k-5:k, giving=!from&&k>=left;
      const x=171+75*(giving?3+k-left:col), y=100+126*(giving||from?1:0);
      const note=rect(x-34,y-24,68,48,giving?gold:mint,6)+
        path('M'+(x-28)+' '+(y-16)+'h56v32h-56z',ink,1.3)+label(x,y,'10',ink,25,48);
      return giving?move(510+(4-k)*205,(col-(3+k-left))*75,-126,note,705):note;
    });
  }

  function fluid(i,apple) {
    const n=apple?4:5,h=206/n;
    const colors=apple?(i?[gold,blue,mint,mint]:[gold,gold,blue,blue]):[mint,gold,gold,gold,gold];
    const parts=apple?(i?['Saft','Wasser','nachgefüllt','']:['Saft','','Wasser','']):
      [i>=2?'200 ml Sirup':'1 Teil Sirup','','',i>=2?'800 ml Wasser':'4 Teile Wasser',''];
    return heading(apple?(i?'Nach dem Auffüllen':'Vor dem Trinken'):i?'1 Liter':'Mischung')+
      each(n,k=>{
        const y=261-(k+1)*h;
        return grow('Pour',320*k,450,125,y+h,rect(125,y,187,h,colors[k],0))+
          line(125,y,310,y,ink,2);
      })+path('M121 48v217h195V48',cream,4)+path('M135 65v182',cream,3,'opacity=".5"')+
      parts.map((name,k)=>{
        if(!name)return '';
        const group=apple?(i?(k===2?2:1):2):(k===0?1:4);
        const low=261-h*(apple?k:k===3?1:k), high=low-group*h, mid=(low+high)/2;
        return fade((apple?k:k===3?1:k)*320+285,path('M328 '+(low-4)+'h12V'+(high+4)+'h-12',colors[k],3)+
          label(483,mid,name,colors[k],30,250));
      }).join('');
  }

  function tiles(i) {
    const pitch=i?22:47,x0=320-pitch*5,y0=i?55:134;
    const rowCount=i?10:1;
    return line(x0,y0-14,x0+pitch*10,y0-14,cream,2)+label(320,y0-33,'1 m',cream,26)+
      each(rowCount*10,j=>{
        const col=j%10,row=Math.floor(j/10),x=x0+pitch*col+1,y=y0+pitch*row+1;
        const start=i?row*155+col*13:j*112;
        return fade(start,move(start,0,-pitch*.65,rect(x,y,pitch-2,pitch-2,row?mint:gold,2)));
      })+(i?fade(1250,line(199,55,199,275,cream,2)+label(144,164,'1 m')+
        label(521,164,i===2?'100 Fliesen':'10 Reihen',gold,27,163)):label(320,227,'10 cm je Fliese',gold));
  }

  function pond(i) {
    const a=i===0?1:i===1 ? .25 : .5, b=i===0?.5:i===1?.5:1;
    const captions=[['48 Tage','? Tage'],['heute','morgen'],['Tag 47','Tag 48'],['Tag 47','Tag 48']][i];
    return each(2,k=>{
      const x=32+k*321, p=k?b:a;
      return label(x+128,32,captions[k],k?gold:cream,31)+rect(x,68,256,180,'#22576a',6)+
        grow('Fill',k?795:0,690,x,68,rect(x,68,256*p,180,mint,4))+
        each(6*8*p,j=>{
          const u=x+16+32*(j%(8*p)),v=83+30*Math.floor(j/(8*p));
          const leaf='<g transform="translate('+u+' '+v+') rotate('+(j*137%360)+')"><path d="M0 0L-3 -12A12.37 12.37 0 1 0 3 -12Z" fill="#28725d"/><path d="M0 0L5 6M0 0L-6 4" stroke="#9be1bb" stroke-width="1.5"/></g>';
          return fade((k?920:100)+(j%(8*p))*75,leaf);
        });
    })+(i?trace(600,280,'M298 155h44l-9 -9m9 9 -9 9',cream):'');
  }

  function drinks(i) {
    const n=i===2?5:1, scale=n===1?1.95:1;
    return heading(i===0?'Und wer gibt die Runde aus?':i===1?'Alle fünf trinken mit':'Jede Reihe ist eine Runde')+
      each(n*5,j=>{
        const a=j%5,b=Math.floor(j/5),x=320+(a-2)*56*scale,y=160+(b-(n-1)/2)*46;
        const c=a===b?gold:mint;
        const cup='<g transform="translate('+x+' '+y+') scale('+scale+')">'+
          path('M-16 -18L-12 17H12L16 -18Z',cream,2)+
          (a===b&&!i?label(0,0,'?',gold,24):
            grow('Pour',j*68,370,0,14,'<path d="M-12 -9H12L10 14H-10Z" fill="'+c+'"/>'))+'</g>';
        return fade(j*50,cup);
      });
  }

  function stairs(i) {
    const n=i<2?2:5,dx=n===2?173:92,dy=n===2?78:39;
    return each(n+1,k=>{
      const x=320+(k-n/2)*dx, y=249-k*dy;
      return fade(k*325,dot(x,y,17,k===n?gold:mint)+label(x,y,k+1,ink,22))+
        (k<n?trace(k*325,380,'M'+(x+18)+' '+y+('h'+(dx-36)/20+'v-'+dy/20).repeat(20),cream,2,dx+dy)+
          (i?fade(k*325+340,label(x+dx/2,y+24,'+20',gold,24,76)):''):'');
    })+label(132,37,'Stockwerke',cream,26,183);
  }

  function flip(i) {
    return each(3,k=>{
      const x=130+190*k,a=String(k+1),b=String(k+3),dt=200+k*400;
      return label(x-25,66,a,mint,48)+label(x+25,66,b,gold,48)+
        (i===1&&k===2?label(x,228,'?',cream,48):
          trace(dt,640,'M'+(x-25)+' 99 l50 94',mint,2)+trace(dt,640,'M'+(x+25)+' 99 l-50 94',gold,2)+
          move(dt,-50,-162,label(x+25,228,a,mint,48),730)+move(dt,50,-162,label(x-25,228,b,gold,48),730));
    });
  }

  function fence(i) {
    // Vier Eckpfähle sind je ein Pfahl, auch wenn dort zwei Zäune enden.
    return each(4,k=>{
      const group='<g transform="rotate('+(90*k)+' 320 151)">';
      return group+trace(340*k,440,'M230 47h180',mint,6,180)+
        each(4,j=>fade(k*340+j*85,dot(216+52*j,47,14,ink)+dot(216+52*j,47,11,j?mint:gold)))+'</g>';
    })+fade(1330,label(320,125,'4 Ecken',gold,30,170)+label(320,172,i?'12 weitere':'je 5 Pfähle',cream,26,170)+
      (i?'':label(320,201,'pro Seite',cream,22,157)));
  }

  function team(i) {
    const xa=[70,160,250,480,570], sizes=[190,180,170,160,150];

    return label(154,22,i?'A  ·  185 cm':'A  ·  180 cm',mint,26,265)+
      label(491,22,i===2?'B  ·  160 cm':'B  ·  155 cm',blue,26,265)+
      sizes.map((h,k)=>{
        const x=k===2?[250,320,390][i]:xa[k],y=250-h,c=k===2?gold:k<2?mint:blue;
        const person=dot(x,y+15,15,c)+rect(x-25,y+34,50,h-112,c,11)+
          rect(x-22,164,20,86,c,8)+rect(x+2,164,20,86,c,8)+label(x,274,h,c,22,66);
        return k===2&&i ? move(240,-70,0,person,840) : person;
      }).join('')+
      fade(1130,line(22,250-(i?185:180),i?206:294,250-(i?185:180),cream,2.4,'stroke-dasharray="7 6"')+
        line(i===2?348:436,250-(i===2?160:155),617,250-(i===2?160:155),cream,2.4,'stroke-dasharray="7 6"'))+
      (i===1?label(320,24,'→',gold,37):'');
  }

  function odd(i) {
    if(i!==1)return null;
    return heading('27 Paare und ein Rest')+
      each(27,k=>{
        const x=45+61*(k%9),y=93+74*Math.floor(k/9);
        return fade(k*48,rect(x-22,y-30,44,60,track,18)+dot(x,y-13,10,mint)+move(k*48,25,0,dot(x,y+13,10,blue)));
      })+fade(1500,dot(597,167,15,gold));
  }

  function choir(i) {
    const count=4;
    return heading(i?'Ein Viertel des Chors':'Die kleinste passende Gruppe')+
      each(count,k=>{
        const x=125+130*k,c=k?mint:gold;
        return fade(280*k,move(280*k,0,17,dot(x,109,27,c)+rect(x-40,142,80,74,c,28)+label(x,180,k?'F':'M',ink,34)));
      })+(i?fade(1060,rect(60,239,130,16,gold)+rect(193,239,387,16,mint)):'');
  }

  // Jede Zeile folgt der Reihenfolge von explain/<id>.json.
  const scenes={
    "age-half":[["bar","Bleibt es bei der Hälfte?",["Lisa",8,2],["Bruder",4],["Lisa",20,2],["Bruder?",10,1,"10?"]],["bar","Alter heute",["Lisa",8,2],["Bruder",4]],["bar","Ein Jahr später",["Lisa",9,9],["Bruder",5,5]],["bar","Abstand bleibt vier Jahre",["Lisa",20,5],["Bruder",16,4]]],
    "alpha-numbers":[null,["pairs","Die ersten fünf Zahlwörter",["8","3","1","5","9"],["acht","drei","eins","fünf","neun"]],["pairs","Nur der erste Buchstabe",["8","3","1","5","9","6","7","4","10"],["a","d","e","f","n","s","s","v","z"]],["pairs","Gleicher Anfang? Nächster Buchstabe",["sechs","sieben","zehn","zwei"],["se","si","ze","zw"]],["pairs","Am Ende des Alphabets",["vier","zehn","zwei"],["4","10","2"]]],
    "bat-ball":[["bar","Erster Versuch in Cent",["Schläger?",100,10],["Ball?",10],["Abstand",90,9]],["bar","Erster Versuch in Cent",["Schläger",100,10],["Ball",10]],["split","110 Cent aufgeteilt",["Ball 5",5],["ebenso 5",5],["mehr 100",100]],["bar","Probe in Cent",["Schläger",105],["Ball",5]]],
    "book-digits":[["pairs","Stellen pro Seitenzahl",["1–9","10–99","ab 100"],["1","2","3"]],null,["bar","Gedruckte Ziffern",["1–9",9],["10–99",180,10],["zusammen",189]],null],
    "fib":[["walk","Wie groß ist jeder Sprung?",["1","1","2","3","5","8"],["+0","+1","+1","+2","+3"]],["pairs","",["1+1","1+2","2+3","3+5"],["2","3","5","8"]],["pairs","",["2+3","3+5","5+8"],["5","8","13"]]],
    "h1z-broetchen-auto":[["bar","Preisanstieg in Prozent",["Auto ≈",1.67],["Brötchen",20]],["bar","Je 100 € steigt der Preis um …",["Auto",1.6666666666666667,1,"≈ 1,67 €"],["Brötchen",20,10,"20 €"]]],
    "h1z-buchblaetter":[null,["pairs","Je zwei Seiten pro Blatt",["1–2","3–4","5–6"],["Blatt 1","Blatt 2","Blatt 3"]],["pairs","Die letzten Blätter",["295–296","297–298","299–300"],["148","149","150"]]],
    "h1z-butter-achtel":[["split","Ein Kilo in Achteln",["125 g",1],["übrige sieben",7,7]],["split","Ein Stück mit 250 g",["125 g",1],["125 g",1]]],
    "h1z-cent-millionaer":[["pairs","Zwei Stellen nach links",["100 ct","200 ct","500 ct"],["1 €","2 €","5 €"]],null],
    "h1z-cent-verdoppeln":[["bar","Cent in den ersten Tagen",["Tag 1",1],["Tag 2",2,2],["Tag 3",4,4]],["bar","In Millionen Euro",["sofort",1],["Tag 30",5.36870912,1,"≈ 5,37"],["alle Tage",10.73741823,1,"≈ 10,74"]]],
    "h1z-chefgehalt":[["bar","9 kleine und 1 großes Gehalt",["9 zusammen",27000,9],["Chefin",30000],["verteilt",57000,10]],["bar","Monatslohn in Euro",["Angestellte",3000],["Mittelwert",5700],["Chefin",30000]]],
    "h1z-fahrradschloss":[null,["pairs","Die Null zählt schon mit",["000","001","002","…","998","999"],["1","2","3","…","999","1000"]]],
    "h1z-gehalt-prozent":[["bar","Erhöhung in Euro",["1 %",30],["3 %",90,3]],["bar","Erhöhung in Euro",["3 %",90,9],["Festbetrag",100,10]]],
    "h1z-geldstapel":[["walk","Euro → Scheine → Bündel",["1 Mio.","10.000","100"],[":100",":100"]],["split","100 cm",["zehnmal 10 cm",10,10]]],
    "h1z-halbe-million":[null,["split","Eine Million in zwei Hälften",["500.000",5,5,"#ffd477"],["500.000",5,5,"#91eed0"]],null],
    "h1z-halbes-prozent":[null,["bar","Anteil in Prozent",["Hälfte",50],["Gebühr",0.5]],["bar","Betrag in Euro",["1 %",2,2],["½ %",1]]],
    "h1z-herzschlag":[["split","1440 Minuten",["24 Stunden zu je 60 Minuten",24,24]],["pairs","Schläge pro Minute × Minuten",["70×1000","70×400","70×40"],["70.000","28.000","2800"]],["bar","Schläge bei gleichem Puls",["1 Stunde",4200],["24 Stunden",100800,24,"100.800"]]],
    "h1z-jeder-dritte":[["bar","Ja-Stimmen in Prozent",["Fünftel",20],["Viertel",25],["30 Prozent",30],["Drittel ≈",33.33]],["bar","Bei je 30 Stimmen",["30 %",9,9],["⅓",10,10]]],
    "h1z-kaffee-jahr":[["pairs","Jeden Tag ein Kaffee",["1 Tag","7 Tage","365 Tage"],["5 €","35 €","1825 €"]],["bar","In Euro",["30 Tage",150],["12 × 30 Tage",1800,12],["365 Tage",1825]]],
    "h1z-preis-mitte":[["walk","Ab 10 € sind die Wege ungleich",["10","50","100"],["+40","+50"]],["split","Abstand von 90 €",["45 €",1],["45 €",1]],null],
    "h1z-prozent-tausch":[["bar","Anteile in Euro",["50 €",50,5],["20 % davon",10],["20 €",20,2],["50 % davon",10]],["bar","Beide Anteile in Euro",["⅕ von 50",10,5],["½ von 20",10,5]]],
    "h1z-schorle":[["split","Vor dem Trinken",["Saft",2,2],["Wasser",2,2]],["split","Nach dem Auffüllen",["Saft",1],["Wasser",1],["neu dazu",2,2]]],
    "h1z-socken":[["grid","Sechs Paare",6,2,["#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477"],"Je zwei gehören zusammen",false],null],
    "h1z-tageskarte":[["bar","Preis in Euro",["1 Fahrt",3],["Tageskarte",8]],["bar","Preis in Euro",["2 Fahrten",6,2],["Tageskarte",8]],["bar","Preis in Euro",["3 Fahrten",9,3],["Tageskarte",8]]],
    "h1z-trinkgeld":[["split","Was ist mit dem Trinkgeld?",["Kaffee 7,20 €",18,18,"#ffd477"],["Rest 2,80 €?",7,7,"#91eed0"]],["split","Dein Zehner",["Café 7,20",7.2],["Extra 0,80",0.8],["Rest 2",2]]],
    "h1z-zweihundert-prozent":[null,["bar","Preis und Aufschlag in Euro",["alter Preis",10],["Aufschlag",20,2]],["split","Neuer Preis",["alt 10 €",10],["zusätzlich 20 €",20,2]]],
    "h1z-zweite-hose":[null,["split","Zwei gleich teure Hosen",["erste",2,2],["zweite ½",1],["gespart ½",1]]],
    "h2z-app-nutzer":[["walk","Addieren als Versuch",["0","2","4","6"],["+2","+2","+2"]],["bar","Nutzerzahl im Vergleich",["heute",1],["Jahr 1",2,2],["Jahr 2",4,4],["Jahr 3",8,8]],["walk","Drei Verdopplungen",["1","2","4","8"],["×2","×2","×2"]]],
    "h2z-erbe":[["split","Sechs gleiche Teile",["Anna",3,3],["Rest",3,3]],["split","Ein Drittel vom Rest",["Anna",3,3],["Ben",1],["Rest",2,2]],["split","Das ganze Erbe",["Anna",3,3],["Ben",1],["Cem",2,2]]],
    "h2z-gaeste-gegangen":[["split","Drei gleiche Gruppen",["gegangen",1],["noch da 20",2,2]],["split","Je zehn Gäste",["gegangen 10",1],["noch da 20",2,2]],["split","Drei Gruppen zu je zehn",["10 weg",1,1,"#91eed0"],["20 da",2,2,"#ffd477"]]],
    "h2z-gewinn-hebel":[["split","Einnahmen vorher",["Kosten 9000 €",9],["Gewinn 1000 €",1]],["split","Einnahmen nachher",["Kosten 9000 €",9],["Gewinn 2000 €",2,2]],["bar","Gewinn in Euro",["vorher",1000],["nachher",2000,2]]],
    "h2z-halbe-belegschaft":[["split","Lohnsumme vorher",["1000 €",1],["1000 €",1]],["split","Lohnsumme nachher",["1000 €",10],["+100 €",1],["1000 €",10]],["split","Bezugsgröße 2000 €",["100 €",1],["1900 €",19,19]]],
    "h2z-konto-gebuehr":[["walk","Ohne die Gebühr",["10","20","40","80"],["×2","×2","×2"]],["bar","Jeden Monat in Euro",["Anfang",10],["verdoppelt",20,2],["nach Gebühr",10]],["walk","Nach jedem Monat wieder bei 10 €",["10","20","10","20","10"],["×2","−10","×2","−10"]]],
    "h2z-kosten-250":[["bar","Kosten in Millionen Euro",["Plan",20,2],["Endpreis",50,5]],["split","250 % der Plansumme",["Plan 100 %",2,2],["mehr 150 %",3,3]]],
    "h2z-lohn-miete":[["split","Lohn vorher",["Miete 1000 €",1],["übrig 2000 €",2,2]],["bar","Je zehn Teile plus ein Teil",["Lohn",3300,11],["Miete",1100,11]],["bar","Nach Abzug der Miete in Euro",["vorher",2000,10],["nachher",2200,11]]],
    "h2z-papierstapel":[["walk","Alle zwei Schritte vervierfacht",["1","4","16","64","256","1024"],["×4","×4","×4","×4","×4"]],["walk","Zweimal zehn Verdopplungen",["1","1024","2²⁰"],["×1024","×1024"]],["pairs","Je zehn Blätter ein Millimeter",["10","10.000","≈1.050.000"],["1 mm","1 m","≈105 m"]]],
    "h2z-puenktlich":[["bar","Pünktlich je 100 Züge",["früher",95,19],["heute",90,18]],["bar","Unpünktlich von 100 Zügen",["früher",5],["heute",10,2]],["bar","Verspätet je 100 Züge",["früher",5,5],["heute",10,10]]],
    "h2z-rabatt-steuer":[["bar","Erst Rabatt, dann Steuer",["Start",100],["Rabattpreis",90],["mit Steuer",108]],["bar","Erst Steuer, dann Rabatt",["Start",100],["mit Steuer",120],["Rabattpreis",108]],null],
    "h2z-schlussverkauf":[["split","Preis vor dem Rabatt",["Rabatt 10 €",1],["vier weitere Teile",4,4]],["bar","Euro",["Rabatt",10],["Preis vorher",50,5]],["split","Preis vorher 50 €",["Rabatt 10 €",1],["bezahlt 40 €",4,4]]],
    "h2z-stimmen-vorsprung":[["split","Anteile der Stimmen",["55 % Ja",11,11,"#ffd477"],["45 % Nein",9,9,"#91eed0"]],["grid","Nur 20 Menschen",10,2,["#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"Ein Punkt entspricht 5 %",false],["bar","Stimmen",["Nein",9,9],["Ja",11,11]]],
    "h2z-tanzpaare":[null,null,["split","30 Paare auf zehn Männer verteilt",["im Schnitt je drei",10,10]],null],
    "h2z-taxi":[["split","5 Kilometer",["Start 4 €",4],["Strecke 10 €",10,5]],["split","10 Kilometer",["Start 4 €",4],["Strecke 20 €",20,10]],["bar","Preis in Euro",["2 × 5 km",28,2],["1 × 10 km",24]]],
    "h2z-umsatz-mitte":[["walk","Gleiche Zuschläge als Versuch",["100","250","400"],["+150","+150"]],["bar","Zwei verschiedene Faktoren",["Start",100],["Jahr 1",250],["Jahr 2",400]],["bar","Jeweils verdoppelt",["Start",100],["Jahr 1",200,2],["Jahr 2",400,4]]],
    "h2z-verdopplungszeit":[["walk","Jedes Jahr vom neuen Wert",["100","110","121"],["+10","+11"]],["bar","Wert in Euro",["Start",100],["Jahr 1",110],["Jahr 2",121],["Jahr 3",133.1]],["bar","Wert in Euro",["Start",100],["Ziel",200,2],["Jahr 8 ≈",214.36]]],
    "h2z-wahlbeteiligung":[["split","100 Wahlberechtigte",["60 wählen",60,6],["40 fehlen",40,4]],["split","60 Stimmen",["Siegerin 24",24,4],["sonstige 36",36,6]],["split","Alle Wahlberechtigten",["24 für sie",24],["36 übrige",36],["40 fehlen",40]]],
    "h2z-zahnbuerste":[null,["bar","An der Kasse in Prozent",["Laden A",100,2],["Laden B",50]]],
    "h2z-zehn-euro":[null,["walk","Abstand zum Start",["−10","0","+10"],["10 €","10 €"]]],
    "h3a-bis-zum-sohn":[null,["pairs","Nach jeder Geburt",["Junge","Mädchen"],["Stopp","weiter"]],["split","Bei jeder Geburt dieselbe Chance",["Junge 50 %",1,1,"#ffd477"],["Mädchen 50 %",1,1,"#91eed0"]]],
    "h3a-fuenf-reifen":[null,["split","80 000 Reifen-Kilometer",["vier Reifen zu je 20 000 km",4,4]],["split","80 000 Reifen-Kilometer",["fünf Reifen zu je 16 000 km",5,5]]],
    "h3a-inflation":[["bar","Der Zuwachs bleibt positiv",["vorher",8,8,"+8 %"],["jetzt",4,4,"+4 %"]],["bar","Preisanstieg in Prozent",["zuvor",8,2],["jetzt",4]]],
    "h3a-quadratmeter-reihe":[["pairs","An der Kante entlang",["1 cm","10 cm","100 cm"],["1","10","100"]],["grid","10 × 10 Blöcke",10,10,["#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"Je Block 100 kleine Quadrate",false],["pairs","Reihen am Stück",["1 Reihe","10 Reihen","100 Reihen"],["1 m","10 m","100 m"]]],
    "h3a-schnitt-bis-hundert":[["pairs","Von außen zur Mitte",["1+100","2+99","3+98"],["101","101","101"]],["walk","Gleicher Abstand zur Mitte",["1","50,5","100"],["+49,5","+49,5"]],null],
    "h4z-bis-zu":[["bar","Möglicher Rabatt in Prozent",["Beispiel",10],["Höchstwert",50,5]]],
    "h4z-bonuspunkte":[["split","Einkaufswert 9,99 €",["9 volle Euro",9,9],["99 Cent",0.99]],null],
    "h4z-fettfrei":[["split","Das Ganze sind 100 %",["90 % fettfrei",9,9,"#ffd477"],["Rest?",1,1,"#91eed0"]],["bar","Fett im Joghurt in Prozent",["Vollmilch ≈",3.5],["Werbung",10]]],
    "h4z-liter-milliliter":[null,["bar","Milliliter",["Flasche A",300,6],["Flasche B",250,5]]],
    "h4z-lohn-minute":[["bar","Verdienst in Euro",["10 Minuten",10],["60 Minuten",60,6]],["bar","Euro je Stunde",["Stundenjob",50,5],["Minutenjob",60,6]]],
    "h4z-milliarde":[["pairs","Drei weitere Nullen",["1×","10×","100×","1000×"],["10⁶","10⁷","10⁸","10⁹"]],["bar","Gezählt in Millionen",["Milliarde",1000,10],["1000 Mio.",1000,10]]],
    "h4z-rabatt-schwelle":[["split","50 € erreicht",["Einkauf 49 €",49],["extra 1 €",1]],["split","Vom Einkauf abgezogen",["zahlbar 40 €",4,4],["Rabatt 10 €",1]]],
    "h4z-raten-guenstiger":[["bar","Betrag in Euro",["1 Rate",99],["10 Raten",990,10]],["bar","Betrag in Euro",["bar",999],["10 Raten",990,10]]],
    "h4z-schein-wechseln":[null,["bar","Gleiche Summe in Euro",["vorher",100],["nachher",100,10]]],
    "h4z-stimmt-so":[["split","Der Zwanziger",["Rechnung 17,50",17.5],["Extra 2,50",2.5]]],
    "h4z-tassenpfand":[null,["split","7 Euro an der Kasse",["Wein 4 €",4],["zurück 3 €",3]]],
    "h4z-taxi-bus":[null,["bar","Alle vier zusammen in Euro",["Bus",24,4],["Taxi",20]]],
    "h4z-tombola":[["pairs","Preis der fünf Lose",["1","2","3","4","5"],["2 €","2 €","2 €","2 €","2 €"]],["bar","Euro",["5 Lose",10,5],["Gewinn",10]]],
    "h5z-besucher-minus":[["pairs","Bei 100 im Vorjahr",["+150 %","auf 300 %","−90 %"],["250","300","10"]],["walk","Bei null ist Schluss",["100","0","−50?"],["−100","−50"]]],
    "h5z-bier-schnaps":[["split","500 ml Bier",["Alkohol 25 ml",25],["Rest 475 ml",475]],["bar","Reiner Alkohol in Millilitern",["Bier",25],["Schnaps",16]]],
    "h5z-eiskugel":[["split","Welcher Preis zählt als Basis?",["vorher 2 €",4,4,"#ffd477"],["plus 0,50 €",1,1,"#91eed0"]],["split","Eine Kugel für 2,50 €",["alter Preis 2 €",4,4],["mehr 0,50 €",1]]],
    "h5z-klassengroesse":[["grid","Wer gibt welche Antwort?",10,4,["#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477"],"10 sagen „10“, 30 sagen „30“",false],["split","Wer antwortet?",["10 Kinder",10],["30 Kinder",30,3]],["bar","Summe der Antworten",["klein",100],["groß",900,9]]],
    "h5z-mwst-erlassen":[["split","Bruttopreis",["netto 100 €",100],["Steuer 19 €",19]],["split","Laden B",["zu zahlen 100 €",100],["erlassen 19 €",19]],["bar","Ersparnis in Euro",["Laden B",19],["Laden A",22.61]]],
    "h5z-rabattkarte":[null,["split","200 Euro insgesamt",["Karte 100 €",1],["Fahrten 100 €",1]],null],
    "h5z-sparkonto-inflation":[["walk","Guthaben in Euro",["1000","1020"],["+20"]],["bar","Zuwachs in Euro",["Zinsen",20],["Mehrkosten",40,2]]],
    "h5z-tanken-betrag":[["bar","Preis pro Liter in Cent",["Woche 1",150,3],["Woche 2",200,4]],["bar","Liter für je 60 €",["Woche 1",40,4],["Woche 2",30,3]],["bar","Euro für je 40 Liter",["Woche 1",60,3],["Woche 2",80,4]]],
    "h5z-tempo-verdoppeln":[null,["bar","Fahrzeit in Minuten",["30 km/h",120,2],["60 km/h",60]],null],
    "h5z-zins-monatlich":[["split","100 € bei einmal 12 %",["Start 100 €",25,25,"#ffd477"],["Zins 12 €",3,3,"#91eed0"]],["bar","Jahresertrag in Prozent",["einmal",12],["monatlich ≈",12.68]]],
    "h6-risiko-halbiert":[["bar","Erwartete Fälle je 1000",["ohne",2,2],["mit",1]],null,["grid","Ein Fall weniger im Mittel",10,1,["#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"10 Gruppen zu je 100 Menschen",false]],
    "h6-vier-kinder":[null,null,["split","16 Reihenfolgen",["3 zu 1",8,8],["2 zu 2",6,6],["4 zu 0",2,2]]],
    "hfa-zehn-haende":[["grid","Zwei Hände pro Mensch",5,2,["#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"Je fünf Finger",false],["bar","Finger an zehn Händen",["5 Hände",25,5],["10 Hände",50,10]]],
    "lily":[null,null,null,["walk","Vom vollen Teich zurück",["48","47"],["−1 Tag"]]],
    "look-say":[["pairs","",["1"],["11"]],["pairs","",["2","1"],["12","11"]],["pairs","",["1","2","11"],["11","12","21"]],["pairs","",["111","22","1"],["31","22","11"]]],
    "m2b-gepaeck-schnitt":[null,["split","40 Personen",["10 Erwachsene",1,1,"#ffd477"],["30 Kinder",3,3,"#91eed0"]],["bar","Gepäck in kg",["Erwachsene",80,8,"80","#ffd477"],["Kinder",120,12,"120","#91eed0"]],["grid","200 kg gleich verteilt",10,4,["#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"Jeder Punkt trägt 5 kg",false],["bar","Pro Person in kg",["Kinder",4,4],["alle",5,5],["Erwachsene",8,8]]],
    "matrix":[["pairs","Verdoppeln als Probe",["2×2","4×2","3×2","9×2"],["4","8","6≠9","18≠27"]],["pairs","",["3¹","3²","3³"],["3","9","27"]],["pairs","",["4¹","4²","4³"],["4","16","64"]]],
    "no-e":[["walk","Sprünge",["5","8","12","20","25"],["+3","+4","+8","+5"]],null,null,null],
    "ones-100":[["pairs","Ein und dieselbe Ziffer",["100","10","1"],["H","Z","E"]],["pairs","Die Einerstelle bleibt",["1","11","21","31","41","51","61","71","81","91"],["1","1","1","1","1","1","1","1","1","1"]],["pairs","Die Zehnerstelle bleibt",["10","11","12","13","14","15","16","17","18","19"],["1","1","1","1","1","1","1","1","1","1"]],["bar","So oft steht dort eine 1",["Einer",10,10],["Zehner",10,10],["Hunderter",1]]],
    "pills":[["walk","Die erste nimmst du sofort",["1.","2.","3."],["30′","30′"]],null,null],
    "seq-pronic":[["walk","",["2","6","12","20","30"],["+4","+6","+8","+10"]],["walk","",["2","6","12","20","30","?"],["+4","+6","+8","+10","+12"]],["walk","",["2","6","12","20","30","42"],["+4","+6","+8","+10","+12"]],["pairs","",["1×2","2×3","3×4","4×5","5×6","6×7"],["2","6","12","20","30","42"]]],
    "smlc-brezel-angebot":[["walk","Der normale Einzelpreis",["1,20 €","2,40 €","3,60 €"],["+1,20","+1,20"]],["bar","Euro für drei Brezeln",["einzeln",3.6,3],["Angebot",3.6]]],
    "smlc-doppelt-halber-preis":[["split","Der alte Preis",["neuer Preis",1,1,"#ffd477"],["gespart",1,1,"#91eed0"]],["bar","Beispiel mit 1 kg und 2 kg",["alt",1,1,"1 kg"],["neu",2,2,"2 kg"]],["split","Kosten je Gramm",["neuer Preis",1,1,"#ffd477"],["gespart",3,3,"#91eed0"]]],
    "smlc-dreizehn-gehaelter":[["grid","Job A: 12 Monatslöhne",6,2,["#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"12 Beträge zu je 3000 €",false],["bar","Jahreslohn in Euro",["Job A",36000,12],["Job B",36400,13]],["walk","Mehr im ganzen Jahr",["36.000","36.400"],["+400 €"]]],
    "smlc-falschgeld":[null,["pairs","Eingang und Ausgang",["Kasse rein","Kasse raus","Ware raus"],["0 €","40 €","Mütze"]],null],
    "smlc-fehlender-euro":[["split","27 Euro gezahlt",["Kasse 25 €",25],["Kellner 2 €",2]],["split","Die 2 € stecken schon in den 27 €",["Rechnung",25,25,"#91eed0"],["Kellner",2,2,"#ffd477"]],["split","Alle 30 Euro",["Kasse 25",25],["Kellner 2",2],["zurück 3",3]]],
    "smlc-fitness-vertrag":[["split","150 € für fünf Monate",["je 30 €",5,5]],["bar","Gesamtkosten in Euro",["5 Monate",150,5],["12 Monate",240,12]]],
    "smlc-grundpreis-einheit":[["bar","Darauf bezieht sich der Preis",["A",100,1,"100 g"],["B",1000,10,"1000 g"]],["bar","Euro je Kilo",["A",19.9,10],["B",17.9]]],
    "smlc-gutschein-basis":[["split","Einkaufswert 50 €",["bezahlt 40 €",4,4],["gespart 10 €",1]],["split","Rabatt auf den Einkaufswert",["80 %",4,4],["20 %",1]],["bar","Verschiedene Bezugsgrößen",["Einkauf",50,5],["bezahlt",40,4],["Vorteil",10]]],
    "smlc-halbe-halbe":[["split","Was ihr gegessen habt",["du 12 €",12],["Begleitung 18 €",18]],["split","Was ihr zahlt",["du 15 €",15],["Begleitung 15 €",15]],["split","Deine Hälfte",["Essen 12 €",12],["mehr 3 €",3]]],
    "smlc-hunderter-verwechselt":[["split","100 € gegeben",["Einkauf 34 €",34],["zurück 66 €",66]],["split","Als 50 € gerechnet",["Einkauf 34 €",34],["zurück 16 €",16]],["split","66 Euro Rückgeld",["erhalten 16 €",16],["fehlen 50 €",50]]],
    "smlc-kilo-muenzen":[["bar","Beide gleich schwer",["2 Euro",1000,1,"1 kg"],["1 Cent",1000,1,"1 kg"]],["walk","Gewicht → Stück → Wert",["1000 g","≈117,65","≈235 €"],[":8,5 g","×2 €"]],["bar","Wert je Kilo in Euro",["2 Euro",235.2941176470588,1,"≈ 235"],["1 Cent",4.347826086956522,1,"≈ 4,35"]]],
    "smlc-kino-schulden":[null,["split","Zwei Kinokarten",["Tom 10 €",1],["du 10 €",1]],["split","20 Euro Schulden",["übrig 10 €",1],["getilgt 10 €",1]]],
    "smlc-kosten-pro-jahr":[["split","120 € auf vier Jahre verteilt",["je 30 €",4,4]],["bar","Kosten in vier Jahren in Euro",["Schuhe A",120,4],["Schuhe B",160,4]]],
    "smlc-lebenstage":[["pairs","Ohne Schalttage",["1 Jahr","10 Jahre","80 Jahre"],["365","3650","29.200"]],["pairs","Etwa alle vier Jahre ein Schalttag",["4 Jahre","40 Jahre","80 Jahre"],["≈1","≈10","≈20"]]],
    "smlc-literpreis-gleich":[["split","Ein Liter in kleinen Gläsern",["je 2 €",5,5]],["bar","Euro für einen Liter",["5 kleine",10,5],["2 große",10,2]]],
    "smlc-prozent-gratis":[["bar","Ein Fünftel kommt dazu",["Inhalt",500,5,"500 g"],["Zugabe",100,1,"20 %"]],["split","600 Gramm",["bisher 500 g",5,5],["gratis 100 g",1]]],
    "smlc-rabatt-zwei-artikel":[null,["bar","Bezahlt in Prozent",["Pullover",75,3],["Schal",75,3]],["split","Zusammen",["bezahlt 75 %",3,3],["gespart 25 %",1]]],
    "smlc-versand-inklusive":[null,["bar","Inklusive Versand in Euro",["Shop A",20],["Shop B",21.9]]],
    "smlc-zins-gegen-gebuehr":[null,["split","Gebühren im Jahr",["zwölfmal 5 €",12,12]],["bar","Euro im Jahr",["Zinsen",10],["Gebühren",60,12]]],
    "smle-drei-fuer-zwei":[null,["split","Drei Tafeln",["zwei bezahlt",2,2],["eine gratis",1]],["split","Ein Drittel gespart",["gratis",1,1,"#ffd477"],["bezahlt",2,2,"#91eed0"]]],
    "smle-gutschein-prozent-euro":[["split","80 Euro",["10 %",1],["90 %",9,9]],["bar","Rabatt in Euro",["10 %",8,2],["5 %",4],["15 %",12,3]],["bar","Rabatt in Euro",["Festbetrag",10],["15 %",12,3]]],
    "smle-pfandbon":[["split","Die 12 € enthalten das Pfand",["Ware 10 €",10,10,"#91eed0"],["Pfand 2 €",2,2,"#ffd477"]],["split","12 € insgesamt",["Ware 10 €",10],["Pfand 2 €",2]],["split","Mit Pfandbon",["zahlbar 9 €",9],["Bon 3 €",3]]],
    "smle-rueckgeld-kleingeld":[["split","An der Kasse",["Schein 20 €",20],["Münze 1 €",1]],["split","21 € gegeben",["Rechnung 16 €",16],["zurück 5 €",5]],["split","21 € aufteilen",["Kasse 16 €",16,16,"#ffd477"],["zurück 5 €",5,5,"#91eed0"]]],
    "smle-strom-led-ersparnis":[["split","Von ursprünglich 100 Watt",["LED 10 W",1,1,"#91eed0"],["Ersparnis?",9,9,"#ffd477"]],["split","Früher 100 Watt",["LED 10 W",1],["gespart 90 W",9,9]],["split","Anteile von 100 Watt",["10 %",1],["90 %",9,9]]],
    "smle-versand-schwelle":[["split","Mit Versand",["Ware 46 €",46],["Versand 6 €",6]],["split","Ohne Versandkosten",["Ware 46 €",46],["Socken 5 €",5]],["bar","Euro insgesamt",["vorher",52],["nachher",51]]],
    "smlf-alter-austausch":[null,["bar","Alter zusammen in Jahren",["vorher",120,6],["nachher",140,7]],["split","20 Jahre auf vier verteilt",["je 5 Jahre",20,4]]],
    "smlf-rabatt-rueckwaerts":[["bar","20 % auf den reduzierten Preis?",["reduziert",80,5],["Versuch",96,6]],["split","Alter Preis",["80 % bezahlt",4,4],["20 % Rabatt",1]],["split","100 Euro",["bezahlt 80 €",4,4],["Rabatt 20 €",1]]],
    "z-dreher":[["walk","Zwei verschiedene Sprünge",["13","31","24","42","35"],["+18","−7","+18","−7"]],["pairs","",["13","24","35"],["31","42","?"]],["pairs","",["13","24","35"],["31","42","53"]]],
    "z-euro-werte":[null,["pairs","Die ersten beiden Dreiergruppen",["1","2","5"],["10","20","50"]],["pairs","Noch einmal mal zehn",["10","20","50"],["100","200","500"]]],
    "z-gedankenzahl":[["walk","Beispiel mit sieben",["7","14","24","12","5"],["×2","+10",":2","−7"]],["walk","Andere Startzahl",["20","40","50","25","5"],["×2","+10",":2","−20"]],null,null],
    "z-haelfte-doppelt":[["bar","Welche Größe suchen wir?",["Hälfte",15],["Zahl",30,2]],["bar","Hälfte und Zahl",["Hälfte",15],["Zahl",30,2]],["bar","Vom Halbieren zum Verdoppeln",["Hälfte",15],["Zahl",30,2],["Doppeltes",60,4]],["bar","Je ein Teil hat den Wert 15",["Hälfte",15],["Zahl",30,2],["Doppeltes",60,4]]],
    "z-halber-preis":[["walk","Erst halbieren, dann 50 % dazu",["100","50","75"],["−50","+25"]],["bar","Probe in Euro",["Start",100],["Hälfte",50],["plus 50 %",75]],["split","Zurück zu 100 €",["50 €",1],["weitere 50 €",1]],["split","Der fehlende Teil ist so groß wie der Rest",["50 € übrig",1,1,"#91eed0"],["50 € dazu",1,1,"#ffd477"]]],
    "z-murmeln":[["grid","Zwölf und eine übrig",13,3,["#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#ffd477","#9ed8ff","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#91eed0","#ffd477","#9ed8ff","#9ed8ff","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#9ed8ff","#9ed8ff","#ffd477"],"Gruppen zu 2, 3 und 4",false],["walk","Gemeinsame Vielfache",["0","12","24","36","48"],["+12","+12","+12","+12"]],["pairs","Eine Murmel zurücklegen",["0","12","24","36","48"],["1","13","25","37","49"]],["grid","Nur 25 passt in Fünfergruppen",5,5,["#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477"],"",false]],
    "z-mutter-tochter":[null,["bar","Jahre zusätzlich",["Mutter",5],["Tochter",5]],["split","Zusammen 60 Jahre",["heute 50",50],["Mutter +5",5],["Tochter +5",5]],["pairs","Fünf Jahre später",["40","10"],["45","15"]]],
    "z-punkteschnitt":[null,["split","60 Punkte",["viermal 15",4,4]],["split","80 Punkte",["fünfmal 16",5,5]],["split","80 Punkte",["bisher 60",60,4],["neu 20",20]]],
    "z-quadrat-ziffern":[["pairs","Die ersten Quadratzahlen",["1²","2²","3²"],["1","4","9"]],null,["pairs","Auch zweistellig",["5²","6²"],["2 | 5","3 | 6"]],null],
    "z-quersumme-dazu":[null,["walk","",["1","2","4","8","16"],["+1","+2","+4","+8"]],["walk","",["16","23","28","38"],["+7","+5","+10"]],["walk","",["28","38","49","62"],["+10","+11","+13"]]],
    "z-vater-sohn":[["bar","Probe in zehn Jahren",["Vater",50,5],["Sohn",20,2]],["bar","Alter heute",["Vater",40,4],["Sohn",10]],["bar","Doppeltes Alter",["Vater",60,2],["Sohn",30]],["bar","20 Jahre später",["Vater",60,2],["Sohn",30]]],
    "z-vierfache-quersumme":[null,null,["pairs","Beide Seiten durch drei",["6·z","3·e"],["2·z","e"]],null,["pairs","Die Probe: Quersumme mal vier",["3","6","9","12"],["12","24","36","48"]]],
    "z-zahlwort-laenge":[["pairs","",["eins","zwei","drei","vier","fünf"],["4","4","4","4","4"]],["pairs","",["sechs","sieben","acht","neun","zehn"],["5","6","4","4","4"]],["pairs","",["elf","zwölf"],["3","5"]],["pairs","",["d","r","e","i","z","e","h","n"],["1","2","3","4","5","6","7","8"]]],
    "z-ziffernloecher":[["pairs","Rechnen führt nicht zur Vier",["8+0+6+1","8×0×6×1"],["15","0"]],null,null,null],
    "z-ziffernprodukt":[null,["pairs","",["6×7×9"],["378"]],["pairs","",["3×7×8","1×6×8","4×8"],["168","48","32"]],["pairs","",["4×8","3×2"],["32","6"]]],
    "z-zweierpotenz-quersumme":[null,["pairs","",["1+6","3+2"],["7","5"]],["pairs","",["6+4","1+2+8","2+5+6"],["10","11","13"]],["pairs","",["5+1+2"],["8"]]],
    "z2a-durch-quersumme":[null,["pairs","Zahl durch Quersumme",["12:3","18:9","20:2","21:3","24:6","27:9","30:3"],["4","2","10","7","4","3","10"]],["pairs","Gegenprobe",["11:2","7:7","10:1"],["Rest 1","1","10"]],null,["grid","Vier Gruppen zu je neun",9,4,["#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"",false]],
    "z2a-endziffer-ungerade":[null,["pairs","Vielfache von fünf",["5","10","15","20","25","30"],["5","0","5","0","5","0"]],null,null],
    "z2a-groesste-quersumme":[null,["pairs","Die Ziffern addieren",["1000","501","810","99"],["1","6","9","18"]],["bar","Höchste Summe",["1000",1],["501",6],["810",9],["99",18,2]]],
    "z2a-plus-minus":[null,["grid","27 Paare und einer bleibt übrig",11,5,["#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#ffd477"],"",false],["walk","Acht weg, acht abziehen",["+8","0","−8"],["−8","−8"]],null,["bar","Fast ausgeglichen",["1 bis 7",28],["8 bis 10",27]]],
    "z2a-selbstbeschreibend":[null,["pairs","Fünf Stellen, fünf Zählungen",["1.","2.","3.","4.","5."],["+1","+1","+1","+1","+1"]],null,null,null,null],
    "z2a-verdoppeln-minus-eins":[["walk","",["2","3","5","9","17"],["+1","+2","+4","+8"]],["pairs","",["2×2−1","2×3−1","2×5−1","2×9−1"],["3","5","9","17"]],["pairs","",["2×9−1","2×17−1"],["17","33"]]],
    "z2a-vollkommene-zahl":[null,["pairs","Primzahlen ohne sich selbst",["7","11","13"],["1","1","1"]],["pairs","Teilersumme im Vergleich",["16","12","20"],["15<16","16>12","22>20"]],null],
    "z2a-zahl-doppelt":[null,["pairs","Anzahl der Kopien",["links","rechts","gesamt"],["1000","1","1001"]],["pairs","Durch zwei teilbar?",["472472","101101"],["ja","nein"]],["pairs","Benachbarte Faktoren",["100×1001","101×1001"],["100100","101101"]],["walk","Auch die Differenz muss teilbar sein",["100100","101101"],["+1001"]]],
    "z2b-ausgleichen":[["bar","Beispiel vor der Übergabe in €",["Anna",50,5],["Ben",30,3]],["bar","Nach Übergabe von 20 €",["Anna",30,3],["Ben",50,5]],["split","Abstand von 20 Euro",["Anna −10 €",10],["Ben +10 €",10]],["bar","Beispiel in Euro",["Anna vorher",50],["Ben vorher",30],["beide je",40]]],
    "z2b-doppelrabatt":[null,["split","Erster Rabatt auf 100 €",["übrig 80 €",4,4],["Rabatt 20 €",1]],["split","Zweiter Rabatt auf 80 €",["übrig 64 €",4,4],["Rabatt 16 €",1]],["split","Alle 100 Euro",["Preis 64",64],["Rabatt 16",16],["Rabatt 20",20]]],
    "z2b-elektriker":[["split","Dritte Stunde angefangen",["2 Stunden",120,2],["10 Minuten",10]],["split","Drei berechnete Stunden",["je 40 €",3,3]],["split","150 Euro",["Arbeit 120 €",120,3],["Anfahrt 30 €",30]]],
    "z2b-fahrradhaendler":[null,["bar","Erstes Fahrrad in Euro",["Einkauf",500,5],["Verkauf",600,6]],["bar","Zweites Fahrrad in Euro",["Einkauf",750,5],["Verkauf",600,4]],["bar","Beide Fahrräder in Euro",["Einkauf",1250],["Verkauf",1200,2]]],
    "z2b-kronkorken":[["grid","16 Kronkorken in vier Gruppen",4,4,["#ffd477","#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#9ed8ff","#9ed8ff","#9ed8ff","#9ed8ff","#fff8e0","#fff8e0","#fff8e0","#fff8e0"],"",false],["pairs","Jede Flasche bringt einen Deckel",["1","2","3","4"],["●","●","●","●"]],null,["bar","Getrunkene Flaschen",["gekauft",16,16],["1. Tausch",4,4],["2. Tausch",1]]],
    "z2b-mehr-inhalt":[["bar","Gleicher Preis, mehr Schokolade",["vorher",100,4,"100 g"],["jetzt",125,5,"125 g"]],["bar","Inhalt in Gramm",["vorher",100,4],["jetzt",125,5]],["split","125 Gramm",["100 g",4,4],["25 g",1]],["split","25 von 125 Gramm",["20 %",1,1,"#ffd477"],["80 %",4,4,"#91eed0"]]],
    "z2b-sirup":[["split","Mischung",["Sirup",1],["Wasser",4,4]],["split","Ein Liter",["1 Teil",1],["4 Teile",4,4]],["split","1000 Milliliter",["Sirup 200 ml",1],["Wasser 800 ml",4,4]],["split","Ein Liter in fünf Teilen",["Sirup 200 ml",1,1,"#91eed0"],["Wasser 800 ml",4,4,"#ffd477"]]],
    "z2b-viererpack":[null,null,["bar","Cent für vier Becher",["Packung",189],["einzeln",180,4]]],
    "z2b-wechselgeld-glatt":[["split","Gegeben",["10 €",10],["80 Cent",0.8]],["split","10,80 € gegeben",["Ware 7,80 €",7.8],["zurück 3 €",3]],["bar","Rückgeld in Euro",["ohne 80 ct",2.2],["mit 80 ct",3]]],
    "z2c-buchstaben-ziffern":[null,["pairs","Zehner und Einer trennen",["AA","BB","1B1"],["11A","10B+B","101+10B"]],null,null,["pairs","Die Probe",["AA","BB","CBC"],["99","22","121"]]],
    "z2c-groesste-quersumme-10":[null,null,["walk","Sechs verschiedene Ziffern",["0","1","3","6","10","15"],["+1","+2","+3","+4","+5"]],["walk","Fünf reichen genau",["0","1","3","6","10"],["+1","+2","+3","+4"]],null],
    "z2c-tacho-palindrom":[null,null,null,["walk","Über 40.000 hinaus",["39993","40000","40004"],["+7","+4"]]],
    "z2c-zahlenschloss":[null,null,null,["pairs","Klicks je Rädchen",["9","1","8","2"],["1","1","2","2"]]],
    "z2c-zahlwort-kette":[null,["pairs","Buchstaben pro Teil",["sieben","hundert","sieben","und","siebzig"],["6","7","6","3","7"]],["pairs","Erst 29, dann 14",["neun","und","zwanzig","vierzehn"],["4","3","7","8"]],["pairs","Vier Buchstaben",["a","c","h","t"],["1","2","3","4"]],["pairs","Wieder vier Buchstaben",["v","i","e","r"],["1","2","3","4"]]],
    "z2c-ziffern-legen":[null,null,null,null,["grid","Drei mit 6 und sechs mit 2 vorn",3,3,["#ffd477","#ffd477","#ffd477","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0","#91eed0"],"",false]],
    "z2c-ziffern-produkt":[null,null,["pairs","Mit 5 bei den Hundertern",["532×41","531×42","521×43"],["21812","22302","22403"]],["pairs","Mit 4 bei den Hundertern",["432×51","421×53","431×52"],["22032","22313","22412"]],["walk","Abstand der beiden Bestwerte",["22403","22412"],["+9"]]],
    "zero-square":[["bar","Malnehmen oder addieren?",["1 × 1",1,1],["1 + 1",2,2]],["bar","Malnehmen oder addieren?",["2 × 2",4,4],["2 + 2",4,4]],["bar","Malnehmen oder addieren?",["3 × 3",9,9],["3 + 3",6,6]]]
  };
  const views={bar:bars,pairs,split,walk,grid};
  const bespoke={
    'hfa-eckpfaehle':fence,'h2z-team-wechsel':team,'h2z-chor':choir,'z2a-plus-minus':odd,
    'h2z-wochenschnitt':week,'z2b-ausgleichen':cash,'h1z-fliesen':tiles,
    'z2b-sirup':i=>fluid(i,false),'h1z-schorle':i=>fluid(i,true),
    'lily':pond,'h1z-kneipenrunde':drinks,'hfa-stockwerke':stairs,
    'z-dreher':i=>i?flip(i):null
  };

  function draw(q,step,index,steps) {
    if(!step||q?.cat!=='Zahlen'||q.svg||!Number.isInteger(index)||index<0||!steps?.[index])return null;
    const id=q.id;
    if(!Object.hasOwn(scenes,id)&&!Object.hasOwn(bespoke,id))return null;
    const record=scenes[id]?.[index];
    let body=bespoke[id]?.(index);
    if(!body&&record)body=views[record[0]](...record.slice(1));
    if(!body)return null;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 640 300');
    svg.setAttribute('preserveAspectRatio','xMidYMid meet');
    svg.setAttribute('class','sml-zahlen');
    svg.setAttribute('width','100%');
    svg.setAttribute('height','100%');
    svg.setAttribute('font-family','Arial, sans-serif');
    svg.setAttribute('font-weight','700');
    svg.setAttribute('text-anchor','middle');
    svg.setAttribute('aria-hidden','true');
    svg.innerHTML=motion+body;
    return svg;
  }
  root.SMLZahlen={draw};
})(window);
