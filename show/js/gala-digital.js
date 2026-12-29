// Werkstattuhr mit ausfahrbaren Leuchtstäben und mechanischen Zählplättchen.
// Alle Wege hängen nur vom Abspielstand ab, auch beim Zurückspringen im Film.
export const ids=['z-segmente','s2b-striche-zaehlen','t-palindrome-clock','t-five-minutes'];

const {PI,sin,cos}=Math;
const range=n=>Array.from({length:n},(_,i)=>i);
const two=n=>String(n).padStart(2,'0');
const clamp=t=>Math.max(0,Math.min(1,t));
function phase(t,a=0,b=1) {
  const x=clamp((t-a)/(b-a));
  return x*x*(3-2*x);
}
const mint=0x6affda, gold=0xffce56, ivory=0xfff4ce, red=0xff6660,
  dark=0x17323f, dim=0x668697;

// Reihenfolge der Stäbe bei der Fünf wie im Dialog: drei quer, dann zwei hoch.
const bars=['abcdef','bc','abged','abgcd','fgbc','agdfc','afgedc','abc','abcdefg','abfgcd'];
const strokes={
  a:[0,1,0], b:[.5,.5,PI/2], c:[.5,-.5,PI/2], d:[0,-1,0],
  e:[-.5,-.5,PI/2], f:[-.5,.5,PI/2], g:[0,0,0]
};
const letters={
  T:[[0,1,0,1.42],[0,-.08,PI/2,1.95]],
  A:[[-.39,0,1.21,2.24],[.39,0,-1.21,2.24],[0,-.26,0,.91]],
  L:[[-.57,.05,PI/2,2],[.02,-1,0,1.29]],
  E:[[-.57,0,PI/2,2.18],[.07,1,0,1.21],[0,0,0,1.08],[.07,-1,0,1.21]],
  F:[[-.57,0,PI/2,2.18],[.07,1,0,1.21],[0,0,0,1.08]],
  N:[[-.65,0,PI/2,2.18],[0,0,-1.04,2.36],[.65,0,PI/2,2.18]],
  Z:[[0,1,0,1.45],[0,0,1.01,2.27],[0,-1,0,1.45]]
};

export function makeModel(T,id,step,final=false) {
  if(!ids.includes(id))return null;
  if(final)step=id==='z-segmente'?2:3;
  const root=new T.Group();
  root.name=id;
  const metal=(color,metalness=.48)=>new T.MeshStandardMaterial({
    color,metalness,roughness:.27,emissive:color,emissiveIntensity:.13
  });
  const enamel=metal(0x17616c,.28),brass=metal(0xf4b153),bronze=metal(0x985424),
    rubber=metal(0x082130,.1),glass=metal(0x051523,.09);
  const led=color=>new T.MeshBasicMaterial({color,toneMapped:false});
  const geometries=new Map(),inks=new Map();
  function mesh(geo,mat,x=0,y=0,z=0,name='',parent=root) {
    const o=new T.Mesh(geo,mat);
    parent.add(o);o.position.set(x,y,z);o.name=name;
    return o;
  }
  function slab(w,h,r,d) {
    const key=[w,h,r,d].join('/');
    if(!geometries.has(key)){
      const s=new T.Shape(),x=w/2,y=h/2;
      s.moveTo(-x+r,y);s.lineTo(x-r,y);s.quadraticCurveTo(x,y,x,y-r);
      s.lineTo(x,-y+r);s.quadraticCurveTo(x,-y,x-r,-y);
      s.lineTo(-x+r,-y);s.quadraticCurveTo(-x,-y,-x,-y+r);
      s.lineTo(-x,y-r);s.quadraticCurveTo(-x,y,-x+r,y);
      const b=Math.min(.034,r*.22,d*.32);
      geometries.set(key,new T.ExtrudeGeometry(s,{depth:d,bevelThickness:b,
        bevelSize:b,bevelSegments:3,curveSegments:5}).translate(0,0,-d/2));
    }
    return geometries.get(key);
  }

  // Gehäuse, vertieftes Ziffernblatt, Schlitzschrauben und federnder Taster.
  mesh(slab(4.66,2.34,.32,.55),enamel,0,0,-.18,'Gehäuse').castShadow=true;
  mesh(slab(4.61,2.30,.3,.05),bronze,0,0,.123);
  mesh(slab(4.55,2.25,.285,.06),brass,0,0,.158);
  mesh(slab(4.45,2.15,.24,.046),rubber,0,0,.199);
  mesh(slab(4.31,2.02,.195,.026),glass,0,0,.229,'Ziffernblatt');
  const top=mesh(slab(.85,.125,.055,.31),brass,0,1.23,-.16,'Taster');
  const pin=new T.CylinderGeometry(.053,.053,.024,20).rotateX(PI/2);
  for(const s of [-1,1]){
    mesh(slab(.65,.142,.06,.36),rubber,s*1.58,-1.245,-.15);
    mesh(slab(.66,.039,.018,.37),brass,s*1.58,-1.215,-.15);
    for(const j of [-1,1]){
      mesh(pin,brass,s*2.13,j*.981,.23);
      mesh(slab(.075,.012,.005,.006),bronze,s*2.13,j*.981,.244).rotation.z=s*j*.68;
    }
  }

  // Jede Zahl sitzt auf einer um ihre horizontale Achse kippenden Platte.
  function tile(value,x,y,w,h,base=dim){
    const g=mesh(slab(w,h,.035,.044),led(base),x,y,.29,'Plättchen '+value);
    g.userData.label=value;
    if(typeof document!=='undefined'){
      const key=[value,w,h].join('/');
      if(!inks.has(key)){
        const c=document.createElement('canvas');
        c.width=Math.round(128*w/h);c.height=128;
        const ctx=c.getContext('2d');
        ctx.font='bold 104px "Avenir Next",Arial,sans-serif';
        ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#061d2a';
        ctx.fillText(value,c.width/2,68,c.width-17);
        const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
        inks.set(key,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
      }
      mesh(new T.PlaneGeometry(w,h),inks.get(key),0,0,.032,'Aufdruck',g);
    }
    const flip=(p,color=gold,lift=0)=>{
      const v=clamp(p),arc=sin(PI*v);
      g.rotation.x=(v<.5?-v:1-v)*PI;
      g.position.z=.29+h*.53*arc+.048*v+.086*lift;
      g.material.color.setHex(v<.5?base:color);
      g.userData.selected=v>=.5;
    };
    flip.plate=g;
    return flip;
  }
  const shape=new T.Shape([[-.44,0],[-.335,-.108],[.335,-.108],[.44,0],[.335,.108],[-.335,.108]]
    .map(([x,y])=>new T.Vector2(x,y)));
  const rod=new T.ExtrudeGeometry(shape,{depth:.078,bevelThickness:.014,bevelSize:.014,bevelSegments:2});
  function lightBar(parent,[x,y,angle,length=.9]) {
    const bar=mesh(rod,led(dark),x,y,0,'Stab',parent);
    bar.rotation.set(0,0,angle,'ZXY');
    bar.scale.x=length/.9;
    const light=(color,progress=1)=>{
      const p=clamp(progress);
      bar.material.color.setHex(color);
      bar.position.z=.09*p+.19*sin(PI*p);
      bar.rotation.x=.79*sin(PI*p);
      bar.userData.lit=color!==dark;
    };
    light.bar=bar;
    return light;
  }
  function digit(x,y,s){
    const g=new T.Group();
    root.add(g);g.name='Ziffer';g.position.set(x,y,.273);g.scale.setScalar(s);
    const lights=Object.entries(strokes).map(([k,pos])=>[k,lightBar(g,pos)]);
    function set(n,color=ivory,count=7){
      const on=bars[n]||'';
      g.userData.value=n;
      for(const [k,light] of lights){
        const i=on.indexOf(k),p=i<0?0:clamp(count-i);
        light(p>0?color:dark,p);
      }
    }
    return {g,set};
  }
  const ball=new T.SphereGeometry(1,16,10);
  function timeDisplay(y,s){
    const digits=[-2.68,-1,1,2.68].map(x=>digit(x*s,y,s));
    for(const a of [-1,1])mesh(ball,led(ivory),0,y+a*.44*s,.32).scale.setScalar(.125*s);
    return (h,m,colors)=>{
      const values=two(h)+(m===null?'  ':two(m));
      digits.forEach(({set},i)=>set(values[i],colors[i]));
    };
  }

  function sequence(){
    // Das unbekannte sechste Feld bleibt geschlossen, bis die 5 aufgebaut ist.
    if(step===2){
      const main=digit(-1.1,0,.82);
      const barsOfFive=range(5).map(i=>tile(i+1,1.72,.76-i*.38,.41,.30));
      const samples=[...bars[5]].map(key=>lightBar(root,strokes[key]));
      return t=>{
        const count=5.2*clamp((t-.05)/.804);
        main.set(5,gold,count);
        samples.forEach((show,i)=>{
          const p=phase(count-i,.23,1.18),o=show.bar, [x,y,a]=strokes[bars[5][i]];
          show(mint);o.visible=p>0;
          o.position.set((-1.1+x*.82)*(1-p)+.64*p,.82*y*(1-p)+(.76-i*.38)*p,.6-.18*p+.24*sin(PI*p));
          o.rotation.z=a*(1-p);o.scale.x=.82+.4*p;
          barsOfFive[i](p);
        });
      };
    }
    const cols=range(6).map(i=>{
      const x=(i-2.5)*.696;
      return {display:digit(x,.27,.48),flip:tile(i<5?bars[i].length:'?',x,-.65,.53,.446)};
    });
    return t=>cols.forEach(({display,flip},i)=>{
      const k=step?5*clamp((t-.025)/.86)-i:6*clamp(t/.52)-i;
      const count=step?k*bars[i].length:7*phase(t,.61,.94);
      display.set(i<5&&(step||i===0)?i:null,mint,count);
      flip(step?phase(k,.65,1):phase(k),i===5?ivory:gold);
    });
  }

  function words(){
    const word=['TAL','TAL','ELF','NETZ'][step];
    const cols=[...word].map((letter,i)=>{
      const x=(i-(word.length-1)/2)*(word.length===4?1.06:1.28);
      const g=new T.Group();root.add(g);g.name=letter;
      g.position.set(x,.28,.28);g.scale.setScalar(.525);
      const lights=letters[letter].map(pos=>lightBar(g,pos));
      return {lights,flip:tile(step?lights.length:i+1,x,-.65,.58,.44)};
    });
    return t=>cols.forEach(({lights,flip},i)=>{
      const k=word.length*clamp((t-.07)/.82)-i;
      lights.forEach((light,j)=>{
        const p=step?clamp(k*lights.length-j):phase(k,0,.6);
        light(p?mint:dim,p);
      });
      flip(phase(k,.63,1),step?gold:ivory);
    });
  }

  function reverse(){
    // Zwei Schienen in verschiedenen Höhen. Die Schrift selbst bleibt aufrecht.
    const demo=step?[6,19]:[12,5,23],s=.524;
    const clock=timeDisplay(0,s);
    const copies=[0,1].map(i=>{
      const x=(i?1:2.68)*s,h=i ? .783:-.783;
      const path=new T.CatmullRomCurve3(range(25).map(j=>{
        const a=PI*(.305+.39*j/24);
        return new T.Vector3(-x*cos(a),h*sin(a),.262);
      }));
      mesh(new T.TubeGeometry(path,28,.016,8),i?brass:enamel,0,0,0,'Schiene');
      const copy=digit(0,0,s);
      const backing=mesh(slab(1.43,2.38,.22,.036),glass,0,0,-.038,'Schlitten',copy.g);
      return {x,h,backing,...copy};
    });
    const strike=mesh(slab(1,.092,.03,.046),led(red),0,0,.49,'Ungültige Minute');
    strike.rotation.z=.51;
    return t=>{
      const j=Math.min(demo.length-1,Math.floor(t*demo.length));
      const u=t*demo.length-j,h=demo[j];
      clock(h,null,[mint,gold]);
      copies.forEach(({x,h:height,g,set,backing},i)=>{
        const p=phase(u,i ? .04:.17,i ? .45:.65),arch=sin(PI*p);
        g.visible=p>.016;
        backing.visible=p<.987;
        g.position.set(-x*cos(PI*p),height*arch,.284+.28*Math.min(1,arch*6));
        g.scale.setScalar(s*(1-.675*arch));
        set(two(h)[i],i?(step&&p===1?red:gold):mint);
      });
      const p=phase(u,.64,.79);
      strike.visible=!!step&&p>0;
      strike.scale.x=2.2*p;
      strike.position.set(.03+.968*p,-.53+.537*p,.49);
    };
  }

  // Die Stunden werden als echte Ziffernpaare eingetragen. Eine Stunde gehört
  // genau dann in die Zählung, wenn ihre Umkehrung eine zulässige Minute ist.
  function palindromes(){
    const hours=range(24).filter(h=>h%10<=5);
    const tiles=hours.map((h,i)=>tile(two(h),(i-7.5)*.242+(Math.floor(h/10)-1)*.109,-.655,.208,.31));
    const clock=timeDisplay(.286,.488);
    return t=>{
      const progress=hours.length*clamp((t-.05)/.86);
      const h=hours[Math.min(hours.length-1,Math.floor(progress))];
      clock(h,h%10*10+Math.floor(h/10),[mint,gold,gold,mint]);
      tiles.forEach((flip,i)=>flip(phase(progress-i,0,1),hours[i]<10?mint:hours[i]<20?gold:ivory));
    };
  }

  // Die Summenanzeige läuft mit den aufgedeckten Plättchen, nie mit der Uhrzeit.
  function sum(groups){
    const digits=[-1,0,1].map(i=>digit(-.6+i*.79,.394,.444));
    const tiles=groups.map(([label,amount,x,y,color,start,end,w,h])=>({
      amount,color,start,end,flip:tile(label,x,y,w,h)
    }));
    const keys=[...new Set(tiles.map(v=>v.amount))];
    const add=keys.map(k=>tile('+'+k,1.35,.394,1.07,.6));
    const total=tile(id==='t-five-minutes'?'Minuten':'Uhrzeiten',1.318,.394,1.37,.41,ivory);
    return t=>{
      let value=0,current=0;
      tiles.forEach(({amount,color,start,end,flip},i)=>{
        const p=phase(t,start,end);
        if(t>=start)current=i;
        if(p>=.5)value+=amount;
        flip(p,color);
      });
      const {amount,start,end,color}=tiles[current];
      const n=String(value).padStart(3,' ');
      digits.forEach(({set},i)=>set(n[i],ivory));
      add.forEach((turn,i)=>{
        turn.plate.visible=amount===keys[i]&&t<.915;
        turn(1,color,sin(phase(t,start,end)*PI));
      });
      total.plate.visible=t>=.915;
      total(phase(t,.88,.95),ivory);
    };
  }
  function countPalindromes(){
    return sum([6,6,4].map((n,i)=>[
      ['00–05','10–15','20–23'][i],n,1.32*(i-1),-.6,[mint,gold,ivory][i],.08+i*.274,.31+i*.274,1.2,.46
    ]));
  }
  function fives(){
    if(step===3){
      const hours=range(24).filter(h=>h%10!==5);
      // 22 Gruppen zu je 15, danach die zwei bereits gebuchten vollen Stunden.
      return sum([...hours,5,15].map((h,i)=>{
        const bonus=i>=22,start=bonus ? .66+.138*(i-22):.03+i*.027;
        const x=bonus?1.87:-1.848+(i%11)*.323,y=bonus?i-22:Math.floor(i/11);
        return [two(h),bonus?60:15,x,-.348-y*.391,bonus?gold:mint,start,start+(bonus ? .115:.027),.274,.317];
      }));
    }
    const clock=timeDisplay(.394,.444);
    if(step===0){
      const rows=[5,15].map((hour,j)=>{
        const y=-.37-j*.38;
        const flip=tile(two(hour),-1.802,y,.42,.3);
        const lights=range(60).map(i=>{
          const x=-1.426+(i%10)*.055+Math.floor(i/10)*.607;
          return mesh(slab(.034,.18,.012,.028),led(dark),x,y,.288,'Minute '+two(i));
        });
        return {lights,flip};
      });
      return t=>{
        const count=120*clamp((t-.05)/.842),h=count<60?5:15;
        const m=Math.min(119,Math.floor(count))%60;
        clock(h,m,[ivory,gold,ivory,ivory]);
        rows.forEach(({lights,flip},j)=>{
          const k=count-j*60;
          flip(phase(k,0,3));
          lights.forEach((o,i)=>{
            const on=k>=i;
            o.material.color.setHex(on?gold:dark);
            o.position.z=.288+(on ? .054:0);
            o.scale.y=on&&k<i+1?1.4:1;
          });
        });
      };
    }
    if(step===1){
      const rows=range(24).map(i=>tile(two(i),(i%12-5.5)*.345,-.357-.387*Math.floor(i/12),.292,.31));
      const remaining=range(24).filter(h=>h%10!==5);
      return t=>{
        const k=22*clamp((t-.11)/.752);
        const hour=remaining[Math.min(21,Math.floor(k))];
        clock(hour,5,[ivory,ivory,ivory,mint]);
        rows.forEach((flip,i)=>{
          const j=remaining.indexOf(i);
          if(j<0)flip(1,gold);
          else flip(phase(k-j),mint);
        });
      };
    }
    const minutes=[...range(10).map(i=>i+50),...range(5).map(i=>10*i+5)];
    const flips=minutes.map((m,i)=>tile(two(m),(i<10?i-4.5:i-12)*.407,i<10?-.355:-.745,.349,.32));
    return t=>{
      const k=15*clamp((t-.02)/.73),repeat=t>=.79;
      const m=repeat?55:minutes[Math.min(14,Math.floor(k))];
      clock(12,m,[ivory,ivory,m>=50?gold:ivory,m%10===5?(m===55?gold:mint):ivory]);
      // Die 55 hebt sich nochmals aus der ersten Reihe, ohne ein zweites Feld zu bekommen.
      flips.forEach((flip,i)=>flip(phase(k-i),i===5&&repeat?ivory:i<10?gold:mint,i===5?phase(t,.79,.91):0));
    };
  }
  const act=id==='z-segmente'?sequence():id==='s2b-striche-zaehlen'?words():
    id==='t-five-minutes'?fives():step<2?reverse():step===2?palindromes():countPalindromes();
  function animate(progress){
    const t=final?1:clamp(progress);
    top.position.y=1.23-.057*sin(PI*phase(t,0,.105));
    root.rotation.set(.031,-.052-.105*(1-phase(t,0,.61)),0);
    act(t);
  }
  animate(0);
  return {root,animate};
}
