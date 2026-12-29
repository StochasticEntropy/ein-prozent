// Eigene, schrittweise Beweisbilder für die Logiktafel. Die Endlage ist immer ohne Bewegung lesbar.
(function(root) {
  'use strict';
  const track='#264e50', red='#ff817d', green='#71e09e', blue='#86befa';
  const ns='http://www.w3.org/2000/svg';
  const paper='#fff6dd', mint='#89ebce', gold='#ffd074', coral='#ff9b89', sky='#93ceff', ink='#082c2a', muted='#659a94';
  const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const at=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const path=(d,c=mint,w=4,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const txt=(x,y,v,c=paper,size=26)=>`<text x="${x}" y="${y+size*.34}" font-size="${size}" fill="${c}" text-anchor="middle">${v}</text>`;
  const motion=(s,d=0,x=0,y=14,t=440,effect='appear')=>`<g class="slp-${effect}" style="--slp-x:${x}px;--slp-y:${y}px;animation-delay:${d}ms;animation-duration:${t}ms">${s}</g>`;
  const slide=(s,x,y,d=0,t=950)=>motion(s,d,x,y,t,'move');
  const trace=(d,c,delay=0,w=4)=>motion(path(d,c,w),delay,0,0,660,'ink');
  const arrow=(x,y,end,c=gold,d=0)=>trace('M'+x+' '+y+'H'+end,c,d)+motion(path('M'+(end-12)+' '+(y-10)+'l12 10 -12 10',c),d+270,0,0);
  const mark=(x,y,ok,d=0)=>motion(at(x,y,dot(0,0,17,ok?mint:coral)+path(ok?'M-9 0l6 7 12 -14':'M-7 -7L7 7M7 -7L-7 7',ink,4)),d);
  const pawn=(x,y,c,s=1)=>at(x,y,path('M-16 20Q-11 0 -5 -3H5Q11 0 16 20Z',c,2,c)+
    dot(0,-12,11,c)+rect(-19,18,38,7,c,3)+dot(-3,-16,3,paper),s);
  const bracket=(a,b,y,c,d=0)=>trace('M'+a+' '+y+'v11H'+b+'v-11',c,d,3);
  const skin=`<style>
  @keyframes slp-entry{from{opacity:0;transform:translate(var(--slp-x),var(--slp-y))}to{opacity:1;transform:translate(0,0)}}
  @keyframes slp-motion{from{transform:translate(var(--slp-x),var(--slp-y))}to{transform:translate(0,0)}}
  @keyframes slp-stroke{from{stroke-dasharray:0 1100}to{stroke-dasharray:1100 1100}}
  @media(prefers-reduced-motion:no-preference){
    .slp-appear,.slp-move,.slp-ink{animation-fill-mode:both;animation-timing-function:cubic-bezier(.27,.64,.31,1)}
    .slp-appear{animation-name:slp-entry}.slp-move{animation-name:slp-motion}.slp-ink{animation-name:slp-stroke}
    .ws-paused .slp-appear,.ws-paused .slp-move,.ws-paused .slp-ink{animation-play-state:paused!important}
    .calm .slp-appear,.calm .slp-move,.calm .slp-ink{animation:none!important}
  }
  </style>`;
  const scenes=new Map();
  function add(id,n,render){scenes.set(id,{n,render});}


  const badge=(x,y,n,c=paper,r=22)=>dot(x,y,r,c)+txt(x,y,n,ink,Math.round(r*1.1));
  // Jede Zeile steht für den ersten Würfel, jede Spalte für den zweiten.
  function die(x,y,n,color=paper,scale=1){
    const pips=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
    return at(x,y,rect(-27,-27,54,54,color,9)+pips[n].map(p=>dot(p%3*16-16,16*Math.floor(p/3)-16,4.7,ink)).join(''),scale);
  }
  function matrix(mode,hit,legend) {
    return each(6,j=>die(45,69+j*39,j+1,red,.61)+die(88+j*41,27,j+1,blue,.61))+
      each(36,j=>{
        const a=1+Math.floor(j/6),b=1+j%6,c=hit(a,b),x=88+41*(b-1),y=69+39*(a-1);
        const label=mode==='+'?a+b:mode==='×'?a*b:'';
        return rect(x-18,y-17,36,34,track)+
          (c?motion(rect(x-18,y-17,36,34,c)+txt(x,y,label||(c===muted?'·':'✓'),ink,22),90*a+70*b,0,-8):
            txt(x,y,label,mode?paper:muted,21));
      })+legend.map(([c,v],j)=>motion(dot(362,150+(j-(legend.length-1)/2)*70,9,c)+
        txt(493,150+(j-(legend.length-1)/2)*70,v,paper,23),780+j*290)).join('');
  }
  add('l-augensumme',4,i=>{
    if(i===2)return each(11,k=>{
      const n=6-Math.abs(5-k),x=60+k*52,c=k===5?gold:mint;
      return txt(x,259,k+2,c,24)+each(n,j=>motion(rect(x-17,202-j*32,34,26,c),k*85+j*68));
    })+path('M30 235H610',muted,2);
    return matrix('+',(a,b)=>i&&a+b===7?gold:null,i?[[gold,'Summe 7']]:[[red,'1. Würfel'],[blue,'2. Würfel']]);
  });
  add('l-mindestens-eine-6',4,i=>matrix('',(a,b)=>{
    if(i>=2&&a===6&&b===6)return gold;
    if(a===6&&i!==1)return red;
    if(b===6&&i!==0)return blue;
    return i===3?muted:null;
  },[[[red,'Rot zeigt 6']],[[blue,'Blau zeigt 6']],[[red,'nur Rot'],[blue,'nur Blau'],[gold,'beide']],[[muted,'ohne Sechs'],[gold,'beide']]][i]));
  add('h2l-pasch',3,i=>matrix('',(a,b)=>a===b&&(i===2||a===6)?gold:null,
    [[gold,['nur dieser?','nur die 6','alle Pasche'][i]]]));
  add('h2l-produkt-gerade',2,i=>matrix('×',(a,b)=>!i?null:a*b%2?mint:gold,
    i?[[mint,'ungerade'],[gold,'gerade']]:[[red,'1. Faktor'],[blue,'2. Faktor']]));
  add('h3b-neun-oder-zehn',3,i=>{
    if(i===2)return matrix('+',(a,b)=>a+b===9?gold:a+b===10?mint:null,[[gold,'Summe 9'],[mint,'Summe 10']]);
    return each(2,k=>txt(67,85+k*128,k+9,k?mint:gold,40)+
      (k?[[4,6],[5,5],[6,4]]:[[3,6],[4,5],[6,3],[5,4]]).slice(0,i?4:2).map(([a,b],j)=>
        motion(die(144+132*j,85+k*128,a,red,.89)+die(197+132*j,85+k*128,b,blue,.89),270*j)).join(''));
  });
  add('h6-summe-sieben',3,i=>{
    if(!i)return motion(die(132,128,2,red,1.4),70)+motion(die(224,128,5,blue,1.4),260)+txt(180,215,'Summe 7')+
      txt(320,130,'?')+die(466,128,6,gold,1.4)+txt(466,215,'eine 6');
    return matrix('+',(a,b)=>a+b===7?gold:null,i===1?[[gold,'Summe 7']]:[])+
      (i===2?each(6,j=>motion(die(395+j%3*82,111+76*Math.floor(j/3),j+1,j===5?gold:paper),j*155)): '');
  });
  add('l-gerade-groesser3',3,i=>each(1+(i===2),row=>{
    const even=i===2?!row:!i,y=i===2?89+124*row:148;
    return txt(86,y,even?'gerade':'über 3',paper,24)+each(6,j=>{
      const yes=even?j%2===1:j>=3;
      return motion(die(199+78*j,y,j+1,yes?gold:muted,1.18),j*160+row*360);
    });
  }));
  add('h5l-mehr-als-drei',2,i=>each(6,j=>{
    if(i&&j<3)return '';
    const x=75+j*98;
    return slide(die(i?x-147:x,147,j+1,i&&j===5?gold:j<3?muted:paper,1.42),i?147:0,0)+
      (!i&&j<3?trace('M'+(x-37)+' 186l74 -78',coral,290*j,6):'');
  }));
  add('l2c-erste-sechs',5,i=>{
    if(i<2)return each(6,j=>motion(die(75+j*98,147,j+1,j===5&&i?gold:paper,1.38),j*147));
    return each(i===2?2:4,k=>{
      const y=49+67*k,x=240,p=(5/6)**k/6,w=1660*p,c=(i===4?k===0:k===(i===2?1:3))?gold:mint;
      return each(k,j=>motion(at(44+49*j,y,die(0,0,6,muted,.69)+path('M-16 17L16 -17',coral,4)),120*j))+
        motion(die(44+49*k,y,6,c,.69),120*k)+rect(x,y-8,277,16,track)+
        trace('M'+x+' '+y+'h'+w,c,250*k,15)+motion(txt(578,y,(100*p).toFixed(1).replace('.',',')+' %',c,23),240*k+540);
    });
  });
  add('h5l-zehn-sechsen',2,i=>{
    if(!i)return each(10,j=>motion(each(6,k=>die(42+j%5*121+35*(k%3),74+126*Math.floor(j/5)+37*Math.floor(k/3),k+1,k===5?gold:mint,.56)),127*j));
    // Binomialverteilung, auch der sehr kurze obere Rest gehört zum Vergleich.
    let p=(5/6)**60;
    const hist=each(25,k=>{
      if(k)p*=(61-k)/(5*k);
      const h=1400*p,x=52+22*k,c=k===10?gold:mint;
      return motion(rect(x-9,226-h,18,h,c,1),k*65,0,6)+(k%5===0?txt(x,253,k,c,21):'');
    });
    return hist+path('M37 227H600',muted,2)+txt(360,285,'Anzahl Sechsen',paper,20)+motion(txt(451,43,'10 Sechsen ≈ 14 %',gold,23),990)+txt(574,253,'…',paper,23);
  });
  // Die beiden Seiten der Münze haben durchgehend unterschiedliche Farben und Buchstaben.
  const coin=(x,y,k,s=1)=>at(x,y,dot(0,0,26,k==='K'?gold:k==='Z'?mint:paper)+
    dot(0,0,23,ink)+dot(0,0,21,k==='K'?gold:k==='Z'?mint:paper)+txt(0,0,k,ink,26),s);
  const toss=(x,y,row,scale=1)=>at(x,y,each(row.length,j=>coin((j-(row.length-1)/2)*58,0,row[j])),scale);
  add('l-muenze-serie',2,i=>each(5,j=>motion(coin(58+j*79,148,'K',1.22),130*j))+
    (!i?motion(coin(536,148,'?',1.62),810):each(2,j=>trace('M421 148L494 '+(74+j*148),mint,550)+motion(coin(543,74+j*148,j?'Z':'K',1.36),920))));
  add('l-drei-muenzen',3,i=>{
    if(!i)return motion(toss(320,148,'KKZ',2.45));
    if(i===1)return ['ZKK','KZK','KKZ'].map((a,j)=>motion(toss(320,54+j*94,a,1.42),330*j)).join('');
    return each(8,j=>{
      const row=j.toString(2).padStart(3,'0').replaceAll('0','K').replaceAll('1','Z');
      const x=144+j%2*315,y=44+70*Math.floor(j/2);
      return motion(toss(x,y,row,1.04),j*126)+(row.split('K').length===3?mark(x+121,y,true,950+90*j):'');
    });
  });
  function twoCoins(i,conditional){
    const rows=['KK','KZ','ZK','ZZ'].slice(0,conditional&&i>=2?3:4);
    return rows.map((s,j)=>{
      const x=rows.length===3?120+j*200:95+j*150;
      const hit=conditional?i===3&&!j:i===1&&!j||i===2&&(j===1||j===2);
      return (conditional?txt(x-33,62,'1 €',paper,20)+txt(x+33,62,'2 €',paper,20):'')+
        motion(toss(x,142,s,1.18),j*150)+(hit?mark(x,220,true,820+j*180):'')+
        (conditional&&i===1&&j===3?trace('M484 180L607 104',coral,800,6):'');
    }).join('');
  }
  add('l-zwei-muenzen',3,i=>twoCoins(i,false));
  add('smld-zwei-muenzen-kopf',4,i=>twoCoins(i,true));
  add('h1b-muenzwurf-deal',2,i=>each(2,j=>{
    const x=170+300*j;
    return coin(x,67,j?'Z':'K',1.6)+trace('M'+x+' 127V191',mint,j*370)+
      motion(txt(x,235,i?'Tom gewinnt':'?',i?gold:paper,30),490+j*420);
  }));
  add('h1b-muenzen-kein-50er',2,i=>each(2,j=>{
    const x=203+234*j;
    return motion(at(x,139,dot(0,0,j?68:75,gold)+dot(0,0,j?60:67,ink)+dot(0,0,j?57:64,gold)+
      txt(0,-6,j?20:50,ink,46)+txt(0,30,'Cent',ink,23)),300*j)+(i&&j?motion(txt(x,252,'kein 50er',mint),680):'');
  }));
  add('l-muenzhaufen',4,i=>{
    const piles=['KZZKZZK','ZKZZKZZZZKZKZ'];
    return piles.map((p,j)=>{
      const y=79+j*143,flip=!j&&i>=2;
      return txt(40,y,j?'B':'A',paper,31)+each(p.length,k=>{
        const x=89+42*k,v=!i?'?':flip?p[k]==='K'?'Z':'K':p[k];
        return motion(coin(x,y,v,.74),k*65,0,flip?-26:8);
      })+(i?motion(txt(315,y+51,(flip?4:j?4:3)+' Kopf',gold,23),900):'');
    }).join('')+(i?txt(530,65,'Beispiel',paper,23):'');
  });

  function weather(x,y,rain,s=1){
    const cloud=dot(-14,2,14,sky)+dot(1,-8,18,sky)+dot(17,0,13,sky)+rect(-15,0,31,15,sky)+
      each(3,j=>path('M'+(-10+j*14)+' 23l-5 9',sky,4));
    const sun=dot(0,0,17,gold)+each(8,j=>'<g transform="rotate('+45*j+')">'+path('M0 24v8',gold,4)+'</g>');
    return at(x,y,rain?cloud:sun,s);
  }
  add('h2l-regen-wochenende',3,i=>{
    if(!i)return each(2,j=>txt(170+300*j,66,j?'Sonntag':'Samstag')+motion(weather(170+300*j,158,true,1.35),j*330,0,-34)+txt(170+300*j,250,'50 %',sky));
    return txt(176,42,'Sa')+txt(287,42,'So')+txt(454,42,'Regen?',sky)+
      each(4,j=>motion(weather(176,87+j*57,j<2,.72)+weather(287,87+j*57,j%2===0,.72),j*245)+
        (i===2?mark(454,87+j*57,j!==3,560+185*j):''));
  });
  add('h5l-wetter-app',2,i=>!i?motion(weather(320,135,true,2.38),0,0,-43)+txt(320,254,'30 %?',sky,31):
    each(10,j=>motion(weather(96+j%5*112,81+131*Math.floor(j/5),[0,4,6].includes(j),1.08),j*160))+
      txt(320,277,'Beispiel',paper,22));
  add('h2l-lose-reihenfolge',3,i=>each(10,j=>{
    const x=55+j*59;
    return pawn(x,58,j<=i||i===2?gold:muted,.95)+txt(x,118,j+1,paper,22)+
      motion(rect(x-21,157,42,58,i===2||j<=i?mint:muted)+txt(x,186,'?',ink),j*98,310-x,60)+
      (i>0&&(i===2||j<=i)?motion(txt(x,252,'⅒',gold,29),1130+j*45):'');
  }));
  add('h2l-partner-los',3,i=>{
    const names=['Freund','3','4'];
    if(!i)return each(4,j=>motion(pawn(95+150*j,119,[gold,mint,sky,paper][j],1.6)+txt(95+150*j,202,['du',...names][j]),160*j));
    return txt(102,42,'du',gold)+txt(303,42,'Partner')+each(3,j=>{
      const y=95+78*j;
      return motion(pawn(102,y,gold)+path('M140 '+y+'h92',muted,3)+txt(303,y,names[j],j?paper:mint),j*290)+
        (i===2?mark(493,y,j===0,910+190*j):'');
    });
  });
  const ball=(x,y,c,r=16)=>dot(x,y,r,c)+dot(x-r*.31,y-r*.32,r*.22,paper);
  add('h5l-zwei-schalen',2,i=>each(2,j=>{
    const n=j||i?100:10,x=155+j*330;
    return txt(x,29,j?'B':'A',j?mint:gold,26)+
      each(n,k=>{
        const focus=k<(j?9:i?10:1);
        return motion(ball(x+23*(k%10-4.5),61+23*Math.floor(k/10),focus?red:muted,9.5),k*10);
      })+(!j&&!i?path('M31 83Q155 206 279 83',mint,4)+txt(x,216,'1 von 10',paper,24):'');
  }));
  function bottle(x,y,dark,s=1){
    const c=dark?'#cf4860':'#ffeba0';
    return at(x,y,path('M-7 -50H7V-27Q19 -19 19 -8V43Q19 50 13 50H-13Q-19 50 -19 43V-8Q-19 -19 -7 -27Z',paper,2,c)+
      rect(-10,-52,20,10,mint,1)+rect(-18,-5,36,36,paper,1)+txt(0,14,dark?'R':'W',ink,22));
  }
  add('h5l-weinkeller',3,i=>each(4,j=>{
    const x=i?[80,274,413,553][j]:98+148*j;
    return slide(bottle(x,129,j<2,1.3),i?98+148*j-x:0,0)+
      (i?motion(txt(x,231,['Erster','gleich','anders','anders'][j],j<2?paper:gold,22),710+j*140):'');
  })+(i?path('M169 39V262',muted,2):'')+(i===2?bracket(358,606,263,gold,1150):''));
  add('h5l-kassen',2,i=>{
    const headings=each(3,j=>txt(184+j*166,38,j?'Kasse '+(j+1):'deine',j?paper:gold,24));
    if(!i)return headings+each(3,j=>rect(139+j*166,70,90,8,muted)+
      each(3,k=>motion(pawn(184+j*166,112+66*k,j?mint:gold,.87),k*125,0,38)));
    return headings+each(3,j=>motion(txt(57,102+j*72,'Fall '+(j+1),paper,20)+
      each(3,k=>k===j?badge(184+k*166,102+j*72,'1.',j?mint:gold):dot(184+k*166,102+j*72,7,muted)),j*440));
  });
  add('l-jede-farbe',3,i=>each(3,row=>{
    const n=[9,7,5][row],c=[green,blue,red][row],y=59+91*row;
    return txt(58,y,['9','7','5'][row],c)+each(n,j=>{
      const used=!i||row!==2||i===2&&!j;
      return motion(ball(126+55*j,y,used?c:muted,21),row*365+j*74);
    })+(i===2&&row===2?motion(txt(493,y,'17. Zug',gold),1040):'');
  }));
  const fruit=(x,y,pear=false,s=1)=>at(x,y,
    (pear?path('M-12 -20Q0 -39 12 -20C16 1 32 4 25 21Q19 35 0 32Q-19 35 -25 21C-32 4 -16 1 -12 -20Z',gold,1,gold):
      path('M0 -19C-28 -36 -41 -5 -24 20Q-15 35 0 29Q15 35 24 20C41 -5 28 -36 0 -19Z',red,1,red))+
    path('M0 -19Q-1 -34 5 -40',paper,4)+path('M4 -32Q11 -51 28 -38Q17 -23 4 -32',green,2,green)+dot(-12,0,4,paper),s);
  add('l2c-keine-aepfel',4,i=>each(2,j=>{
    const n=j?5:7,y=95+j*127;
    return each(n,k=>motion(i<=j?badge(86+78*k,y,'?',muted,23):fruit(86+78*k,y,!j,.93),j*320+k*143))+
      (i===3?motion(txt(548,220,'12',gold,38),1460):'');
  }));
  add('l2c-beide-sorten',3,i=>each(4,j=>motion(fruit(112+137*j,133,i?j!==3:j===3,1.55),235*j,0,-38))+
    bracket(53,444,223,mint,790)+bracket(480,565,223,gold,1010));
  add('h1b-aepfel-genommen',1,()=>txt(144,36,'Nachbarin')+txt(489,36,'du',gold)+path('M305 53V274',muted,3)+
    each(6,j=>{
      const x=94+97*(j%2),y=95+74*Math.floor(j/2);
      return slide(fruit(j<2?x:x+338,j<2?y:y-55,false,.85),j<2?0:-338,j<2?0:55,135*j,970);
    }));
  const sock=c=>path('M-17 -41H16V9L39 26Q47 47 24 47H-5Q-17 47 -17 34Z',paper,2,c)+path('M-10 -29H9',paper,4);
  const glove=right=>'<g transform="scale('+(right?-1:1)+' 1)">'+path('M-14 29Q-22 8 -22 -12V-27Q-18 -34 -13 -27V-8 -36Q-8 -42 -3 -36V-7 -41Q2 -47 7 -41V-8 -32Q12 -38 17 -32V1L27 -11Q36 -15 34 -3L19 24V38H-14Z',paper,2.8,'#122226')+'</g>';
  add('l-handschuhe',4,i=>{
    if(!i)return each(2,j=>motion(at(210+j*179,141,sock('#121d23'),1.8),390*j));
    return each(i===1?2:1,k=>each(10,j=>motion(at(55+58*j,i===1?83+134*k:116,glove(k),.82),j*90+k*390)))+
      (i===3?motion(at(55,218,glove(true),.82)+txt(150,218,'11.',gold,31),1070):'');
  });
  add('hfb-sockenpaare',3,i=>each(5,j=>{
    const x=74+j*121,c=[red,sky,green,'#dfbaff',gold][j];
    return each(2,k=>motion(at(x,76+k*122,sock(i===2&&!k&&j<3?muted:c),.9),j*151+k*60))+(i===1?txt(x,269,'ABCDE'[j],c,23):'')+
      (i===2&&j<3?trace('M'+(x-28)+' 116l66 -80',coral,650+j*190,6):'')+
      (i===2&&j>=3?mark(x,270,true,1200+j*70):'');
  }));
  function bulb(x,y,on,s=1){
    const c=on===true?gold:on===false?muted:paper;
    return at(x,y,path('M-11 17Q-13 9 -20 2C-43 -45 43 -45 20 2Q13 9 11 17Z',c,2,c)+
      rect(-10,22,20,6,mint)+rect(-7,31,14,4,mint)+
      (on==null?txt(0,-6,'?',ink,24):on?path('M-4 14V2L-10 -7M4 14V2L10 -7',ink,3):path('M-13 5l26 -24',coral,4)));
  }
  add('h5l-zehn-birnen',3,i=>{
    if(i===1)return each(2,k=>each(2,j=>motion(bulb(242+j*159,84+k*130,j===k?false:k===0?null:true,1),k*550+j*140)))+
      txt(242,20,'9')+txt(401,20,'10');
    return each(10,j=>motion(bulb(50+60*j,134,j<8||i===2&&j===8?true:i===2?false:null,.94)+txt(50+60*j,214,j+1),j*127));
  });
  add('l-lampen-100',5,i=>{
    if(i===4)return each(100,k=>{
      const x=78+k%10*54,y=28+27*Math.floor(k/10),on=Number.isInteger(Math.sqrt(k+1));
      return on?motion(rect(x-21,y-12,42,24,gold)+txt(x,y,k+1,ink,19),k*14):dot(x,y,5,muted);
    });
    const n=i<2?12:36,f=Array.from({length:n},(_,j)=>j+1).filter(d=>!(n%d));
    if(i===0||i===2)return each(Math.ceil(f.length/2),j=>{
      const x=320+(j-(Math.ceil(f.length/2)-1)/2)*112;
      return motion(badge(x,63,f[j],mint)+
        (f[j]**2===n?txt(x,207,'× 6',gold):path('M'+x+' 97v73',muted)+badge(x,207,n/f[j],paper)),260*j);
    })+txt(320,272,'Lampe '+n,gold,23);
    return each(f.length,j=>{
      const x=320+(j-(f.length-1)/2)*65;
      return motion(txt(x,65,f[j])+bulb(x,157,j%2===0,.98),170*j);
    });
  });

  // Kontinuierliche Stücke und ihre Trennstellen. Auch der statische Stand zeigt alle Grenzen.
  add('rope',3,i=>{
    if(!i)return trace('M52 154H588',mint,20,19);
    return each(5,k=>{
      const x=42+k*116;
      return slide(path('M'+x+' 153h90',mint,19),-26*(k-2),0,100+k*195)+
        motion(txt(x+45,218,k+1),400+k*210)+
        (k===4?'':motion(path('M'+(x+104)+' 125v57',gold,4)+txt(x+104,83,'✂',gold,37),k*195,0,-23));
    });
  });
  const post=(x,y,n)=>motion(path('M'+x+' '+(y+32)+'v-74',gold,14)+txt(x,y-78,n,paper,23),n*125,0,-38);
  add('fence',3,i=>each(5,j=>{
    const x=56+105*j;
    return trace('M'+x+' 142h105M'+x+' 167h105',mint,j*148,6)+motion(txt(x+52,228,'2 m',mint,23),j*155);
  })+(i?each(6,j=>post(56+j*105,156,j+1)):''));
  add('l2c-teich',3,i=>{
    if(i===2){
      const xy=j=>[320+218*Math.cos(j*Math.PI/5),149+111*Math.sin(j*Math.PI/5)];
      return each(10,j=>trace('M'+xy(j)+'L'+xy(j+1),mint,j*120)+
        motion(dot(...xy(j),14,j?gold:coral),j*120))+
        motion(txt(320,149,'Start = Ende',paper),1240)+trace('M423 149H511',coral,1260);
    }
    return each(10,j=>trace('M'+(45+55*j)+' 155h55',mint,j*110,6)+
      motion(txt(72+55*j,223,'3 m',mint,19),j*110))+
      (i===1?each(11,j=>post(45+55*j,155,j+1)):'');
  });
  add('train',4,i=>path('M16 195H624',muted,4)+each(8,j=>{
    const x=61+74*j,c=j===2?gold:i===2&&j<2?muted:mint;
    const car=rect(-34,-30,68,61,c,8)+rect(-27,-22,54,24,ink)+path('M0 -21V1',c,4)+
      dot(-19,34,10,paper)+dot(19,34,10,paper)+dot(-19,34,5,ink)+dot(19,34,5,ink);
    return at(x,150,car)+(i<2?motion(txt(x,71,j+1,c),140*j):
      (j>2||j===2&&i===3?motion(txt(x,71,8-j,c),160*(7-j)):''))+
      (j===2?txt(x,243,'du',gold):'');
  })+(i<2?path('M112 23H32l12 -11M32 23l12 11',mint):trace('M604 23H215l12 -11M215 23l12 11',mint,190)));
  add('shepherd',3,i=>{
    const sheep=path('M-16 7v17M12 7v17',mint,5)+each(3,k=>dot(k*13-13,0,13,paper))+
      dot(-4,-9,14,paper)+dot(20,-8,12,muted)+dot(24,-11,3,ink);
    return each(17,j=>{
      const startX=45+j%9*63,startY=108+Math.floor(j/9)*83;
      const x=!i?startX:j<9?70+j%3*74:361+(j-9)%4*67,y=!i?startY:j<9?82+Math.floor(j/3)*68:117+Math.floor((j-9)/4)*76;
      return slide(at(x,y,sheep,.95),startX-x,startY-y,55*j);
    })+(i?path('M280 23V273',muted,3)+motion(txt(149,268,'bleiben',mint)+txt(460,268,'laufen weg',gold),1220):'');
  });
  add('snail',4,i=>{
    const count=[1,7,8,8][i],x=j=>86+67*j,y=v=>263-22*v;
    const shell=dot(0,0,17,gold)+path('M0 0q1 -6 6 0q1 10 -11 8q-13 -6 -3 -17',ink,3)+
      path('M-16 15H26l5 -15',mint,6)+dot(32,-2,4,paper);
    let s=path('M73 40H620M73 264H620',muted,2)+each(6,j=>txt(36,y(2*j),2*j+' m',paper,18));
    for(let d=0;d<count;d++){
      const high=x(d)+34,peak=y(d+3);
      s+=trace('M'+x(d)+' '+y(d)+'L'+high+' '+peak,gold,170*d,5)+motion(txt(high,285,d+1,paper,18),170*d);
      if(d<7)s+=trace('M'+high+' '+peak+'L'+x(d+1)+' '+y(d+1),mint,170*d+92);
    }
    return s+motion(at(count===8?x(7)+34:x(count),y(count===8?10:count)-17,shell,.82),count*170)+
      txt(i<2?395:256,21,'Tag',paper,18);
  });
  add('l-kuchen-halb',3,i=>{
    const half=path('M0 -102A102 102 0 0 0 0 102Z',paper,3,gold);
    const quarter=path('M0 -102A102 102 0 0 1 102 0H0Z',paper,3,mint);
    return at(320,149,slide(half,-15,0)+(!i?slide(path('M6 -102A102 102 0 0 1 6 102Z',paper,3,mint),15,0):
      slide(at(24,-14,quarter),-18,14,140)+slide(at(24,14,'<g transform="scale(1 -1)">'+quarter+'</g>'),-18,-14,140)))+
      (i===2?motion(txt(246,149,'1',ink,32)+txt(390,92,'2',ink,32)+txt(390,208,'3',ink,32),780):'');
  });
  add('l-seiten-lesen',4,i=>{
    return each(9,j=>{
      const x=60+j*65,c=!j&&i<2?muted:!j?gold:paper;
      return motion(at(x,139,rect(-26,-43,52,84,c,3)+path('M-14 -26h28M-14 -15h28',ink,2)+txt(0,13,j+12,ink,25)),100*j)+
        (i===1&&j?trace('M'+(x-64)+' 81q32 -45 64 0l-14 -1',mint,160*j):'')+
        (i>1?motion(txt(x,238,j+1,j?mint:gold),160*j):'');
    });
  });
  add('l-aufzug',3,i=>each(4,j=>{
    const x=42+j*149,y=j<3||i===2?95:227;
    if(j===3&&i!==2)return pawn(x+60,y,gold)+txt(x+60,y+52,'übrig',paper,20);
    return path('M'+x+' 53V255h116V53',muted,3)+slide(rect(x,y-32,116,72,track)+
      each(j===3?1:4,k=>pawn(j===3?x+58:x+16+28*k,y+4,j===3?gold:mint,.62)),0,115,365*j)+
      motion(txt(x+58,30,(j+1)+'.',j===3?gold:paper),365*j+620);
  }));
  add('l-treppe',3,i=>each(5,j=>{
    const x=43+130*j,y=249-52*j;
    return motion(txt(x,y-14,j?j+'.':'EG',paper,22)+path('M'+(x-22)+' '+(y+6)+'h46',mint),j*175)+
      (j<4?trace('M'+(x+24)+' '+(y+6)+('h4.5v-2.889').repeat(18),mint,j*175,2.4)+
        (i?motion(txt(x+97,y+21,'18',gold,22),470+j*175):''):'');
  }));
  add('l-eier',3,i=>{
    const egg=path('M-38 6C-38 -19 -20 -53 0 -53S38 -19 38 6C38 60 -38 60 -38 6Z',paper,2,paper)+dot(0,10,20,gold);
    return (i?path('M95 120V236Q95 252 113 252H527Q545 252 545 236V120',sky,5,'#16495b')+
      path('M97 146H543M54 122H95M545 122H586',sky,6):'')+
      each(3,j=>motion(at(190+130*j,170,egg),i?0:j*420,0,-65,770))+
      (i?motion(txt(320,56,'6 min',gold,32),780):each(3,j=>motion(txt(190+j*130,61,'6 min',paper),420*j)));
  });
  function overlap(total,a,b,first,second,i,percent){
    const unit=520/total,x=60+unit*(total-b);
    const u=percent?' %':'';
    return txt(61+a*unit/2,36,first+' '+a+u,mint,24)+txt(x+b*unit/2,261,second+' '+b+u,sky,24)+
      each(total===100?10:total,k=>{
        const w=total===100?52:26;
        return rect(60+w*k,140,w-3,18,muted);
      })+motion(rect(60,63,a*unit,53,mint),0,-20,0)+motion(rect(x,181,b*unit,52,sky),350,20,0)+
      (i?motion(rect(x,63,(a+b-total)*unit,170,gold)+txt(x+(a+b-total)*unit/2,148,(a+b-total)+u,ink,28),1000):'');
  }
  add('l-hund-katze-klasse',3,i=>overlap(20,12,10,'Hund','Katze',i,false));
  add('l-tee-kaffee',4,i=>overlap(100,70,60,'Kaffee','Tee',i>=2,true));
  add('l2c-prozentpunkte',4,i=>each(2,j=>txt(84,86+125*j,j?'neu':'vorher',paper,24)+each(2+j,k=>{
    const x=157+k*135,y=56+j*125,c=k===2?gold:mint;
    return motion(rect(x,y,128,64,c)+txt(x+64,y+31,i===3?'10 €':'1 %',ink,24),j*360+k*185);
  })));
  add('smld-mehrheit-40',3,i=>each(10,j=>{
    const x=59+j*58,c=j<4?gold:j<7||i?mint:sky;
    return motion(pawn(x,130,c,1.21),120*j);
  })+bracket(34,259,188,gold,840)+txt(146,243,'Berg',gold)+
    (i?bracket(265,606,188,mint,1180)+txt(426,243,'andere',mint):
      bracket(265,431,188,mint,1180)+bracket(439,606,188,sky,1480)));
  add('h2l-abstand-alter',3,i=>each(i?9:4,j=>{
    const x=68+j*63,c=j<3?mint:gold;
    return (j!==(i?8:3)?trace('M'+x+' 142h63',c,j*140):'')+motion(dot(x,142,8,paper),j*140)+
      ([0,3,8].includes(j)?motion(txt(x,93,j===0?'Tom':j===3?'Ina':'Ole',paper,26),140*j):'');
  })+bracket(68,257,170,mint)+txt(162,213,'3',mint)+(i?bracket(257,572,170,gold,500)+txt(411,213,'5',gold):'')+
    (i===2?trace('M68 252H572',paper,1360)+motion(txt(320,276,'8 Jahre',paper,23),1640):''));
  add('smld-gurke-laengs',2,i=>{
    const half=path('M-234 0Q-227 -52 -170 -52H170Q227 -52 234 0Z',green,5,'#bde887')+
      each(11,j=>at(-175+j*35,-20,path('M-8 0Q0 -7 8 0Q0 7 -8 0',paper,2,paper)));
    return at(320,134,slide(at(0,i?-21:0,half),0,i?21:0)+
      slide(at(0,i?21:0,'<g transform="scale(1 -1)">'+half+'</g>'),0,i?-21:0))+
      (i?trace('M87 134H553',gold):'')+bracket(86,554,228,gold)+txt(320,270,'20 cm',gold);
  });
  add('smld-chefin-azubi',2,i=>each(2,j=>{
    const x=203+234*j,y=115+j*49,c=j?mint:gold;
    return motion(pawn(x,y-34,c,1.51)+rect(x-84,y+13,168,113-49*j,c)+txt(x,y+47,j+1,ink,32)+
      txt(x,268,i?j?'Chefin':'Azubi':'?',paper,26),270*j);
  }));

  // Jede neue Spalte ist eine neue Möglichkeit. Dies zeigt, wann die erste Doppelung erzwungen ist.
  add('l2c-summe-elf',4,i=>each(5,j=>{
    const x=89+116*j,extra=i>=2&&j===4;
    return trace('M'+x+' 92V202',extra?gold:muted,j*90)+motion(badge(x,70,j+1,i?mint:paper,29),j*90)+
      motion(badge(x,221,10-j,extra?gold:i?muted:paper,29),extra?890:j*90+180)+
      (extra?motion(badge(x,148,11,gold),1510):'');
  }));
  add('l2c-teilbar',5,i=>{
    if(!i)return each(10,j=>motion(badge(49+j*60,146,j+11,mint,24),j*116));
    const chains=Array.from({length:10},(_,k)=>{
      const list=[1+2*k];
      while(list.at(-1)<=10)list.push(list.at(-1)*2);
      return list;
    });
    return chains.map((list,j)=>{
      const x=48+60*j;
      const active=i===1?j<4:i>=3?j===1:true;
      return each(list.length,k=>{
        const y=42+53*k,n=list[k],c=!active?muted:k===0?gold:mint;
        return (k?trace('M'+x+' '+(y-33)+'v14',active?mint:muted,80*j):'')+
          motion(badge(x,y,n,c,21),i===1?(list.length-k)*222:j*96+k*42);
      });
    }).join('')+(i>2?motion(txt(441,205,'3 × 2 × 2 = 12',gold,30),850):'');
  });
  const dow=['Mo','Di','Mi','Do','Fr','Sa','So'];
  const dayRow=(y,focus=-1)=>each(7,j=>txt(129+j*76,y,dow[j],j===focus?gold:paper,24));
  add('l2a-wochenende',5,i=>{
    if(i===0)return txt(154,48,'gestern')+txt(480,48,'heute')+each(2,j=>{
      const y=119+j*93;
      return txt(154,y,j?'ehrlich':'Lüge',j?mint:coral)+arrow(239,y,388,gold,300*j)+
        motion(txt(480,y,j?'Lüge':'ehrlich',j?coral:mint),480+j*300);
    });
    return dayRow(39,i===4?5:-1)+each(i>=3?2:1,k=>{
      const lies=j=>k?j===4:j>=5;
      const y=96+k*108;
      return txt(51,y,k?'Udo':'Ida')+each(7,j=>{
        const change=lies(j)!==lies((j+6)%7);
        return motion(badge(129+j*76,y,lies(j)?'L':'E',lies(j)?coral:mint),k*130+85*j)+
          (change||i===2&&j===6?mark(129+76*j,y+48,change,750+j*78):'');
      });
    })+(i===4?trace('M476 65V278H542V65Z',gold,1210,3):'')+
      (i<3?txt(320,246,'E = ehrlich      L = Lüge',paper,23):'');
  });
  add('h2l-montags-luegner',3,i=>dayRow(49)+trace('M87 73H613',muted)+txt(55,120,'Tom',paper,20)+txt(55,180,'Satz',paper,20)+
    each(7,j=>{
      const x=129+j*76,show=i===2||i===1&&j===0;
      return motion(txt(x,120,j?'ehrlich':'lügt',j?mint:coral,20),100*j)+
        (show?motion(txt(x,180,j?'falsch':'wahr',j?coral:mint,20),260+90*j)+mark(x,245,false,620+90*j):'');
    }));
  add('h2l-genau-ein-satz',3,i=>each(3,j=>{
    const x=134+j*185,d=(i===2?1:0)+j;
    return motion(txt(x,45,['gestern','heute','morgen'][j],paper,23)+
      rect(x-68,80,136,97,j===1?gold:paper)+rect(x-68,80,136,19,muted)+txt(x,135,dow[(d+6)%7],ink,34),j*180)+
      (i===2||j<2?motion(txt(x,224,['Satz 2','Satz 1','Satz 3'][j],paper,22),630+j*70)+
      mark(x,267,i===2?j===2:true,870+j*110):'')+(i===1&&j===2?motion(txt(x,235,'2 wahr',coral,24)+txt(x,268,'zu viele',coral,22),1150):'');
  }));
  add('l-monate-13',3,i=>each(12,j=>{
    const x=63+j%6*102,y=47+134*Math.floor(j/6);
    return txt(x,y,['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'][j],paper,23)+
      motion(pawn(x-(i===2&&j===7?21:0),y+53,mint,.91),j*90)+
      (i===2&&j===7?motion(pawn(x+21,y+53,gold,.91),1300,50,24):'');
  }));
  add('h2l-ja-nein-fragen',3,i=>{
    if(!i)return each(8,j=>motion(badge(58+75*j,147,j+1,j===7?mint:muted,27),j*145)+
      (j<7?trace('M'+(37+75*j)+' 168l42 -42',coral,240+j*145):''));
    const depth=i===1?1:3;
    return each(depth+1,row=>each(2**row,k=>{
      const x=(k+.5)*600/2**row+20,y=36+row*75,n=8/2**row,from=(Math.floor(k/2)+.5)*600/2**(row-1)+20;
      return (row?trace('M'+from+' '+(y-54)+'L'+x+' '+(y-22),muted,row*410-230,3):'')+
        motion(txt(x,y,n===1?k+1:(k*n+1)+'–'+(k+1)*n,row===depth?gold:mint,25),row*410+k*40);
    }));
  });
  add('l2b-spieltage',3,i=>{
    if(i===0)return each(6,j=>each(6,k=>{
      const x=114+j*83,y=40+k*44;
      return motion(j===k?dot(x,y,5,muted):txt(x,y,'ABCDEF'[j]+'–'+'ABCDEF'[k],mint,21),j*151+k*60);
    }));
    if(i===1)return each(5,j=>each(2,k=>motion(txt(112+104*j,94+k*111,k?'BCDEF'[j]+'–A':'A–'+'BCDEF'[j],k?mint:gold),j*140+k*470)))+path('M45 150H596',muted,2);
    const ring=[1,2,3,4,5];
    return each(10,j=>{
      const lineup=[0,...ring];
      ring.unshift(ring.pop());
      const x=80+j%5*119,y=29+148*Math.floor(j/5);
      return motion(path('M'+(x-37)+' '+(y+14)+'h74',muted,2)+txt(x,y,(j+1)+'.',gold,20)+each(3,k=>{
        const a='ABCDEF'[lineup[k]],b='ABCDEF'[lineup[5-k]];
        return txt(x,y+31+k*31,j<5?a+'–'+b:b+'–'+a,paper,22);
      }),j*143);
    });
  });
  add('smle-teams-haelfte',3,i=>each(6,k=>{
    const x=80+k*96;
    return motion(badge(x,82,'ABCDEF'[k],k?mint:gold,32),k*95)+
      (i&&k?motion(txt(x,192,'A–'+'ABCDEF'[k],paper,23),480+k*95):'');
  })+(i===2?trace('M368 222V270',coral,1090)+motion(txt(318,249,'2',gold)+txt(417,249,'3',gold),1230):''));
  add('smld-namensberufe',3,i=>{
    const names=['Koch','Maler','Bäcker'];
    return txt(84,39,'Name',muted,23)+each(3,j=>txt(222+157*j,39,names[j],gold,23))+
      path('M17 66H620M146 17V281',muted,2)+each(3,j=>{
        const y=104+j*69;
        return txt(76,y,names[j],paper,23)+each(3,k=>{
          const x=222+157*k;
          const keep=!j&&k===2||i===2&&(j===1&&k===0||j===2&&k===1);
          const off=j===k||!j&&k===1||i>=1&&k===2&&j||i===2&&j===2&&!k;
          return keep||off?mark(x,y,keep,keep?780:160*k):dot(x,y,6,muted);
        });
      });
  });
  add('st26-karten',4,i=>{
    const order=['ABCDE','CDEB','EBD','BD'][i],prev=['ABCDE','ABCDE','CDEB','EBD'][i];
    const card=(x,y,n)=>at(x,y,rect(-33,-40,66,80,n==='E'?gold:mint)+txt(0,0,n,ink,34));
    return txt(66,86,'Stapel',paper,20)+txt(66,228,'Ablage',paper,20)+
      each(order.length,k=>{
        const n=order[k],a=prev.indexOf(n),x=150+103*k;
        const item=card(x,84,n);
        return i&&a===1&&i<3?slide(slide(item,0,53,950,480),103*(a-k),-53,410,660):slide(item,(a-k)*103,0,540);
      })+each(i,k=>{
        const x=150+103*k;
        return slide(card(x,223,'ACE'[k]),k===i-1?150-x:0,k===i-1?-139:0,80,540);
      });
  });
  add('t-bundle',3,i=>each(7,k=>{
    const x=59+k*87,free=i&&k%3===2;
    return motion(at(x,113,path('M-34 -43H34L24 42H-24Z',paper,2,free?gold:mint)+rect(-39,-48,78,11,paper)+
      txt(0,1,free?'0':i===2?'60':'',ink,25)),k*160)+
      (free?motion(txt(x,205,'frei',gold,23),1100):'');
  })+bracket(21,270,238,mint,530)+bracket(281,532,238,mint,910));
  add('t-pancakes',4,i=>{
    const pan=(x,y,a,b)=>at(x,y,rect(86,-10,49,20,muted)+rect(-92,-58,189,116,muted,52)+
      rect(-85,-51,175,102,ink,48)+[a,b].map((v,j)=>v?dot(-37+j*78,0,32,v[1]==='1'?gold:'#dd9055')+
        txt(-37+j*78,1,v,ink,23):'').join(''));
    if(!i)return motion(pan(150,130,'A1','B1'))+motion(pan(447,130,'C1',''),430)+txt(150,241,'2 min')+txt(447,241,'2 min');
    if(i===1)return each(3,k=>each(2,j=>motion(dot(144+174*k,75+j*139,52,j?'#dd9055':gold)+
      txt(144+174*k,75+j*139,'ABC'[k]+(j+1),ink,28),k*220+j*150)));
    return each(i===2?2:3,k=>motion(at(108+k*208,139,pan(0,0,...[['A1','B1'],['A2','C1'],['B2','C2']][k]),.825)+
      txt(108+k*208,246,(k+1)+'. Minute',paper,22),570*k));
  });
  function draw(q,step,index,steps) {
    const scene=scenes.get(q?.id);
    if(!scene||q.cat!=='Logik'||q.wechsel||q.svg||!step||!Number.isInteger(index)||index<0||index>=scene.n)return null;
    const count=Array.isArray(steps)?steps.length:steps?.steps?.length??steps;
    if(count!=null&&count!==scene.n)return null;
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 640 300');
    svg.setAttribute('width','100%');
    svg.setAttribute('height','100%');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',step.text);
    svg.setAttribute('font-family','system-ui,sans-serif');
    svg.setAttribute('font-weight','650');
    svg.innerHTML=skin+scene.render(index);
    return svg;
  }
  root.SMLLogikplus={draw};
})(window);
