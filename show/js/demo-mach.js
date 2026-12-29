// Bewegte Lösungsbilder. Alle Zustände entstehen im Bild selbst und verschwinden
// beim Schrittwechsel. Auch ein angehaltener Film zeigt einen lesbaren Endstand.
(function (root) {
  'use strict';
  const cream='#fff2d6', gold='#ffd16a', mint='#7fe7c3', ink='#092c31', red='#ff927d', dim='#83afac';
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const xy=(r,a)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)].map(v=>+v.toFixed(3));
  const group=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const label=(x,y,t,c=cream,n=26)=>`<text x="${x}" y="${y}" font-size="${n}" fill="${c}" text-anchor="middle">${t}</text>`;
  const line=(d,c,w=5,other='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${other}/>`;
  const trace=(d,c,w,delay,duration)=>line(d,c,w,`pathLength="1" stroke-dasharray="1 1" style="animation:mach-ink ${duration}ms linear ${delay}ms both"`);
  const appear=(s,delay)=>`<g style="animation:mach-in 210ms ease-out ${delay}ms both">${s}</g>`;
  const tap=(name,s)=>`<g data-mach="${name}" style="cursor:pointer">${s}</g>`;
  const styles=`<style>
    @keyframes mach-in{from{opacity:0}to{opacity:1}}
    @keyframes mach-ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    @keyframes mach-lift{from{transform:translate(207px,154px)}to{transform:translate(181px,57px)}}
    @keyframes mach-place{from{transform:translate(181px,57px)}to{transform:translate(130px,110px)}}
    @keyframes mach-orbit{0%{transform:rotate(0deg)}42%,57%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}
    @keyframes mach-flat{from{transform:translate(0,0)}to{transform:translate(301.593px,0)}}
    @keyframes mach-roll{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    .ws-paused .sml-mach *{animation-play-state:paused!important}
    .calm .sml-mach *,.sml-mach[data-still] *{animation:none!important}
    @media(prefers-reduced-motion:reduce){.sml-mach *{animation:none!important}}
  </style>`;

  // Das senkrechte Holz des Pluszeichens ist dasselbe Holz, das die 9 schließt.
  function matches(i,manual) {
    const pos=manual ?? Math.min(i,2), target=[[207,154],[181,57],[130,110]][pos];
    const stick=(x,y,v,active=false)=>group(x,y,`<g transform="rotate(${v?-90:0})">`+
      line('M-34 3H34',ink,13)+line('M-34 0H34',active?mint:'#e9b873',10)+
      line('M-32 -2H25',active?'#cefff0':cream,2)+dot(33,0,8,active?'#e4ffb1':'#c7513b')+
      dot(35,-2,3,active?cream:'#ffa386')+'</g>');
    const digit=(x,segments)=>[[44,66,0],[88,110,1],[88,198,1],[44,242,0],[0,198,1],[0,110,1],[44,154,0]]
      .map(([dx,y,v],j)=>segments.includes(String(j))?stick(x+dx,y,v):'').join('');
    const action=pos===1?'mach-lift':pos===2&&i===2?'mach-place':'';
    const moving=`<g transform="translate(${target.join(' ')})" ${action?`style="animation:${action} 1050ms cubic-bezier(.36,0,.24,1) 240ms both"`:''}>`+
      stick(0,0,true,true)+'</g>';
    const cue=pos===1 ? line('M130 78V142',mint,6,'stroke-dasharray="5 11"') :
      pos===2 ? appear(line('M69 276l9 9 20 -20',mint,7),i===2?1300:180) :
      appear(line('M531 262l22 22m-22 0 22 -22',red,6),320);
    return tap('Holz',`<rect x="18" y="12" width="600" height="276" fill="transparent"/>`+
      digit(42,'05623')+stick(207,154,0)+digit(276,'012')+
      stick(435,135,0)+stick(435,173,0)+digit(510,'01643')+cue+moving);
  }

  // Jeder Schnitt ist ein ganzer Durchmesser. Die Zählung rechts folgt dem Messer.
  function cake(i,manual) {
    const n=manual ?? (i===0?1:4),cuts=[0,90,45,135].slice(0,n);
    let cake=dot(0,6,130,'#87432e')+dot(0,0,130,'#d49150')+dot(0,0,122,'#6f392c')+
      dot(0,0,117,'#92543d');
    cake+=seq(8,k=>{
      const a=22.5+k*45,[x,y]=xy(95,a);
      return group(x,y,seq(7,j=>dot(...xy(10,j*360/7),8,'#ffdeac'))+
        dot(0,0,11,'#ab3537')+dot(-3,-4,4,'#ff9b80'));
    });
    let count=label(432,42,'Schnitte',gold,24)+label(558,42,'Stücke',mint,24);
    for(let k=0;k<n;k++){
      const a=cuts[k],d='M'+xy(133,a+180)+'L'+xy(133,a);
      const delay=k*650+100;
      cake+=trace(d,ink,8,delay,420)+trace(d,gold,2,delay,420);
      count+=appear(label(432,95+k*55,k+1,gold,34)+
        line(`M474 ${83+k*55}h36m-9 -8 9 8 -9 8`,dim,3)+
        label(558,95+k*55,2*(k+1),mint,34),delay+400);
    }
    const edges=cuts.flatMap(a=>[a,a+180]).sort((a,b)=>a-b);
    cake+=appear(seq(edges.length,j=>{
      const [x,y]=xy(62,(edges[j]+(edges[j+1]??360))/2);
      return label(x,y+8,j+1,cream,24);
    }),n*650);
    return tap('Torte',group(183,147,cake))+count;
  }

  const arrow=()=>line('M0 26V-26M-12 -10L0 -26 12 -10',ink,6);
  function coin(golden) {
    return dot(0,0,48,golden?'#cd8830':'#77899b')+dot(0,0,44,golden?gold:'#c3cfda')+
      seq(24,k=>line('M'+xy(36,k*15)+'L'+xy(39,k*15),golden?'#c08838':'#889da9',2))+
      (golden?arrow():dot(0,0,7,'#8a9fad'));
  }
  function coins(i,manual) {
    const orbit=s=>`<g style="animation:mach-orbit 3200ms linear both">${s}</g>`;
    if(i===1){
      // 2πr für r = 48. Der Startpunkt am Rand trifft nach einer Drehung wieder auf die Bahn.
      return tap('Münze',group(169,137,
        line('M0 48H301.593',cream,5)+line('M0 62v14M301.593 62v14',dim,4)+
        label(151,115,'Ein Münzumfang',mint,28)+
        `<g transform="translate(301.593 0)" style="animation:mach-flat 2650ms linear both">
          <g style="animation:mach-roll 2650ms linear both">${coin(true)+dot(0,44,6,red)}</g>
        </g>`));
    }
    const ref=coin(false);
    const track='<circle r="96" fill="none" stroke="#77aba9" stroke-width="3" stroke-dasharray="6 9"/>';
    const tick=(k)=>label(480,128+k*67,k===0?'½ Runde':'1 Runde',cream,24)+label(578,128+k*67,k+1,mint,32);
    if(i===0) return tap('Münzen',group(272,128,ref+group(96,0,coin(true))+
      trace('M-48 59V69H0V59M0 69H48V59M48 69H96V59M96 69H144V59',mint,3,50,750)+
      appear(label(48,111,'Gleich groß',cream,27),750)));
    if(i===2) return tap('Umlauf',group(194,150,track+ref+
      orbit(line('M0 0H96',mint,5)+dot(96,0,15,gold)))+
      label(459,137,'Der Mittelpunkt',cream,28)+label(459,178,'auf seiner Bahn',gold,28));
    // Erst der Umlauf, dann im mitbewegten System noch einmal derselbe Winkel.
    const a=manual==null?null:90*manual;
    const turn=s=>a==null?orbit(s):`<g transform="rotate(${a})">${s}</g>`;
    const orbiting=turn(group(96,0,turn(coin(true))));
    const marks=a==null?appear(tick(0),1344)+appear(tick(1),3100):
      label(465,164,['¼','½','¾','1'][manual-1]+' Runde',cream,24)+
      label(570,164,['½','1','1½','2'][manual-1],mint,30);
    return tap('Münze',group(185,150,'<circle r="149" fill="transparent"/>'+track+ref+orbiting))+
      label(516,73,'Drehungen',gold,28)+marks;
  }
  // Genaue Kanten der vier Vorlagen. Geteilte Strecken enden an ihren Knoten.
  const figures={
    A:[[[0,0],[2,0],[2,2],[0,2],[1,1]],['01','12','23','30','04','42','14','43']],
    B:[[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],['01','12','34','45','03','14','25','04']],
    C:[[[0,0],[1,0],[2,0],[2,1],[2,2],[1,2],[0,2],[0,1],[1,1]],
      ['01','12','23','34','45','56','67','70','18','85','78','83']],
    D:[[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1]],
      ['01','12','23','45','56','67','04','15','26','37']]
  };
  function stroke(i,manual) {
    if(i===0 || i===1){
      const odd=i===1;
      const path='M100 161H301V63';
      return tap('Knoten',line(path,dim,7)+
        (odd?line('M301 161H502',gold,7,'stroke-dasharray="10 10"'):'')+
        trace(path,mint,8,90,1280)+dot(301,161,13,odd?gold:cream)+
        appear(label(186,134,'rein',mint),320)+appear(label(361,79,'raus',mint),1020)+
        appear(label(301,229,odd?'Eine Linie bleibt übrig':'Ein Paar',odd?gold:cream,29),1380)+
        (odd?appear(dot(502,161,11,gold),1300):''));
    }
    function graph(name,x,y,k,delay) {
      const [points,edges]=figures[name],coords=points.map(([u,v])=>[u*k,v*k]);
      const odd=points.map((_,j)=>edges.filter(e=>e.includes(String(j))).length%2);
      const base=edges.map(([a,b])=>line('M'+coords[a]+'L'+coords[b],dim,6)).join('');
      if(name!=='B'){
        return group(x,y,base+appear(odd.map((o,j)=>o?dot(...coords[j],10,red):'').join(''),delay))+
          label(x+k*(name==='D'?1.5:1),49,name,cream,29)+
          appear(label(x+k*(name==='D'?1.5:1),270,odd.reduce((a,b)=>a+b,0),red,31),delay+170);
      }
      const route=[0,3,4,0,1,2,5,4,1];
      let trail='';
      for(let j=0;j<(manual ?? 8);j++){
        const a=coords[route[j]],b=coords[route[j+1]];
        const [u,v]=[(a[0]+b[0])/2,(a[1]+b[1])/2];
        trail+=trace('M'+a+'L'+b,mint,8,j*345,345)+
          appear(dot(u,v,16,ink)+label(u,v+8,j+1,mint,23),j*345+165);
      }
      const tip=coords[route[manual ?? 8]];
      return group(x,y,`<rect x="-24" y="-24" width="${k*2+48}" height="${k+48}" fill="transparent"/>`+
        base+trail+dot(0,0,11,gold)+dot(k,0,11,gold)+
        appear(dot(...tip,8,cream),2760)+label(0,-29,'Start',gold)+label(k,-29,'Ziel',gold));
    }
    if(i===2) return tap('Ecken',graph('A',50,85,66,100)+graph('C',254,85,66,680)+graph('D',448,126,50,1260));
    return tap('Zeichnen',graph('B',145,78,175,0));
  }

  // Springer auf dem 4×4-Brett: die erreichbaren Felder direkt aus der Zugregel.
  const fields=Array.from({length:16},(_,j)=>'abcd'[j%4]+(1+Math.floor(j/4)));
  const square=s=>[108+'abcd'.indexOf(s[0])*60,222-(s[1]-1)*60];
  const jumps=s=>fields.filter(to=>{
    const [x,y]=square(s),[u,v]=square(to);
    return Math.abs((x-u)*(y-v))===2*60*60;
  });
  const route=['a1','b3','c1','d3','b2','d1'];
  function knight(i,manual) {
    const dark='#285463',light='#b1d5c7';
    let board=fields.map((s,j)=>{
      const [x,y]=square(s),color=(j+Math.floor(j/4))%2?light:dark;
      return `<rect x="${x-29}" y="${y-29}" width="58" height="58" rx="4" fill="${color}"/>`;
    }).join('')+seq(4,j=>label(108+60*j,284,'abcd'[j],dim,23)+label(52,230-60*j,j+1,dim,23));
    const badge=(s,t,c)=>{const [x,y]=square(s);return dot(x,y,21,ink)+label(x,y+9,t,c,26);};
    let side='',trail='';
    if(!i) {
      trail=trace('M108 196V183H288V196',gold,5,120,1100);
      side=label(476,121,'3 Felder',gold,31)+appear(label(476,171,'3 Sprünge?',cream,27),1100);
    } else if(i===1){
      const inTwo=new Set(jumps('a1').flatMap(jumps)),before=jumps('d1');
      trail=Array.from(inTwo).map((s,k)=>s==='a1'?'':appear(badge(s,'2',mint),120*k)).join('')+
        before.map(s=>trace('M'+square('d1')+'L'+square(s),gold,5,1200,480)+appear(badge(s,'?',gold),1630)).join('');
      side=label(473,70,'Nach zwei Zügen',mint,26)+label(473,108,'von S aus',cream,25)+
        appear(label(473,141,'oder zurück zu S',dim,22),860)+
        appear(label(473,190,'Ein Zug vor Z',gold,26)+label(473,232,'b2 oder c3',cream,27),1230);
    } else {
      const n=manual ?? (i===4?5:4);
      trail=seq(n,j=>trace('M'+square(route[j])+'L'+square(route[j+1]),gold,6,j*450,400));
      trail+=seq(n,j=>appear(j===4?dot(...square('d1'),24,gold)+badge('d1',5,gold):
        badge(route[j+1],j+1,mint),j*450+395));
      if(i===3) {
        side=label(478,76,'Feldfarbe',cream,26)+seq(5,j=>{
          const x=370+54*j,c=j%2?light:dark;
          return appear(`<rect x="${x-24}" y="104" width="48" height="48" fill="${c}" rx="7"/>`+
            label(x,137,j||'S',j%2?ink:cream,24),j*430);
        })+appear(label(478,218,'Zielfeld ist hell',gold,25),1900);
      } else {
        side=label(475,57,i===4?'Zum Ziel':'Ein Versuch',gold,28)+
          seq(n,j=>appear(label(475,102+j*41,(j+1)+'.   '+route[j]+' → '+route[j+1],mint,26),j*450+395));
      }
    }
    const target=badge('d1','Z',gold);
    return tap('Springer',board+(i===4?target+trail:trail+target)+badge('a1','S',mint))+side;
  }

  const scenes=new Map([
    ['b-springer',[knight,5,'Springer von a1 nach d1',5]],
    ['b-streichholz-gleichung',[matches,4,'Ein Streichholz umlegen',3]],
    ['h1b-torte-schnitte',[cake,2,'Schnitte durch die Tortenmitte',4]],
    ['b-muenze-rollt',[coins,4,'Rollende Münze mit Richtungspfeil',4]],
    ['b-ein-strich',[stroke,4,'Linien verfolgen und ungerade Knoten finden',8]]
  ]);
  function draw(q,step,index,steps) {
    const scene=scenes.get(q?.id);
    if(!scene||!Number.isInteger(index)||index<0)return null;
    const [paint,n,description,limit]=scene;
    const i=Math.min(n-1,index);
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const [k,v] of Object.entries({viewBox:'0 0 640 300',class:'sml-mach',
      'font-family':'system-ui, sans-serif','font-weight':'700','stroke-linejoin':'round',
      'stroke-linecap':'round','aria-label':description,role:'img'}))svg.setAttribute(k,v);
    function show(manual) {
      svg.toggleAttribute('data-still',manual!=null||index>=n||!!svg.closest?.('.ws-paused'));
      const hint=i===n-1?'Antippen für den nächsten Teilschritt':'Antippen zum Wiederholen';
      svg.innerHTML=styles+'<title>'+description+' · '+hint+'</title>'+paint(i,manual);
    }
    show(null);
    let next=0;
    svg.addEventListener('click',event=>{
      if(!event.target.closest?.('[data-mach]'))return;
      event.stopPropagation();
      // Beim letzten Bild schrittweise selbst legen, schneiden, rollen oder zeichnen.
      // In den Vorstufen nur das gerade Erklärte wiederholen.
      if(i!==n-1)show(null);
      else {
        const state=next+(paint===matches?0:1);
        show(state);
        next=(next+1)%limit;
      }
    });
    return svg;
  }
  root.SMLMach={draw};
})(window);
