// Ergänzende Objektbeweise für die Zahlenfragen. Die Animation endet immer
// auf dem geprüften Stand des jeweiligen Schritts und benötigt keine Timer.
(function (root) {
  'use strict';
  const C='#fff7e2', G='#ffd377', M='#8febcc', B='#98d6fa', R='#ffaaa1', D='#265756', K='#092f2e';
  const each=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
  const box=(x,y,w,h,c=D,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c=C,w=3,fill='none',attr='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}" ${attr}/>`;
  const line=(x,y,u,v,c,w,attr)=>path('M'+x+' '+y+' L'+u+' '+v,c,w,'none',attr);
  const text=(x,y,s,c=C,f=31)=>`<text x="${x}" y="${y+f*.34}" fill="${c}" font-size="${f}">${s}</text>`;
  const place=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  const chip=(x,y,s,c=M,w=69,h=56,f=30)=>box(x-w/2,y-h/2,w,h,c,9)+text(x,y,s,c===D?C:K,f);
  const motion=`<style>
    @keyframes zpAppear{from{opacity:0}to{opacity:1}}
    @keyframes zpMove{from{transform:translate(var(--zx),var(--zy))}to{transform:translate(0,0)}}
    @keyframes zpTurn{from{transform:rotate(0)}to{transform:rotate(180deg)}}
    @keyframes zpMirror{from{transform:scaleX(1)}to{transform:scaleX(-1)}}
    @keyframes zpRise{from{transform:scaleY(0)}to{transform:scaleY(1)}}
    @keyframes zpDrain{from{transform:scaleY(1)}to{transform:scaleY(0)}}
    @keyframes zpGone{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1)}}
    .sml-zplus .zp{animation:var(--za) var(--zt) cubic-bezier(.27,.58,.2,1) var(--zs) both}
    .ws-paused .sml-zplus .zp{animation-play-state:paused}
    .calm .sml-zplus .zp{animation:none}
    @media(prefers-reduced-motion:reduce){.sml-zplus .zp{animation:none}}
  </style>`;
  const fx=(a,start,s,duration=510,extra='')=>`<g class="zp" ${a==='Turn'?'transform="rotate(180)"':a==='Mirror'?'transform="scale(-1 1)"':a==='Gone'||a==='Drain'?'transform="scale(0)"':''} style="--za:zp${a};--zt:${duration}ms;--zs:${start}ms;${extra}">${s}</g>`;
  const appear=(ms,s)=>fx('Appear',ms,s,305);
  const move=(ms,x,y,s,d=710)=>fx('Move',ms,s,d,'--zx:'+x+'px;--zy:'+y+'px');
  const rise=(ms,x,y,s)=>fx('Rise',ms,s,610,'transform-origin:'+x+'px '+y+'px');
  const swap=(ms,mirror,s)=>fx(mirror?'Mirror':'Turn',ms,s,970,'transform-origin:0 0');
  const show=(ms,s)=>appear(ms,move(ms,0,-18,s));
  const tag=(x,y,t,c=M)=>text(x,y,t,c,26);
  const views=new Map();
  const add=(id,n,fn)=>views.set(id,{n,fn});

  // Siebensegmentanzeigen, stets dieselbe Orientierung. Reihenfolge von
  // oben im Uhrzeigersinn, ganz am Ende der Mittelbalken.
  const masks=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  const strokes=['M-20 -50h40','M25 -44v38','M25 6v38','M-20 50h40','M-25 6v38','M-25 -44v38','M-20 0h40'];
  const has=(n,k)=>masks[n].includes('abcdefg'[k]);
  const digit=(n,c=M,step=0)=>each(7,k=>path(strokes[k],D,8)+(has(n,k)?
    appear(step+k*68,path(strokes[k],typeof c==='function'?c(k):c,8)):''));
  const readout=(s,c=M,dx=83)=>[...s].map((n,k)=>place((k-(s.length-1)/2)*dx,0,digit(n,c,k*110))).join('');
  add('z-segmente',3,i=>{
    if(!i)return place(320,135,digit(8),1.58)+tag(320,263,'Digitalanzeige');
    const n=i===1?5:6;
    return each(n,k=>{
      const x=320+(k-(n-1)/2)*100;
      return place(x,118,digit(k,k===5?G:M,180*k))+show(180*k+480,text(x,234,masks[k].length,k===5?G:C,40));
    });
  });
  add('z2c-acht-ohne-mitte',2,i=>{
    const frame=each(6,k=>appear(k*90,path(strokes[k],M,8))), middle=path(strokes[6],G,8);
    return place(320,145,frame+(i?fx('Gone',560,middle):appear(690,middle)),2);
  });
  add('z2c-segmente-umschalten',5,i=>{
    if(!i)return place(150,145,readout('19'),1.45)+text(320,145,'→',C,46)+place(490,145,readout('20',G),1.45);
    const pairs=i===4?[[1,2],[9,0]]:[i===3?[9,0]:[1,2]];
    return pairs.map(([a,b],k)=>{
      const x=pairs.length===1?320:165+310*k;
      return place(x-75,131,digit(a,j=>!has(b,j)&&i!==1?R:C),1.26)+
        text(x,131,'→',C,32)+place(x+75,131,digit(b,j=>!has(a,j)?G:C,410),1.26);
    }).join('')+tag(210,254,'neu an',G)+(i===1?'':tag(430,254,'geht aus',R));
  });
  add('z2c-segment-spiegel',5,i=>{
    const src=i===2?'08':i===3?'25':'2508', front=readout(src,M);
    let mirrored='';
    if(i===1)mirrored=move(150,-295,0,readout('8052',G));
    if(i>1)mirrored=swap(520,true,readout(src,G));
    return line(320,32,320,232,C,3,'stroke-dasharray="6 8"')+place(162,132,front,.86)+
      place(478,132,mirrored,.86)+tag(162,258,'Anzeige')+
      (i?tag(478,258,i===1?'nur Reihenfolge':'Spiegelbild',G):'');
  });
  add('z-taschenrechner',4,i=>{
    const s=['5317','17','53','5317'][i];
    return place(320,126,i?swap(620,false,readout(s,G)):readout(s,k=>k===0?G:M),1.4)+
      show(i?1690:650,text(320,258,['zuletzt die 7','L I','E S','L I E S'][i],C,34));
  });

  // Eine andere Schrift als bei den Digitalanzeigen. Gerade Eins, identische
  // Hälften der Acht und eine um 180° gedrehte Sechs als Neun.
  const six=dot(0,20,20,G)+dot(0,20,13,K)+path('M-20 20 Q-20 -28 15 -40',G,7);
  const upright={'1':path('M0 -40V40',G,7),'8':dot(0,-20,22,G)+dot(0,20,22,G)+dot(0,-20,15,K)+dot(0,20,15,K),
    '6':six,'9':'<g transform="rotate(180)">'+six+'</g>'};
  add('upside-down',4,i=>{
    const set=[['1','8','11','69','88'],['1','8','11'],['69','88'],['96']][i];
    return set.map((s,k)=>{
      const glyph=[...s].map((d,j)=>place((j-(s.length-1)/2)*(s==='11'?26:56),0,upright[d])).join('');
      return place(320+(k-(set.length-1)/2)*(i?176:120),144,i?swap(410,false,glyph):show(165*k,glyph),i?1.36:.92);
    }).join('');
  });

  function arc(x,y,dx) {
    return path('M'+x+' '+y+'q'+dx/2+' -87 '+dx+' 0l-12 -4m12 4 -3 -12',M,4);
  }
  add('z2c-zahlenstrahl',4,i=>{
    const n=i>1?7:4, dx=i>1?80:113, x=320-dx*n/2;
    return line(x-29,155,x+n*dx+29,155,C,3)+each(n+1,k=>{
      const X=x+k*dx,start=210*k;
      return line(X,139,X,171,C,4)+
        (!i&&k!==0&&k!==4?'':appear(start,text(X,209,40+5*k,k===7?G:C)))+
        (k<n?appear(start,arc(X,130,dx)+tag(X+dx/2,58,i?'+5':k+1,M)):'');
    });
  });
  add('h4z-konto-minus',2,i=>{
    const x=i?535:105;
    return line(49,169,591,169,C,4)+each(3,k=>line(105+215*k,155,105+215*k,183,C,4)+
      text(105+k*215,224,['−50 €','0 €',i?'+50 €':''][k],k===0?R:C))+
      (i?each(2,k=>appear(k*690,arc(105+k*215,133,215)+tag(212+k*215,60,'+50 €'))):'')+
      move(310,i?-430:0,0,dot(x,169,13,G),1210);
  });
  add('z-reissverschluss',4,i=>each(i===3?7:6,k=>{
    const x=62+86*k,y=i>1?(k%2?213:90):151;
    const c=!i?D:k%2?G:M;
    return move(k*135,0,151-y,chip(x,y,(1+Math.floor(k/2))*(k%2?10:1),c));
  }));

  // Gegenstände zählen, aufteilen und umfüllen.
  const brace=(x,y,h,s,c)=>path('M'+x+' '+y+'h18v'+h+'h-18',c,3)+text(x+95,y+h/2,s,c,30);
  add('z2b-tank',3,i=>{
    const n=[1,3,4][i];
    return path('M159 30H369V270H159Z',C,4)+
      each(n,k=>rise(380*k,163,266-59*k,box(163,207-59*k,202,59,i===2?(k<2?B:G):(k?G:B),0)))+
      each(3,k=>line(163,207-59*k,365,207-59*k,K,3))+
      (!i?brace(382,211,53,'¼',B):i===1?appear(920,brace(382,92,113,'30 L',G)):
        appear(1300,brace(382,151,115,'30 L',B)+brace(382,34,112,'30 L',G)));
  });
  const pitcher=(x,y,h)=>path('M'+x+' '+y+'v'+h+'h164v-'+h,C,5)+
    path('M'+(x+164)+' '+(y+10)+'q62 0 0 58',C,4);
  add('h4z-umfuellen',2,i=>{
    const fluid=box(72,143,156,96,G,1),poured=box(384,143,156,96,G,1);
    return pitcher(68,43,198)+pitcher(380,142,99)+
      (i?fx('Drain',380,fluid,1120,'transform-origin:72px 239px')+
        fx('Rise',380,poured,1120,'transform-origin:384px 239px'):rise(190,72,239,fluid))+
      tag(150,274,'groß')+tag(462,274,'klein')+
      (i?appear(500,text(303,96,'→',C,44)):'');
  });
  add('h4z-eimer-halb',2,i=>{
    return path('M144 56v190h196V56M144 78Q242 -43 340 78',C,5)+
      box(148,151,188,91,B,0)+
      (i?fx('Drain',330,box(148,60,188,91,B,0),780,'transform-origin:148px 151px'):rise(0,148,151,box(148,60,188,91,B,0)))+
      appear(i?1040:120,brace(360,i?151:60,i?91:182,i?'4,5 kg':'9 kg',B))+
      tag(242,274,'Eimer 1 kg',G);
  });

  function glass(x,y,n) {
    return place(x,y,path('M-42 -53H42L34 53H-34Z',n?M:B,4)+
      path('M-31 -37L-26 27',C,3)+text(0,0,n?'+'+n:'0',n?M:B,24));
  }
  add('st26-waage',3,i=>box(98,171,444,14,C)+box(133,188,374,81,D,22)+
    each(i+1,k=>show(k*360,glass(196+k*124,112,k?180:0)))+
    appear(i*365+300,chip(320,227,180*i+' g',G,179,56,35)));
  const coin=(x,y,value)=>dot(x,y,24,G)+dot(x,y,20,K)+dot(x,y,18,G)+text(x,y,value,K,22);
  const note=(x,y,value)=>place(x,y,box(-53,-29,106,58,M)+path('M-46 -22h92v44h-92Z',K,1.8)+text(0,0,value+' €',K,25));
  add('wb-kasse',2,i=>note(107,73,10)+each(6,k=>show(k*127,coin(220+k*63,73,1)))+
    each(17,k=>{
      const x=40+k*35,c=k<7||k>9?M:(i&&k===8?R:D);
      return appear(470+k*55,dot(x,180,10,c)+text(x,216,k,c===D?C:c,20));
    })+tag(320,267,'Rückgeld in Euro',C));
  add('wb-scheine',2,i=>text(158,45,'Nora')+text(482,45,'Ben')+
    line(320,69,320,279,D,3)+move(250,i?-324:0,0,note(i?482:158,125,10))+
    each(2,k=>move(700+210*k,i?324:0,0,note((i?99:423)+k*118,228,5))));
  add('wb-wirt',3,i=>{
    let result=text(120,51,'Wirt')+text(520,51,'Gast')+line(64,182,576,182,D,3);
    if(!i)return result+move(1080,400,0,move(150,-400,0,note(120,118,20)))+
      appear(670,tag(320,235,'geliehen'));
    return result+note(120,118,20)+tag(120,224,'Essen 17 €')+
      each(3,k=>move(380+k*160,-310,0,coin(459+k*60,118,1)))+tag(514,224,'zurück 3 €',G)+
      (i===2?appear(1360,text(320,272,'Kredit offen',R,28)):'');
  });

  // Gleiche Waren behalten beim Zusammenstellen der Paare ihre Farben.
  function sundae(x,y,v,paid){
    const c=paid?G:M;
    return place(x,y,dot(-21,-23,25,B)+dot(20,-23,25,G)+dot(0,-45,26,'#ffb3af')+
      path('M-50 -17H50Q44 23 0 23Q-44 23 -50 -17Z',C,2,C)+
      path('M0 22v18m-24 0h48',C,6)+text(0,2,v+' €',K,25)+
      appear(800,tag(0,83,paid?'zahlen':'gratis',c)));
  }
  function ice(i,values) {
    const n=i?4:2;
    return each(n,k=>{
      const x=(i?90:253)+(k%2)*134+Math.floor(k/2)*321;
      return show(k*200,sundae(x,125,values[k],k%2===0));
    })+each(n/2,k=>path('M'+((i?28:191)+k*321)+' 234v13h260v-13',C,3));
  }
  add('st26-eis',3,i=>ice(i!==1,i?[9,8,5,4]:[9,4,8,5]));
  add('sw-eis',2,i=>ice(i,[7,6,3,2]));

  const mug=(x,y,c)=>place(x,y,path('M27 -13Q60 -12 27 9',c,5)+
    path('M-27 -20H27V2Q27 22 0 22Q-27 22 -27 2Z',c,2,c)+line(-32,27,34,27,c,4)+
    path('M-6 -29q-8 -7 0 -14m13 14q-8 -7 0 -14',C,2));
  add('smlf-kaffee-stempelkarte',3,i=>each(i?10:5,k=>{
    const x=90+112*(k%5),y=(i?80:146)+131*Math.floor(k/5),free=k%5===4;
    return show(k*135,mug(x,y,free?G:M)+text(x,y+53,free?'gratis':'3 €',free?G:C,24));
  }));
  function product(n,x,y){
    if(n===0)return place(x,y,path('M-35 12C-59 -23 -25 -47 0 -10S50 31 37 0C27 -31 -16 39 -35 12ZM-37 1C-11 -7 -12 36 24 20C59 6 29 -48 3 -12L-16 13',G,7),.81);
    if(n===1)return place(x,y,path('M-22 -26H22L17 27H-17Z',C,3)+path('M-15 -4H15L12 21H-12Z',B,2,B)+path('M1 -5l12 -31h9',G,3));
    return mug(x,y,M);
  }
  add('we-doppelbon',3,i=>{
    const source=[0,1,2,0,1,2],positions=[0,0,0];
    return source.map((n,k)=>{
      const x=177+(k%2)*130,y=63+90*Math.floor(k/2);
      const targetX=168+n*142,targetY=90+125*positions[n]++;
      return i?move(220*k,x-targetX,y-targetY,product(n,targetX,targetY)):show(k*130,product(n,x,y));
    }).join('')+(!i?each(3,j=>text(470,63+90*j,[7,6,9][j]+' €')):
      appear(1400,text(320,22,'3 Bonzeilen → 2 gleiche Portionen',M,24)+
        line(95,152,591,152,D,3))+
      (i===2?each(2,j=>appear(1550,text(551,90+125*j,'11 €',G))):''));
  });

  // Punktmengen, Nachbarschaften und Tabellen.
  add('hfb-halbzeit',4,i=>{
    if(i<2)return text(320,73,i?'Team mit zwei Toren':'Team mit drei Toren')+
      each(4-i,k=>show(230*k,chip(320+127*(k-(3-i)/2),179,k,i?G:M,98,95,46)));
    return each(12,k=>{
      const a=k%4,b=Math.floor(k/4);
      return show(k*127,chip(119+134*a,66+b*84,a+':'+b,!a||!b?G:M,112,65,33));
    });
  });
  const pips=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
  function die(x,y,n,c,size) {
    return place(x,y,box(-30,-30,60,60,c,9)+pips[n].map(j=>dot((j%3-1)*16,(Math.floor(j/3)-1)*16,5.3,K)).join(''),size/60);
  }
  add('z-augensummen',4,i=>{
    if(!i)return show(0,die(229,135,6,M,120))+show(330,die(411,135,6,G,120))+tag(320,250,'Höchstens zwölf',C);
    if(i===1)return each(2,k=>show(k*520,die(114+309*k,128,k?6:1,M,96)+die(218+309*k,128,k?6:1,G,96)+text(166+309*k,232,k?12:2)));
    return each(11,k=>{
      const x=55+k*53,a=Math.min(k+1,6),b=k+2-a;
      return show(156*k,die(x,84,a,M,46)+die(x,143,b,G,46)+text(x,211,a+b,C,27));
    })+(i===3?appear(1880,path('M32 245v12h576v-12',M,3)):'');
  });
  add('hfb-anstossen',4,i=>{
    const point=(k,r)=>[320+Math.sin(k*Math.PI/4)*r,150-Math.cos(k*Math.PI/4)*r];
    return dot(320,150,108,D)+each(8,k=>{
      const [x,y]=point(k,119),[u,v]=point(k+1,119),[a,b]=point(k+.5,83);
      if(!i&&k!==0&&k!==7||i===1&&k!==0)return '';
      return appear(k*(i?184:100),line(x,y,u,v,M,4)+
        (i>1?text(a,b,k+1,G,21):dot(a,b,5,G)));
    })+each(8,k=>dot(...point(k,119),17,i<2&&k===0?G:C));
  });
  add('z-magisch',3,i=>{
    const a=[8,1,6,3,5,7,4,9,i?2:'?'];
    return a.map((v,k)=>{
      const x=244+76*(k%3),y=74+76*Math.floor(k/3);
      const on=[k<3,k>=6,k%3===2||k%4===0][i];
      return show(on?100+k*112:0,chip(x,y,v,on?(k===8?G:M):D,68,68,35));
    }).join('')+appear(1230,i===2?path('M445 43v217h-11',G,3)+text(497,150,'15',G):text(499,i?226:74,'15',G));
  });
  add('z2c-symbolgitter',5,i=>{
    const symbols='ootsttoss';
    return [...symbols].map((s,k)=>{
      const x=193+k%3*84,y=47+Math.floor(k/3)*68;
      const shape=s==='o'?dot(x,y,19,B):s==='s'?box(x-18,y-18,36,36,G,2):
        place(x,y,path('M0 -21L21 18H-21Z',M,2,M));
      const active=i===2?k%3:Math.floor(k/3);
      return show(active*253,shape)+(i===4?appear(910,text(x,y+(s==='t'?5:0),{o:4,t:2,s:7}[s],K,21)):'');
    }).join('')+each(3,k=>{
      const y=47+k*68,x=193+k*84;
      return appear(640+210*k,text(455,y,[10,11,i>=3?18:'?'][k],i>=3?G:C)+text(x,260,[15,13,11][k],i>=2?M:C));
    })+line(400,18,400,213,C,2)+line(159,216,383,216,C,2)+
      (i>=2?show(1440,text(455,260,39,M)):'');
  });
  add('z2c-mauer-maximum',5,i=>{
    let row=[2,4,5,3,1];
    const weights=[1,4,6,4,1];
    return each(5,level=>{
      const n=row.length,y=(i===2||i===3?230:261)-level*(i===2||i===3?50:55);
      const band=row.map((val,k)=>{
        const x=320+108*(k-(n-1)/2);
        let s=i===4?val:level===4?(i===3?61:'?'):'';
        if(!level)s=i===0?'':i===1?'abcde'[k]:val;
        if(level===1&&i===1)s=['a+b','b+c','c+d','d+e'][k];
        return show(315*level+k*41,chip(x,y,s,level===4?G:level?D:M,102,49,26));
      }).join('');
      row=row.slice(1).map((v,k)=>v+row[k]);
      return band;
    })+(i===2||i===3?each(5,k=>appear(490+129*k,text(104+k*108,278,'×'+weights[k],G,24))):'');
  });
  add('h1z-achse',2,i=>{
    const y0=245;
    return line(147,42,147,y0,C,3)+line(147,y0,573,y0,C,3)+
      each(3,k=>text(77,y0-92*k,(500+10*k)+' €',!k&&i?G:C,26)+
        line(142,y0-92*k,572,y0-92*k,D,2,'stroke-dasharray="6 6"'))+
      each(2,k=>rise(k*490,250+k*197,y0,box(195+197*k,y0-92*(k+1),110,92*(k+1),k?G:M,1))+
        text(250+k*197,276,k?'B':'A'))+
      (i?appear(1080,brace(518,61,92,'',G)+text(578,108,'10 €',G,24)):'');
  });
  const person=(x,y,c)=>dot(x,y-21,13,c)+box(x-17,y-5,34,32,c,8)+box(x-16,y+18,13,28,c)+box(x+3,y+18,13,28,c);
  add('h4z-schnitt-kinder',2,i=>i?each(2,k=>{
    const x=169+302*k;
    return show(k*500,path('M'+(x-108)+' 118l108 -67 108 67v115h-216Z',C)+
      each(k+1,j=>person(x+(j-k/2)*58,162,k?G:M))+tag(x,265,k?'2 Kinder':'1 Kind',C));
  }):null);
  add('h6-beine-schnitt',3,i=>i===2?text(320,53,'Beispiel mit zehn Personen',C,28)+
    each(10,k=>show(k*102,box(46+k*56,210,48,36,M)+(k?box(46+k*56,170,48,36,M):'')))+
    appear(1140,line(40,174,600,174,G,3,'stroke-dasharray="7 6"')+tag(320,126,'19 Beine · Schnitt 1,9',G)):null);

  // Schilder, Zahlenplätze und Buchstaben. Fallen werden erst mit der
  // zugehörigen Erläuterung markiert.
  function row(word,y,choose,dx=60,start=0){
    return [...word].map((s,k)=>{
      const x=320+(k-(word.length-1)/2)*dx,c=choose(k,s);
      return show(start+k*85,chip(x,y,s,c,dx-6,57,Math.min(32,dx*.67)));
    }).join('');
  }
  add('st26-ziffern',6,i=>{
    const word=['13589','·8··?','·8··9','·8·59','38·19','38519'][i];
    return row(word,134,(k,s)=>!i?(s==='8'?G:D):(s==='·'?D:i===3&&k>2?R:k===2?G:M),84)+
      (i?line(275,83,275,185,C)+line(365,83,365,185,C):'')+
      (i===3?show(810,tag(320,246,'118 ist dreistellig',R)):'');
  });
  add('wk-zahlenschloss',2,i=>row('FEHLER',73,(k,s)=>'EH'.includes(s)?M:D,83)+
    row('123456',143,(k,s)=>'235'.includes(s)?G:D,83,210)+
    (i?row('235',243,()=>G,71,890):''));
  add('wk-zeitung',3,i=>{
    const groups=[['fünf','zwanzig'],['dreihundert'],['dreihundert','sechs','achtzig']][i];
    const digits=['52','3','368'][i];
    return groups.map((v,k)=>{
      const x=320+(k-(groups.length-1)/2)*200;
      return show(k*420,text(x,72,v,C,26))+appear(k*420+260,text(x,146,'↓',M))+
        show(k*420+500,chip(x,219,digits[k],k?G:M));
    }).join('');
  });
  add('wk-nummern',3,i=>{
    const names=i===0?[['ELFRIEDE LUTZ','ELF'],['BRITTA ZEHNDER','ZEHN']]:
      [i===1?['OLIVIER KURZ','VIER']:['UDO WACHTER','ACHT']];
    return names.map(([s,v],j)=>row(s,names.length>1?83+131*j:149,k=>{
      const first=s.indexOf(v);
      return k>=first&&k<first+v.length?G:D;
    },42,170*j)).join('');
  });
  add('wk-backlabor',2,i=>{
    const examples=i?[['WAF₂EL','WAFFEL']]:[['WAS₂ER','WASSER'],['KAF₂E₂','KAFFEE']];
    return examples.map(([a,b],j)=>{
      const y=i?150:76+j*139;
      return [...a].map((s,k)=>{
        const x=42+k*43,dup=s==='₂'||a[k+1]==='₂';
        return chip(x,y,s,dup?G:D,38,53,26)+
          move(540+j*380+k*105,-335,0,appear(540+j*380+k*105,chip(x+335,y,b[k],dup?G:M,38,53,26)));
      }).join('')+text(320,y,'→',C,34);
    }).join('');
  });
  add('wk-eintritt',2,i=>{
    const names=i?['Axel','Ivan','Vivi']:['Eva'];
    return names.map((name,j)=>{
      const y=150+(j-(names.length-1)/2)*88;
      let total=0;
      const word=[...name].map((s,k)=>{
        const n=({i:1,v:5,x:10})[s.toLowerCase()]||0;
        total+=n;
        return show(220*j+k*104,chip(123+71*k,y,s,n?M:D));
      }).join('');
      return word+appear(740+j*320,text(476,y,total,G,38));
    }).join('');
  });
  add('wc-umbau',3,i=>{
    const keys=[2,-1,3,1,-1,7,0],src='RATESPIEL';
    const old=row(src,66,k=>keys.includes(k)?M:D,62);
    if(!i)return old;
    return old+[...'THEATER'].map((s,k)=>{
      const x=134+k*62,h=keys[k];
      return h===-1?show(1330,chip(x,187,s,G,54)+(i===2?tag(x,248,'7 €',G):'')):
        appear(410,move(450+65*k,72+62*h-x,-121,chip(x,187,s,M,54)));
    }).join('');
  });
  add('wc-steine',2,i=>['KANNE','TANNE','TANTE'].map((word,j)=>{
    const y=61+j*90,values={K:3,A:2,N:5,T:7,E:1};
    let total=0;
    return [...word].map((s,k)=>{
      const dup=word.indexOf(s)!==word.lastIndexOf(s),x=115+78*k;
      if(!dup)total+=values[s];
      return chip(x,y,s,dup?D:M,70,69,32)+text(x+24,y+20,values[s],dup?C:K,18)+
        (dup?appear(290+240*j+k*64,line(x-29,y+27,x+29,y-27,R,5)):'');
    }).join('')+(i?show(930+300*j,text(530,y,total,G,37)):'');
  }).join(''));
  add('wc-eingezaehlt',3,i=>{
    const word=['FÜNF','SECHS','SIEBEN'][i];
    return row('DIESER TEXT ENTHÄLT',69,(k,s)=>s==='E'?G:D,32)+
      row(word+' E',167,(k,s)=>s==='E'?G:D,57,380)+
      show(1510,tag(320,248,(5+i)+' Buchstaben E',G));
  });
  add('we-sprechpreis',3,i=>{
    const syllables=[['Milch'],['Kaf','fee'],['Ba','na','ne'],['Scho','ko','la','de']];
    const words=i?[syllables[i+1]]:syllables.slice(0,2);
    return words.map((parts,r)=>parts.map((s,k)=>{
      const x=320+(k-(parts.length-1)/2)*138,y=i?106:57+132*r;
      return show(k*310+r*460,chip(x,y,s,M,120,59)+tag(x,y+59,'3 €',G));
    }).join('')).join('');
  });
  add('wz-torjubel',3,i=>{
    const [a,b,n]=[['VORRAT','TEE',3],['HAFEN','STERN',2],['FISCH','NECKEN',2]][i];
    const word=a+b,first=n,last=word.length-1;
    return row(word,86,k=>k<first||k===last?R:D,51)+
      row(word.slice(first,last),214,()=>M,59,1070);
  });
  add('sw-anzeige',3,i=>{
    if(!i)return ['Diese','Zeile','kostet','Euro'].map((s,k)=>{
      const x=100+146*k;
      return show(k*300,text(x,86,s)+each(s.length,j=>dot(x+20*(j-(s.length-1)/2),147,8,M))+
        text(x,216,s.length,G));
    }).join('');
    return [7,14,14,15].map((len,k)=>{
      const y=49+67*k,val=30+2*k;
      return show(260*k,text(69,y,val,C,29)+
        each(len,j=>box(134+19*j,y-13,16,26,k===2?G:M,3))+
        text(508,y,i===1?len:20+len+' €',k===2?G:C,28));
    }).join('');
  });
  add('we-strandpin',3,i=>['Ei','Bier','Hai'].map((s,k)=>{
    const x=136+184*k;
    return tag(x,78,s,C)+show(350+k*184,chip(x,181,k===1?'4':!i?'?':i===1?'2 / 3':k===0?'2':'3',k===1?G:M,130,86,33));
  }).join(''));
  add('h4z-ziffern-preis',2,i=>[...'108'].map((s,k)=>{
    const x=170+k*150;
    return show(k*270,chip(x,115,s,B,117,127,69)+dot(x-47,63,4,K)+dot(x+47,63,4,K))+
      (i?show(750+k*210,text(x,229,'2 €',G,36)):'');
  }).join(''));
  add('wb-hammer',2,i=>{
    const hammer=path('M0 -46L120 -95',G,15)+path('M20 -75L42 -25',G,47);
    return each(3,k=>show(480*k,tag(95+150*k,195,(k+1)+'. Aufruf',C)))+
      chip(245,109,'40 €',M,190,88,49)+
      (i?move(820,0,-88,place(482,223,hammer,.81))+box(447,223,119,14,G):'');
  });

  function draw(q,s,i,steps){
    if(q?.cat!=='Zahlen'||!s||!Number.isInteger(i)||i<0||!steps?.[i])return null;
    const plan=views.get(q.id);
    if(!plan||steps.length!==plan.n)return null;
    const body=plan.fn(i);
    if(!body)return null;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const attr={viewBox:'0 0 640 300',class:'sml-zplus',width:'100%',height:'100%',
      'font-family':'Arial, sans-serif','font-weight':'700','text-anchor':'middle','aria-hidden':'true'};
    for(const [k,v] of Object.entries(attr))svg.setAttribute(k,v);
    svg.innerHTML=motion+body;
    return svg;
  }
  root.SMLZahlplus={draw};
})(window);
