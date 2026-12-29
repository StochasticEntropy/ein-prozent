// Nur die geprüften Zwischenschritte ergänzen. Unveränderte Originale und
// spätere Lösungsbilder bleiben beim bisherigen Zeichner.
(function(root){
  'use strict';
  const gold='#ffd36d',mint='#84edc5',paper='#fff4db',red='#ff9389',ink='#10263a',dim='#35516a';
  const map=(items,fn)=>Array.from(items,fn).join('');
  const text=(x,y,t,c=paper,n=32)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${n}">${t}</text>`;
  const box=(x,y,w,h,c,fill='none',r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${c}" stroke-width="3"/>`;
  const path=(d,c=gold,w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const rise=(body,n=0)=>`<g style="animation:extra-in .34s ease-out ${n*180}ms both">${body}</g>`;
  const tile=(x,y,c,fill=paper)=>box(x-26,y-31,52,62,fill,fill,8)+text(x,y+13,c,ink,38);
  const css=`<style>
    @keyframes extra-in {from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
    @keyframes extra-ink {from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    .ws-paused .sml-extra *{animation-play-state:paused!important}
    .calm .sml-extra *,.sml-extra[data-still] *{animation:none!important}
    @media(prefers-reduced-motion:reduce){.sml-extra *{animation:none!important}}
  </style>`;
  function trace(d,c=gold,n=0){
    return path(d,c,4).replace('<path ',`<path pathLength="1" stroke-dasharray="1 1" style="animation:extra-ink .6s ease-out ${n*180}ms both" `);
  }
  // Konturen im Koordinatensystem des unveränderten Originals.
  function focus(q,marks){
    const [,w,h]=q.svg.match(/viewBox="0 0 (\d+) (\d+)"/),k=Math.min(628/w,292/h);
    return `<g transform="translate(${320-k*w/2} ${150-k*h/2}) scale(${k})" font-family="sans-serif">`+
      q.svg.slice(q.svg.indexOf('>')+1,-6)+marks+'</g>';
  }
  const shade=(x,y,w,h)=>box(x,y,w,h,'none','#0b162dd6');
  const scenes=new Map();
  function add(name,keys,draw){scenes.set(name,{keys:keys.split(' '),draw});}
  add('wc-kaffee','acgmef',q=>focus(q,
    rise(box(159,25,122,31,gold))+rise(text(130,87,'?',gold,30)+path('M118 79Q98 78 98 99',gold,3)+box(17,104,166,57,gold),2)));
  add('wc-naehkorb','nn74gg',q=>focus(q,
    trace('M109 8C8 8 6 99 109 99S213 8 109 8')+rise(path('M40 104H85M75 95L85 104L75 113',mint),3)));
  add('wc-durst','1wh0yho',q=>focus(q,
    shade(39,5,392,58)+shade(9,125,393,58)+rise(box(20,66,374,56,gold))+
    trace('M399 94Q424 94 424 141V184M417 176L424 184L431 176',gold,2)+rise(box(45,186,374,56,gold),5)));
  add('wc-kekse','p32aoe',q=>focus(q,
    map([7,67,127],(y,j)=>rise(shade(j?44:12,y,383,54),j))+
    rise(box(20,186,374,56,gold)+path('M119 228H151',ink,3),4)));
  add('wc-knall','1ekrq6w',q=>focus(q,
    shade(193,4,190,212)+rise(box(5,112,186,103,mint))+
    trace('M29 115V66M21 75L29 66L37 75',gold,2)+rise(box(5,5,186,103,gold),5)));
  add('wc-fahrkarte','4qnt4m',q=>focus(q,
    rise(shade(9,64,344,51)+path('M254 101L329 77',red,4))+
    rise(shade(9,120,344,51)+path('M83 158L159 134',red,4),2)+
    rise(box(8,7,346,53,mint)+box(8,175,346,53,mint),4)));
  add('wc-zwillinge','1hmmoyg',q=>focus(q,
    map([8,59,161],y=>shade(8,y,332,46))+map([60,130,200,270],(x,j)=>rise(box(x,111,66,44,j===1?red:mint),j*2))+
    rise(path('M140 151H186',red,3),3)));
  add('wc-kinolicht','p0exip',q=>focus(q,
    shade(156,12,170,136)+shade(329,12,42,136)+map([92,18,18],(y,j)=>rise(box(29+43*j,y,39,52,gold),2*j))));
  add('wc-tierpark','1jqeahz',q=>focus(q,
    map('STA',(ch,j)=>rise(box(107,11+47*j,24,36,gold,gold)+text(119,38+47*j,ch,ink,26),2*j))));
  add('wc-wein','19ghj3l 9fknep',(_,i)=>{
    const from=i?'WENN':'WANN',to=i?'WEIN':'WENN';
    return map(from,(c,j)=>{
      const x=146+116*j,hot=j===i+1;
      return tile(x,65,c,hot?gold:paper)+trace('M'+x+' 108v84m-9 -10l9 10 9 -10',hot?gold:dim,j)+
        rise(tile(x,235,to[j],hot?mint:paper),j+3);
    });
  });
  add('wc-teekanne','oai2a7',()=>text(320,35,'Eingabe',paper,27)+tile(244,87,'A')+tile(320,87,'B',gold)+
    trace('M244 127V194M320 127V194',paper)+trace('M320 127Q396 127 396 194M387 185L396 194L405 185',gold,2)+
    rise(tile(244,238,'A')+tile(320,238,'B',gold),2)+rise(tile(396,238,'B',mint),5));
  add('wc-ruecktaste','7oyt1j vwr7zx',(_,i)=>{
    const top=i?'HUNDE':'HAU',safe=top.length-2;
    const row=(t,y,remove)=>map(t,(ch,j)=>{
      const x=320+67*(j-(t.length-1)/2),cut=remove&&j>=safe;
      return tile(x,y,ch,cut?red:j<safe?paper:mint)+(cut?
        rise(path('M'+(x-22)+' '+(y+24)+'l44 -48',ink,5),2*(top.length-j)):'' );
    });
    return row(top,59,true)+trace('M320 105V192M309 180L320 192L331 180',gold,4)+rise(row('HUN',241,false),7);
  });
  add('wc-satzpresse','190icot mbys8u 1exwlqo',(_,i)=>{
    const source=i===2?'LEIANL':'LINEAL',slots=[[0,2,4],[0,2,4,1,3,5],[2,3,4,5,0,1]][i];
    const x=j=>110+84*j,active=j=>i===0?j<3:i===1?j>=3:j>=4;
    const lines=map(slots,(k,j)=>trace('M'+x(j)+' 91C'+x(j)+' 157 '+x(k)+' 143 '+x(k)+' 209',active(j)?gold:dim,j));
    return lines+map(source,(c,j)=>{
      const k=slots.indexOf(j),dest=k<0?'·':source[k];
      return tile(x(j),53,c,active(j)?gold:paper)+`<g data-target="${dest}">`+
        (k<0?box(x(j)-26,216,52,62,dim)+text(x(j),259,'·'):
          rise(tile(x(j),247,dest,active(k)?mint:paper),k+3))+'</g>';
    });
  });
  add('s-nebel','tfjxkj',()=>map(['ZEBRA','KERZE','BLUME'],(word,row)=>{
    const y=55+row*94;
    return map(word,(ch,j)=>text(47+47*j,y+13,ch,j===4?gold:paper,39)+
      rise(text(375+47*(4-j),y+13,ch,j===4?gold:paper,39),4-j+row))+
      trace('M263 '+y+'h75m-12 -12l12 12 -12 12',gold,row)+
      rise(path('M594 '+(y-10)+'l20 20m0 -20l-20 20',red),7+row);
  }));
  function sequence(word){
    return map(word+'?',(ch,j)=>{
      const x=71+83*j;
      const jump=j<5?word.charCodeAt(j+1)-word.charCodeAt(j):null;
      return tile(x,190,ch,j===6?gold:paper)+(jump?
        rise(text(x+41,81,'+'+jump,gold,28)+path('M'+x+' 142q41 -82 83 0',mint,4),j*2):'');
    });
  }
  add('s-drehung','ugi3ft',()=>sequence('HINOSX'));
  add('s-loecher-folge','1lx763f',()=>sequence('ABDOPQ'));

  // Bei geänderten Bildern, Antworten oder Anschriften auf die Standardgrafik zurückfallen.
  function stamp(q,s){
    let h=2166136261;
    for(const c of JSON.stringify([q.q,q.svg,q.a,q.opts,s.board,s.text,s.svg]))h=Math.imul(h^c.charCodeAt(0),16777619);
    return (h>>>0).toString(36);
  }
  function draw(q,s,i,steps){
    const scene=scenes.get(q?.id);
    if(!scene||!s||!Number.isInteger(i)||i<0||i>=scene.keys.length||
      !steps?.[i]||scene.keys[i]!==stamp(q,s)||root.gala3D?.ids?.includes(q.id))return null;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const [name,value] of Object.entries({class:'sml-extra',viewBox:'0 0 640 300',width:'100%',height:'100%',
      'font-family':'Arial, sans-serif','font-weight':'700','text-anchor':'middle','aria-hidden':'true'}))svg.setAttribute(name,value);
    svg.innerHTML=css+scene.draw(q,i);
    return svg;
  }
  root.SMLExtra={draw};
})(window);
