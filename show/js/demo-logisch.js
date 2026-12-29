// Eigene, schrittweise Beweisbilder für die Logiktafel. Die Endlage ist immer ohne Bewegung lesbar.
(function(root) {
  'use strict';
  const ns='http://www.w3.org/2000/svg';
  const paper='#fff6dd', mint='#89ebce', gold='#ffd074', coral='#ff9b89', sky='#93ceff', ink='#082c2a', muted='#659a94';
  const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const at=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const rect=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const path=(d,c=mint,w=4,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const txt=(x,y,v,c=paper,size=26)=>`<text x="${x}" y="${y+size*.34}" font-size="${size}" fill="${c}" text-anchor="middle">${v}</text>`;
  const motion=(s,d=0,x=0,y=14,t=440,effect='appear')=>`<g class="slg-${effect}" style="--slg-x:${x}px;--slg-y:${y}px;animation-delay:${d}ms;animation-duration:${t}ms">${s}</g>`;
  const slide=(s,x,y,d=0,t=950)=>motion(s,d,x,y,t,'move');
  const trace=(d,c,delay=0,w=4)=>motion(path(d,c,w),delay,0,0,660,'ink');
  const arrow=(x,y,end,c=gold,d=0)=>trace('M'+x+' '+y+'H'+end,c,d)+motion(path('M'+(end-12)+' '+(y-10)+'l12 10 -12 10',c),d+270,0,0);
  const mark=(x,y,ok,d=0)=>motion(at(x,y,dot(0,0,17,ok?mint:coral)+path(ok?'M-9 0l6 7 12 -14':'M-7 -7L7 7M7 -7L-7 7',ink,4)),d);
  const pawn=(x,y,c,s=1)=>at(x,y,path('M-16 20Q-11 0 -5 -3H5Q11 0 16 20Z',c,2,c)+
    dot(0,-12,11,c)+rect(-19,18,38,7,c,3)+dot(-3,-16,3,paper),s);
  const bracket=(a,b,y,c,d=0)=>trace('M'+a+' '+y+'v11H'+b+'v-11',c,d,3);
  const skin=`<style>
  @keyframes slg-entry{from{opacity:0;transform:translate(var(--slg-x),var(--slg-y))}to{opacity:1;transform:translate(0,0)}}
  @keyframes slg-motion{from{transform:translate(var(--slg-x),var(--slg-y))}to{transform:translate(0,0)}}
  @keyframes slg-stroke{from{stroke-dasharray:0 1100}to{stroke-dasharray:1100 1100}}
  @media(prefers-reduced-motion:no-preference){
    .slg-appear,.slg-move,.slg-ink{animation-fill-mode:both;animation-timing-function:cubic-bezier(.27,.64,.31,1)}
    .slg-appear{animation-name:slg-entry}.slg-move{animation-name:slg-motion}.slg-ink{animation-name:slg-stroke}
    .ws-paused .slg-appear,.ws-paused .slg-move,.ws-paused .slg-ink{animation-play-state:paused!important}
    .calm .slg-appear,.calm .slg-move,.calm .slg-ink{animation:none!important}
  }
  </style>`;
  const scenes=new Map();
  function add(id,n,render){scenes.set(id,{n,render});}

  // Die Start- und Zielpositionen der Figuren bleiben an die Bahn gebunden.
  function runner(x,y,c) {
    return at(x,y,path('M-2 -3l-17 20 -20 -6M-2 -3l19 11 8 19',c,9)+
      path('M7 -25L-2 -3',c,14)+path('M-19 -9l13 -16 22 13 14 -11',c,7)+dot(14,-41,10,c)+
      path('M-39 11l2 7M25 27h9',paper,5));
  }
  const lane=y=>path('M28 '+y+'H612',muted,2);
  add('race',3,i=>each(3,k=>lane(105+88*k))+
    runner(529,68,mint)+txt(594,63,'1.',mint,32)+
    slide(runner(i?220:364,153,paper),i===1?144:0,0,150)+
    slide(runner(i?364:220,241,gold)+txt(i?432:288,231,'du',gold,27),i===1?-144:0,0,150)+
    (i?motion(txt(526,231,'2. Platz',gold,27),1000):txt(428,145,'2.'))+
    (i===2?motion(txt(466,40,'vorn',mint,21),360):''));
  add('hfa-vorsprung',3,i=>{
    const x=m=>i===2?146+(m-90)*41:166+m*4.1;
    const a=i===1?90:100,b=i===2?99:90;
    const start=i===2?90:0;
    return lane(141)+lane(247)+each(2,j=>txt(53,101+j*104,j?'Ben':'Anna',j?mint:gold,26))+
      (i===2?[90,95,99,100]:[-10,0,50,90,100]).map(m=>path('M'+x(m)+' 62V251',m===100?paper:muted,m===100?4:1.6)+
        txt(x(m),m===99||m===-10||i!==2&&m===90?273:35,m,paper,22)).join('')+
      txt(64,35,'Meter',paper,21)+
      each(2,j=>{
        const finish=x(j?b:a),y=106+j*104,from=x(i===1&&!j?-10:start),c=j?mint:gold;
        return at(finish,y,`<g class="slg-move" style="--slg-x:${from-finish}px;--slg-y:0px;animation-duration:1950ms;animation-timing-function:linear">`+
          dot(0,0,15,c)+path('M-4 -6l7 6 -7 6',ink,3)+'</g>');
      });
  });
  add('queue',3,i=>{
    const x=j=>44+46*j;
    return each(13,j=>j>6&&!i?'':motion(pawn(x(j),140,j===6?gold:j<6?mint:sky),i===1?(12-j)*95:j*74))+
      txt(320,187,'Peter',gold,23)+bracket(27,337,72,mint)+txt(183,44,'von vorn',mint)+
      each(7,j=>motion(txt(x(j),99,j+1,j===6?gold:paper,21),j*90))+
      (i?bracket(303,613,228,sky)+txt(463,270,'von hinten',sky)+
        each(7,j=>motion(txt(x(12-j),218,j+1,j===6?gold:paper,21),j*90)):'');
  });
  add('l2b-vordraengeln',3,i=>{
    const shift=i===2?112:0;
    return txt(86,65,'Kasse',mint)+path('M126 91H43l18 -15M43 91l18 15',mint)+
      each(4,j=>{
        const x=86+112*j+(j?shift:0),c=j===1?gold:i&&j>1?muted:mint;
        return slide(pawn(x,170,c,1.36)+(j===1?txt(x,235,'du',gold):''),j?-shift:0,0,80);
      })+slide(pawn(198,i===2?170:55,sky,1.36),0,i===2?-115:0,490)+
      (i===2?bracket(57,227,218,mint,1170)+motion(txt(142,263,'2 davor',mint),1300):txt(281,54,'neu',sky));
  });
  add('l2b-vorletzter',2,i=>each(10,j=>{
    const x=54+59*j,c=j===9?mint:i&&j===8?gold:muted;
    return motion(pawn(x,143,c,1.1)+txt(x,212,j+1,c),j*85);
  })+motion(txt(497,49,i?'Jonas':'Letzter',i?gold:mint,29)+path(i?'M502 72L526 103':'M534 72L585 103',i?gold:mint),870));
  add('l2b-vor-hinter',4,i=>{
    const last=i===3;
    if(i===0)return each(22,j=>motion(pawn(45+j%11*55,84+118*Math.floor(j/11),paper,.87),58*j));
    const grid=each(21,j=>{
      const row=Math.floor(j/7),col=j%7;
      const x=last?35+(j+(j>=7?1:0))*27:47+62*col,y=last?140:55+91*row;
      const item=pawn(x,y,i===1?paper:row?sky:mint,last?.61:1);
      if(i===1)return slide(item,45+j%11*55-x,84+118*Math.floor(j/11)-y,j*31);
      return last?slide(item,47+62*col-x,55+91*row-y,j*32):motion(item,row*300+col*58);
    });
    if(last)return grid+slide(pawn(224,140,gold,.72)+txt(224,82,'Mia',gold),300,0,20)+
      bracket(22,208,173,mint,1350)+bracket(240,617,173,sky,1350)+motion(txt(110,220,'7 davor',mint)+txt(438,220,'14 dahinter',sky),1600);
    return grid+slide(pawn(538,146,gold,1.35),i===1?57:0,i===1?56:0)+motion(txt(538,217,'Mia',gold),620)+
      (i===2?each(3,j=>motion(txt(460,55+91*j,7,j?sky:mint),j*280)):'');
  });
  add('l2b-reihe-nachbar',4,i=>{
    const occupied=[[1,3,5,7,9],[5],[2,5,8],[2,5,8,10]][i];
    const x=n=>50+(n-1)*60;
    return each(10,j=>{
      const n=j+1,seat=occupied.includes(n),covered=occupied.some(k=>Math.abs(k-n)<=1);
      const c=seat?gold:covered?mint:i===2?coral:muted;
      return at(x(n),155,rect(-22,-19,44,35,c,10)+path('M-16 16v16M16 16v16',c,5)+rect(-22,-47,44,24,c,6)+
        txt(0,63,n,c,25)+(seat?motion(pawn(0,-22,ink,.87),j*75,0,-68):''));
    })+occupied.map((n,j)=>{
      const a=x(Math.max(1,n-1)),b=x(Math.min(10,n+1));
      return motion(path('M'+a+' 99v-18H'+b+'v18',mint,3)+dot(x(n),81,6,gold),580+j*190);
    }).join('')+(i===2?motion(txt(561,49,'frei',coral)+path('M573 67l17 31',coral),1280):'');
  });

  // Die Becher heben sich über der vermuteten Münze. Die Wahrheitswerte folgen aus ihrer Lage.
  add('h2l-drei-becher',3,i=>{
    const pick=[0,2,1][i],values=[pick===0,pick!==1,pick!==0];
    return path('M37 189H603',muted,3)+each(3,j=>{
      const x=120+200*j,c=pick===j?gold:mint;
      const cup=path('M-51 83L-36 8Q0 -4 36 8L51 83Z',c,4,'#184d4b')+
        path('M-30 20L-37 67',paper,3)+rect(-59,80,118,10,c)+txt(0,47,j+1,c,34);
      const coin=at(x,162,dot(0,0,18,gold)+dot(0,0,13,'#966526')+dot(0,0,10,gold));
      return (j===pick?coin:'')+at(x,30,slide(cup,0,68,100+j*130,780))+
        txt(x,221,['Hier','Nicht hier','Nicht unter 1'][j],paper,23)+mark(x,268,values[j],1230+j*300);
    });
  });
  const shirt=(c)=>path('M-16 -23Q0 -6 16 -23L38 -10 28 8 19 3 19 26H-19V3L-28 8 -38 -10Z',paper,2,c);
  add('l-farben',3,i=>{
    const colors=['#ff8179','#7fc0ff','#7fe3af'],chosen=[1,2,0];
    const decided=[1,0,2].slice(0,i+1);
    return each(3,col=>at(221+160*col,41,shirt(colors[col]),.72)+
      txt(221+160*col,88,['Rot','Blau','Grün'][col],colors[col],22))+
      each(3,row=>{
        const y=128+64*row;
        return txt(74,y,['Anna','Ben','Cem'][row],decided.includes(row)?gold:paper)+
          each(3,col=>{
            const x=221+160*col,off=(row===1&&col<2)||(row===0&&col===0);
            const used=decided.some(j=>j!==row&&chosen[j]===col);
            if(chosen[row]===col&&decided.includes(row))return slide(at(x,y,shirt(colors[col]),.75),0,row===[1,0,2][i]?41-y:0,590);
            if(off||used)return motion(at(x,y,path('M-10 -10L10 10M10 -10L-10 10',off?coral:muted,5)),used&&!off?1380:100+180*col);
            return dot(x,y,6,muted);
          });
      });
  });
  function evidence(names,rows,points) {
    const pitch=430/names.length,x=j=>146+pitch*(j+.5);
    return txt(70,44,'Wer war’s?',paper,22)+each(names.length,j=>txt(x(j),44,names[j],mint,24))+
      path('M12 76H628',muted,2)+each(rows.length,k=>{
        const [name,truth,ok]=rows[k],y=rows.length===1?155:131+k*98,d=k*790;
        return motion(txt(70,y,name,gold,26),d)+
          truth.map((v,j)=>v===null?txt(x(j),y,'?',muted,30):mark(x(j),y,v,d+200+j*155)).join('')+
          (ok==null?'':motion(txt(604,y,ok?'✓':'×',ok?mint:coral,36),d+970));
      })+(points?motion(txt(320,268,points,gold,22),950):'');
  }
  add('l2a-dora',5,i=>{
    const names=['Ali','Bea','Cem','Dora'];
    const test=who=>[who!=='Bea',who==='Cem',who!=='Dora',who==='Bea'];
    if(i===0)return each(4,j=>{
      const x=89+154*j;
      return motion(pawn(x,86,mint,1.35)+txt(x,152,names[j])+txt(x,220,'?',muted,35),240*j);
    });
    if(i===1)return evidence(names,[['?', [true,null,null,false]],['?', [false,null,null,true]]]);
    if(i===2)return evidence(names,[['Bea',[false,null,null,true]]],'Annahme');
    if(i===3)return evidence(names,[['Bea',test('Bea'),false]],'Zwei wahre Aussagen');
    return evidence(names,[['Bea',test('Bea'),false],['Dora',test('Dora'),true]]);
  });
  add('h5l-keks',3,i=>{
    const biscuit=dot(0,0,31,gold)+each(5,j=>dot(19*Math.cos(j*1.257),19*Math.sin(j*1.257),5,'#855329'))+dot(0,0,5,'#855329');
    if(!i)return pawn(120,126,mint,1.8)+pawn(520,126,mint,1.8)+txt(120,215,'Lea')+txt(520,215,'Tom')+
      motion(at(320,126,biscuit))+txt(320,213,'?',gold,31);
    return each(2,j=>txt(220+j*200,39,j?'Tom':'Lea'))+each(2,j=>{
      const y=118+j*115,x=220+200*j;
      return slide(at(x,y-25,biscuit,.72),320-x,0,j*730,670)+
        mark(220,y+23,j===1,580+j*730)+mark(420,y+23,j===0,790+j*730)+
        (i===2?motion(txt(547,y,'passt',mint),1540+j*220):'');
    });
  });
  // Anordnungen aus den tatsächlich zulässigen Permutationen statt einer vorberechneten Summe.
  const permutations=a=>a.length?a.flatMap(v=>permutations(a.filter(w=>w!==v)).map(p=>[v,...p])):[[]];
  const seats=permutations([1,2,3,4]).filter(p=>p.every((v,k)=>v!==k+1));
  const childColors=[gold,mint,sky,'#dfbaff'];
  function assignment(p,x,y,s,d) {
    return at(x,y,each(4,j=>at(j*53,0,
      path('M-20 23H20M-15 24V33M15 24V33',muted,4)+
      txt(0,54,j+1,paper,22)+(p[j]?motion(dot(0,-5,20,childColors[p[j]-1])+txt(0,-5,p[j],ink,24),d+95*j,0,-20):''))),s);
  }
  add('l2b-alter-platz',5,i=>{
    if(!i)return assignment([1,2,3,4],151,125,2.1,0)+each(4,j=>trace('M'+(114+j*111)+' 149l73 -73',coral,680+j*150,6));
    if(i===1)return assignment([0,1,0,0],151,128,2.1,220)+each(2,j=>dot(373+111*j,118,8,muted))+
      trace('M146 99Q200 10 258 72',gold,350)+motion(path('M239 66l20 7 -2 -22',gold),780);
    const valid=seats.filter(p=>p[1]===1);
    if(i===2)return assignment(valid.find(p=>p[0]===2),151,116,2.1,110)+bracket(333,529,248,mint,810);
    if(i===3)return valid.map((p,j)=>assignment(p,242,42+j*94,.96,j*410)).join('');
    return each(3,col=>seats.filter(p=>p[col+1]===1).map((p,row)=>assignment(p,35+col*212,44+row*94,.93,col*520+row*110)).join(''));
  });
  const books=permutations([1,2,3]);
  function book(n){
    return rect(-27,-34,54,68,childColors[n-1],5)+rect(-21,-32,4,64,ink,1)+txt(4,0,n,ink,28);
  }
  add('hfb-hefte',4,i=>{
    if(i===3)return books.map((p,k)=>{
      const matches=p.filter((v,j)=>v===j+1).length;
      return at(75+320*(k%2),52+99*Math.floor(k/2),each(3,j=>motion(at(58*j,0,book(p[j]),.8),k*170+j*65,0,-12))+
        motion(txt(185,0,matches+' ✓',matches===3?mint:paper),600+k*185));
    }).join('');
    return each(3,j=>{
      const x=125+195*j,placed=i===2||i===1&&j<2;
      return pawn(x,58,childColors[j],1.2)+txt(x,117,'Kind '+(j+1),paper,23)+
        slide(at(x,placed?186:240,book(j+1)),0,placed?54:0,200+190*j)+
        (placed?mark(x,262,true,950+200*j):txt(x,171,'?',muted,28));
    });
  });

  // Senkrecht übereinander stehen die zeitgleichen Läuferinnen. Die Reihenfolge innerhalb der Raute zählt nicht.
  const initials=['A','B','C'];
  function result(groups,x,y,k=1) {
    return at(x,y,groups.map((set,j)=>{
      const u=(j-(groups.length-1)/2)*51;
      return each(set.length,r=>{
        const v=set[r],yy=(r-(set.length-1)/2)*35;
        return at(u,yy,dot(0,0,16,childColors[v])+txt(0,0,initials[v],ink,21));
      });
    }).join(''),k);
  }
  add('l2b-gleichstand',5,i=>{
    const regular=permutations([0,1,2]).map(p=>p.map(v=>[v]));
    const ties=[0,1,2].map(n=>[0,1,2].filter(v=>v!==n));
    const duos=ties.flatMap((p,j)=>[[p,[j]],[[j],p]]);
    if(i===1)return each(3,j=>motion(result([ties[j]],120+j*200,146,2.4),j*330));
    if(i===3)return motion(result([[0,1,2]],320,150,2.6));
    if(i===4)return each(6,j=>motion(result(regular[j],100+175*(j%3),38+60*Math.floor(j/3),1.08),80*j))+
      each(6,j=>motion(result(duos[j],100+175*(j%3),160+88*Math.floor(j/3),1.07),630+80*j))+
      motion(result([[0,1,2]],590,144,1.3),1310)+path('M539 24V277',muted,2);
    return each(6,j=>motion(result(i===0?regular[j]:duos[j],166+305*(j%2),51+98*Math.floor(j/2),i?1.31:1.55),200*j))+
      path('M320 16V282',muted,2);
  });
  function node(x,y,label,c=paper,k=1) {
    return at(x,y,pawn(0,-22,c,1.06)+txt(0,31,label,c,25),k);
  }
  add('h3b-blickkette',3,i=>{
    const married=[true,i===0?null:i===1,false];
    return each(3,j=>{
      const x=111+209*j,c=married[j]===null?paper:married[j]?gold:mint;
      return node(x,103,['Anna','Ben','Clara'][j],c,1.25)+
        (married[j]?at(x,192,path('M-8 -14a15 15 0 1 1 -.01 0M8 -14a15 15 0 1 1 -.01 0',gold,4)):
          married[j]===null?txt(x,193,'?',paper,30):path('M'+(x-12)+' 193h24',mint))+
        txt(x,246,married[j]===null?'offen':married[j]?'verheiratet':'unverheiratet',c,22);
    })+each(2,j=>arrow(155+j*209,79,276+j*209,i&&married[j]&&!married[j+1]?gold:muted,j*400))+
      (i?bracket(i===1?251:43,i===1?593:388,266,gold,810):'');
  });
  add('h2l-ringschluss',3,i=>{
    const names=['Ina','Tom','Ole'];
    if(!i)return node(322,63,'Ina',gold)+node(510,212,'Tom',mint)+node(136,212,'Ole',sky)+
      trace('M369 49Q483 52 504 147',mint)+motion(path('M488 132L504 147 511 125',mint),320)+
      trace('M472 199H176',mint,460)+motion(path('M192 187L176 199 192 211',mint),850)+
      trace('M136 147Q157 50 277 49',coral,960)+motion(path('M261 36L276 49 261 61',coral),1380)+
      motion(txt(320,144,'älter als',paper,24),400);
    return each(3,j=>slide(node(116+j*205,141,names[j],childColors[j],1.22),[206,189,-390][j],[ -78,71,71 ][j],0,940))+
      each(2,j=>arrow(164+205*j,113,272+205*j,gold,890+j*250))+
      motion(txt(320,45,'älter als',paper,25),880)+
      (i===2?trace('M526 207V255H116V207',coral,1190)+motion(path('M104 222L116 207 128 222',coral),1720)+mark(320,255,false,1910):'');
  });
  add('l-aelteste-offen',3,i=>{
    if(!i)return node(143,147,'Paul',gold,1.45)+node(497,147,'Kim',mint,1.45)+motion(txt(320,142,'?',paper,64));
    if(i===1)return node(143,84,'Paul',gold)+node(497,84,'Kim',mint)+node(320,234,'Eva',sky)+
      trace('M143 142Q143 187 268 202',gold,130)+trace('M497 142Q497 187 372 202',mint,490)+txt(320,98,'älter als',paper,25);
    return txt(110,36,'älter',gold,23)+txt(526,36,'jünger',sky,23)+each(2,j=>{
      const y=108+127*j;
      return node(102,y,j?'Kim':'Paul',j?mint:gold)+node(320,y,j?'Paul':'Kim',j?gold:mint)+
        node(538,y,'Eva',sky)+arrow(158,y-13,260,gold,j*580)+arrow(380,y-13,479,mint,j*580+300);
    });
  });
  add('l-urgross',3,i=>{
    const names=['ich','Mutter','Großvater','Urgroßmutter'];
    return each(i+2,j=>{
      const x=52+j*159,y=241-j*62;
      return motion(node(x,y,names[j],j===i+1?gold:mint,j===3?.9:1),j*380)+
        (j?trace('M'+(x-114)+' '+(y+48)+'Q'+(x-117)+' '+(y-17)+' '+(x-42)+' '+(y-17),mint,j*380-180):'');
    });
  });
  add('l2a-tante-tim',3,i=>{
    return node(320,55,'Karl',paper,.92)+node(164,150,'Annas Mutter',gold,.92)+node(164,256,'Anna',mint,.9)+
      node(476,256,'Tim',mint,.9)+trace('M320 99H164v10',gold)+trace('M164 188v27',gold,270)+
      (!i?trace('M202 191L431 223',coral,620)+mark(317,208,false,1070):
        motion(node(476,150,'Tims Vater',sky,.92),350)+trace('M320 99H476v10',sky,110)+trace('M476 188v27',sky,690))+
      (i===2?motion(txt(320,135,'Geschwister',paper,21),730)+trace('M245 190Q334 235 436 230',gold,1190)+motion(txt(320,260,'Tante',gold),1550):'');
  });
  add('l-ahnen',3,i=>{
    const pos=(row,j)=>[(j+.5)*608/2**row+16,267-57*row];
    if(!i)return pawn(320,249,mint,1.08)+each(2,j=>trace('M320 221L'+(190+260*j)+' 165',muted,110)+
      motion(pawn(190+260*j,149,paper,.88),200))+each(4,j=>{
        const x=125+130*j;
        return trace('M'+(190+260*Math.floor(j/2))+' 125L'+x+' 78',muted,360+j*100)+motion(pawn(x,53,gold,.94),520+j*100);
      });
    let lines='',people='';
    for(let row=0;row<=4;row++){
      const n=2**row;
      for(let j=0;j<n;j++){
        const [x,y]=pos(row,j),c=row===4?gold:row===2?mint:paper;
        if(row){
          const [a,b]=pos(row-1,Math.floor(j/2));
          lines+=trace('M'+a+' '+b+'L'+x+' '+y,muted,150*row+37*j,2.5);
        }
        people+=motion(pawn(x,y,c,row===4?.64:.74),190*row+43*j,0,7);
      }
    }
    return lines+people+each(4,j=>bracket(21+152*j,163+152*j,7,gold,1260+j*110))+(i===2?motion(txt(82,225,'4 × 4',gold,24),1720):'');
  });
  add('l-fuenf-schwestern',3,i=>{
    const top=each(5,j=>pawn(78+121*j,65,mint,1.15)+txt(78+121*j,117,'S'+(j+1),paper,22));
    if(!i)return top+each(5,j=>motion(pawn(78+121*j,205,gold,1.14)+txt(78+121*j,265,'?',gold,25),j*140));
    return top+each(5,j=>trace('M'+(78+121*j)+' 141Q'+(78+121*j)+' 172 320 198',mint,j*130))+
      (i===1?each(5,j=>slide(pawn(320,222,gold),121*(j-2),-17,120,1050)):pawn(320,222,gold))+
      motion(txt(320,273,'Bruder',gold),1130);
  });
  add('h1b-brueder-soehne',2,i=>{
    return node(320,60,'Eltern',paper,.95)+each(4,j=>{
      const x=95+j*150;
      if(!i&&j===2)return motion(txt(x,192,'?',gold,42));
      return trace('M320 110H'+x+'V160',j===3?sky:mint,160*j)+
        motion(node(x,215,['Bruder','Bruder','Jonas','Schwester'][j],j===3?sky:j===2?gold:mint),240+j*160);
    })+(i?bracket(44,452,270,gold,1060):'');
  });


  // Alle Zahlen bezeichnen die Stärke vor der Auslosung, nicht das Turnierergebnis.
  add('h2l-zweitbester',3,i=>{
    const seed=i===2?[1,2,7,8,3,4,5,6]:[1,8,5,4,3,6,7,2];
    let row=seed,html='',lines='';
    for(let r=0;r<(i?4:1);r++){
      const gap=260/row.length,x=54+137*r;
      row.forEach((v,j)=>{
        const y=25+(j+.5)*gap;
        const c=v===1?gold:v===2?mint:paper;
        if(r){
          const ys=y-gap/4,ye=y+gap/4;
          lines+=motion(path('M'+(x-120)+' '+ys+'h48V'+ye+'h-48M'+(x-72)+' '+y+'h49',muted,2.5),460*r-210);
        }
        html+=motion(at(x,y,dot(0,0,r===3?28:r===0?15:19,c)+txt(0,0,v,ink,r===3?31:21)),r*460+j*48,-17,0);
      });
      row=Array.from({length:row.length/2},(_,j)=>Math.min(row[j*2],row[j*2+1]));
    }
    const key=txt(i?555:326,i?35:100,'1 · Bester',gold,22)+txt(i?520:326,i?263:187,'2 · Zweitbester',mint,22);
    return lines+html+key+(i===2?motion(path('M32 54l44 38M32 92l44 -38',coral,4),620):'');
  });
  // Die gestrichene Voraussetzung würde die bereits ausgeschlossene Folge erzwingen.
  function implications(names,states,i,trip){
    return each(3,j=>{
      const x=111+209*j,c=states[j]===null?paper:states[j]?mint:coral;
      const symbol=states[j]===null?txt(x,235,'?',muted,32):mark(x,235,states[j],j===2-i?840:30);
      return node(x,126,names[j],c,1.3)+symbol;
    })+(trip?
      trace('M111 62V40H320V62',gold)+txt(214,17,'entweder oder',gold,20)+arrow(365,99,484,mint,190):
      arrow(156,99,275,mint,160)+path('M369 99H477M477 81v36',coral,5))+
      (i===1?trace('M493 235H360',gold,200)+motion(path('M374 226l-15 9 15 9',gold),510):
       i===2?trace('M281 235H150',gold,200)+motion(path('M164 226l-15 9 15 9',gold),510):'');
  }
  add('l-wer-kommt',3,i=>implications(['Ina','Jo','Kai'],[i===2?false:null,i?false:null,true],i,false));
  add('l2a-entweder-oder',3,i=>implications(['Ida','Jan','Kim'],[i===2?true:null,i?false:null,false],i,true));
  add('h2l-mindestens-katzen',3,i=>{
    const cat=path('M-17 0L-17 -19 -6 -11Q0 -13 6 -11L17 -19 17 0Q17 16 0 16T-17 0Z',gold,2,gold)+
      dot(-7,0,2.4,ink)+dot(7,0,2.4,ink)+path('M-2 6h4l-2 2Z',ink,2);
    const rows=i===0?[3]:i===1?[0,2,3]:[0,1,2,3];
    return each(3,k=>txt(277+115*k,32,'≥ '+(k+1),paper,26))+txt(91,32,'Katzen',gold,24)+
      txt(601,32,'wahr',mint,21)+path('M15 57H625',muted,2)+rows.map((n,k)=>{
        const y=171+(k-(rows.length-1)/2)*56;
        return (n?each(n,j=>motion(at(88+(j-(n-1)/2)*48,y,cat),k*240+j*115)):txt(88,y,0,gold))+
          (n===3?txt(177,y,'+',gold):'')+each(3,j=>mark(277+115*j,y,n>j,k*260+220+170*j))+
          motion(txt(601,y,n,n===1?mint:coral,26),k*260+930);
      }).join('');
  });
  // Ein möglicher zweiter Stammbaum genügt, um eine behauptete Eindeutigkeit zu widerlegen.
  add('h5l-einziger-bruder',2,i=>{
    const branch=(x,y,names,d)=>motion(at(x,y,path('M-98 -59H98M-98 -59v24M98 -59v24'+(names.length===3?'M0 -59v24':''),muted,3)+
      names.map((name,j)=>node(-98+196*j/(names.length-1),0,name,name==='Ben'?gold:mint,.89)).join('')),d);
    return !i?branch(320,142,['Ben','Sara'],0)+motion(txt(320,243,'Weitere Schwester?',gold,24),640):
      branch(155,146,['Ben','Sara'],0)+path('M300 37V263',muted,2)+
      branch(470,146,['Ben','Sara','?'],480)+motion(txt(470,238,'+ 1 Schwester',mint,23),950)+txt(155,238,'2 Kinder',mint,24);
  });
  add('l2a-stiefbruder',2,i=>node(161,72,'Noras Mutter',mint)+node(479,72,'Leos Vater',gold)+
    node(161,231,'Nora',mint)+node(479,231,'Leo',gold)+
    trace('M161 131V178',mint)+trace('M479 131V178',gold)+
    motion(at(320,52,path('M-9 -18a18 18 0 1 1 -.01 0M9 -18a18 18 0 1 1 -.01 0',gold,5)),360)+
    path('M201 52H280M360 52H439',paper,3)+
    (i===1?trace('M240 132L400 190M400 132L240 190',muted,320)+mark(320,161,false,780):
      motion(txt(320,239,'Stiefgeschwister',paper,23),1040)));
  add('l-tante-schwester',3,i=>{
    return node(320,239,'Tom',paper)+node(224,79,'Mutter',mint)+node(416,79,'Vater',sky)+
      path('M224 136v22H416V136M320 158v33',muted,3)+
      node(70,79,i===2?'Lisa':'Lisa?',gold)+trace('M105 57H183',gold,200)+
      (i<2?node(570,79,'Lisa?',i===1?muted:gold)+trace('M455 57H535',gold,390):'')+
      (i===1?mark(496,57,false,900):i===2?bracket(40,201,146,gold,680)+motion(txt(129,206,'Schwestern',gold,23),1090):'');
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
  root.SMLLogisch={draw};
})(window);
