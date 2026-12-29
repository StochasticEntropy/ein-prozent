// Zweite Perspektive bei einem neuen Rechenschritt. Schlussproben, die die
// vorige Zeichnung zum Nachzählen brauchen, bleiben bei ihren Originalen.
(function(root){
  'use strict';
  const C='#fff7e2',G='#ffd377',M='#8febcc',B='#98d6fa',R='#ffaaa1',D='#285356',K='#092f2e';
  const each=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
  const box=(x,y,w,h,c=D,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const path=(d,c=C,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}"/>`;
  const text=(x,y,t,c=C,n=26)=>`<text x="${x}" y="${y+n*.34}" fill="${c}" font-size="${n}">${t}</text>`;
  const beat=(ms,s,dx=0,dy=9)=>`<g class="vg-an" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${ms}ms">${s}</g>`;
  const css=`<style>
    @keyframes vg-an {from{opacity:0;transform:translate(var(--dx),var(--dy))}to{opacity:1;transform:translate(0,0)}}
    .sml-vergleich .vg-an{animation:vg-an .48s ease-out both}
    .ws-paused .sml-vergleich .vg-an{animation-play-state:paused}
    .calm .sml-vergleich .vg-an,.sml-vergleich[data-still] .vg-an{animation:none}
    @media(prefers-reduced-motion:reduce){.sml-vergleich .vg-an{animation:none}}
  </style>`;
  const bracket=(x,y,w,c)=>path('M'+x+' '+y+'v11h'+w+'v-11',c,4);
  const plans=new Map();
  function add(id,step,n,stamp,label,make){plans.set(id+'/'+(step-1),{n,stamp,label,make});}

  add('hfb-halbzeit',4,4,'g6jw4s','Die sechs zusätzlichen Spielstände mit mindestens einer Null',()=>
    each(12,k=>{
      const a=k%4,b=Math.floor(k/4),extra=!a||!b,x=34+a*146,y=23+b*69;
      const chip=box(x,y,134,58,extra?G:M)+text(x+67,y+29,a+':'+b,K,30);
      return extra?beat(500+90*k,chip):chip;
    })+text(147,264,'6 ohne Null',M)+beat(1470,text(453,264,'+ 6 mit Null',G)));

  add('z2c-symbolgitter',2,5,'1ytllg9','Dieselben neun Formen nach Zeilen und nach Spalten gruppiert',()=>
    each(2,j=>{
      const x=35+j*360;
      return text(x+105,28,j?'Spalten':'Zeilen',j?G:M)+
        each(3,k=>beat(j*820+k*190,box(x+(j?k*70:0),57+(j?0:k*70),j?64:204,j?204:64,j?G:M),j?0:-20,j?-20:0))+
        each(9,k=>{
          const u=x+32+(k%3)*70,v=89+70*Math.floor(k/3);
          return [0,1,6].includes(k)?dot(u,v,17,K):[3,7,8].includes(k)?box(u-17,v-17,34,34,K,2):
            path('M'+u+' '+(v-19)+'l20 36h-40Z',K,2,K);
        });
    })+beat(1350,text(317,158,'=',C,52)));

  add('l-tee-kaffee',2,4,'1ov6d8','70 Kaffee und 60 Tee ergeben 130 Nennungen bei 100 Personen',()=>
    text(161,54,'70 Kaffee',M)+text(434,54,'60 Tee',B)+
    each(13,k=>beat(95*k,box(28+k*45,91,41,77,k<7?M:B),-14,0))+
    beat(1290,path('M476 72V193',R,5)+bracket(28,186,444,C)+text(250,238,'100 Personen')+
      bracket(482,186,126,R)+text(545,238,'+ 30',R)));
  add('l-tee-kaffee',4,4,'10x30aq','Zwei mögliche Verteilungen mit 70 Kaffee- und 60 Teetrinkern je 100 Personen',()=>
    each(2,j=>{
      const y=42+j*113;
      return beat(j*710,text(96,y+30,j?'Auch möglich':'Minimum',C,22)+each(10,k=>{
        const coffee=k<7,tea=k>=4-j&&k<10-j;
        const x=186+k*43;
        return box(x,y,39,28,coffee?M:D,3)+box(x,y+32,39,28,tea?B:D,3)+
          (coffee&&tea?dot(x+19.5,y+30,10,G):'');
      })+text(186+(4-j)*43+(3+j)*21.5,y+83,j?'40 %':'30 %',G,23));
    })+text(126,275,'Kaffee',M,22)+text(320,275,'beides',G,22)+text(514,275,'Tee',B,22));

  add('l2c-prozentpunkte',2,4,'78mqyb','Ein Prozentpunkt Zuwachs im Vergleich zu zwei Prozentpunkten Ausgangswert',()=>
    text(126,86,'Alter Wert',M)+text(126,210,'Zuwachs',G)+
    each(3,k=>{
      const y=k===2?176:52,x=k===1?413:229;
      return beat(k*320,box(x,y,178,68,k===2?G:M)+text(x+89,y+34,'1 Prozentpunkt',K,21),k===2?184:0,0);
    })+beat(1050,path('M410 131V260',C,3)));
  add('l2c-prozentpunkte',3,4,'1uhoh2f','Der Zuwachs entspricht genau der Hälfte des alten Zinssatzes',()=>
    text(320,30,'Der alte Zinssatz als Maßstab',M)+box(62,68,516,70,M)+path('M320 58V146',K,5)+
    beat(410,box(62,159,258,70,G)+text(191,194,'Zuwachs',K),0,-91)+
    beat(980,bracket(62,235,258,G)+text(191,273,'50 %',G,30)));

  add('h2z-wochenschnitt',2,3,'x8iuky','Sieben Stunden pro Werktag laufend addiert',()=>
    each(7,j=>{
      const x=66+85*j;
      return text(x,37,['Mo','Di','Mi','Do','Fr','Sa','So'][j],C,23)+
        (j<5?each(7,k=>beat(220*j+25*k,dot(x,69+k*19,7,M))):text(x,128,'0',B))+
        beat(240*j+200,text(x,235,Math.min(j+1,5)*7,j>=4?G:M,30));
    })+path('M28 211H612',C,2)+text(320,278,'Stunden bis zum jeweiligen Abend',C,21));

  add('train',2,4,'apogzb','Zwei Wagen davor, dein Wagen, fünf dahinter',()=>
    path('M24 176H616',C)+each(8,k=>{
      const x=35+72*k,c=k<2?M:k===2?G:B;
      return beat(k*110,box(x,102,64,52,c)+box(x+7,111,50,21,K,2)+path('M'+(x+32)+' 110v25',c)+
        dot(x+14,164,9,c)+dot(x+50,164,9,c));
    })+beat(860,bracket(35,183,136,M)+text(103,230,'2 davor',M,23)+bracket(179,183,64,G)+text(211,230,'1',G)+
      bracket(251,183,352,B)+text(427,230,'5 dahinter',B,23)+text(211,47,'du',G)+path('M211 67v24l-8 -8m8 8l8 -8',G)));
  add('l-monate-13',2,3,'q8lovd','Zwölf Menschen lassen sich einzeln auf die zwölf Monate verteilen',()=>
    each(12,j=>{
      const x=58+(j%6)*105,y=28+133*Math.floor(j/6);
      return box(x-43,y,86,109,C)+box(x-43,y,86,34,B)+
        text(x,y+17,['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'][j],K,21)+
        beat(j*120,dot(x,y+71,27,K)+text(x,y+71,j+1,M,26));
    }));

  add('l-aufzug',2,3,'ed0bcf','Drei Vierergruppen sind oben, eine Person wartet noch unten',()=>{
    const person=(x,y,c)=>dot(x,y-17,9,c)+path('M'+x+' '+(y-2)+'v20m-10 -14h20m-17 26l7 -12 7 12',c,6);
    return text(91,74,'Oben',M)+each(3,j=>beat(j*370,box(175+144*j,31,135,90)+
      each(4,k=>person(192+j*144+k*33,72,M)),0,125))+
      path('M29 151H611',C)+text(91,216,'Unten',G)+
      beat(1230,person(240,209,G)+text(430,218,'13 − 12 = 1',G,35));
  });

  add('l-treppe',3,3,'1545x9j','Je 18 Stufen bis zum nächsten Stockwerk, zusammen 72',()=>
    each(4,j=>{
      const x=26+j*149,y=253-j*58;
      return beat(360*j,path('M'+x+' '+y+('h6v-3.2').repeat(18)+'h39',M,3)+
        text(x+54,y-61,'+18',M,23)+text(x+128,y-28,18*(j+1),G,27));
    })+text(42,279,'EG',C,20));

  add('l-eier',3,3,'16iu0vt','Für alle drei Eier vergehen dieselben sechs Minuten',()=>
    each(3,j=>{
      const y=79+j*78;
      return path('M40 '+y+'c0 -16 10 -32 23 -32s23 16 23 32a23 23 0 0 1 -46 0Z',C,2,C)+dot(63,y,12,G)+
        each(6,k=>beat(270*k,box(121+k*79,y-21,75,42,M),-26,0));
    })+each(7,k=>text(119+k*79,24,k,C,20))+beat(1650,path('M593 44V266',G,4)+text(527,279,'6 min',G,23)));

  add('a-richtung',4,4,'nizf0h','Zweimal rechts und einmal links entspricht einer Rechtsdrehung',()=>
    each(2,j=>{
      const x=155+j*328;
      return dot(x,151,98,D)+text(x,30,'N')+text(x+125,151,'O',G)+text(x,276,'S')+text(x-125,151,'W')+
        path('M'+x+' 151v-80l-8 9m8 -9l8 9',M,5)+
        beat(j?1420:120,path('M'+x+' 65a86 86 0 0 1 86 86l-9 -9m9 9l8 -9',G,4))+
        (j?'':beat(510,path('M241 151a86 86 0 0 1 -86 86l9 -9m-9 9l9 8',B,4))+
          beat(920,path('M155 209a58 58 0 0 0 58 -58l8 9m-8 -9l-8 9',G,4)))+
        beat(1500,path('M'+x+' 151h40l-11 -9m11 9l-11 9',G,5));
    })+text(320,149,'=',C,28));

  add('smld-mehrheit-40',3,3,'1tl3nyg','Berg bleibt unter der Hälfte aller Stimmen',()=>
    each(10,k=>beat(k*120,box(40+56*k,111,52,81,k<4?G:M)))+
    beat(600,text(152,72,'40 %',G,26))+beat(1220,text(456,72,'60 %',M,26))+
    text(152,232,'Berg',G)+text(456,232,'Andere',M)+beat(1450,path('M318 77V213',C,4)+text(318,48,'Hälfte')));

  add('smlf-kaffee-stempelkarte',3,3,'ymj981','Je drei Euro pro bezahltem Kaffee im Preisvergleich',()=>
    each(2,j=>{
      const y=82+j*133;
      return text(155,y-46,j?'Mit Karte':'Ohne Karte',j?G:M)+
        each(10,k=>{
          const x=43+k*45,free=j&&k%5===4;
          return beat(j*680+57*k,dot(x,y,21,free?D:j?G:M)+text(x,y,free?'0':'3',free?C:K,23));
        })+beat(675+j*680,text(550,y,j?'24 €':'30 €',j?G:M,36));
    }));

  function draw(q,s,i,steps){
    const p=plans.get(q?.id+'/'+i);
    if(!p||!Number.isInteger(i)||!s||steps?.length!==p.n||steps[i]!==s)return null;
    let h=0;
    for(const c of [q.q,s.text,s.board,s.big].join('|'))h=Math.imul(31,h)+c.charCodeAt(0)|0;
    if((h>>>0).toString(36)!==p.stamp)return null;
    const node=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const [k,v] of Object.entries({viewBox:'0 0 640 300',class:'sml-vergleich',role:'img','aria-label':p.label,
      'font-family':'system-ui, sans-serif','font-weight':'700','text-anchor':'middle'}))node.setAttribute(k,v);
    node.innerHTML=css+p.make();
    return node;
  }
  root.SMLVergleich={draw};
})(window);
