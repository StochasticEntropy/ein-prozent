// Zeitbilder im Studio. Die Pläne sind an konkrete Aufgaben und Schritte gebunden.
// Alle Größen in den Streifen und auf den Achsen sind proportional.
(function(root) {
  'use strict';
  const ns='http://www.w3.org/2000/svg', cream='#fff3d4', gold='#ffc969', mint='#7fe7c2',
    ink='#07302f', faint='#215354', dim='#9bcac3', coral='#ffa78c';
  const days='Mo Di Mi Do Fr Sa So'.split(' ');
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
@keyframes smlZeitAuf {from{opacity:0;transform:translateY(7px)}}
@keyframes smlZeitWeg {from{stroke-dashoffset:var(--sz-l)}}
@keyframes smlZeitDauer {from{transform:scaleX(0)}}
@media (prefers-reduced-motion:no-preference) {
.sml-zeit .sz-beat{animation:var(--sz) var(--sz-d) ease-in-out var(--sz-t) both}
.sml-zeit .sz-fill{transform-box:fill-box;transform-origin:left center}
.ws-paused .sml-zeit .sz-beat{animation-play-state:paused!important}
.calm .sml-zeit .sz-beat,[data-final="true"] .sml-zeit .sz-beat{animation:none!important}
}</style>`;
  function beat(body,delay,ms=280,grow=false) {
    return `<g class="sz-beat${grow?' sz-fill':''}" style="--sz:smlZeit${grow?'Dauer':'Auf'};--sz-t:${Math.round(delay)}ms;--sz-d:${Math.round(ms)}ms">${body}</g>`;
  }
  const trace=(d,c,delay,ms,len,w=5,cap="round")=>`<path class="sz-beat" style="--sz:smlZeitWeg;--sz-l:${len}px;--sz-t:${Math.round(delay)}ms;--sz-d:${Math.round(ms)}ms" d="${d}" stroke-dasharray="${len} ${len}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="${cap}"/>`;
  const plans=new Map();
  function add(id,...steps){plans.set(id,steps);}

  // Kalender, montags beginnend. Gold bezeichnet die Ausgangslage,
  // Mint die gesuchten Tage. Der Ausschnitt kann zwei Monate umfassen.
  function calendar(first,n,base,found,notes,names={}){
    return ()=>{
      const rows=Math.ceil((first+n)/7), h=Math.min(56,206/rows), top=55+(206-rows*h)/2;
      const all=[...new Set(base.concat(found))];
      return seq(7,j=>text(77+j*81,38,days[j],j>4?gold:cream,29))
        +seq(n,k=>{
          const day=k+1, pos=k+first, x=77+pos%7*81,y=top+Math.floor(pos/7)*h;
          const on=found.includes(day), i=all.indexOf(day);
          const baseCell=rect(x-38,y,76,h-4,faint,6)+text(x,y+h*.68,names[day]||day,dim,Math.min(31,h*.72),70);
          if(i<0)return baseCell;
          return baseCell+beat(rect(x-38,y,76,h-4,on?mint:gold,6)+text(x,y+h*.68,names[day]||day,ink,Math.min(31,h*.72),70),1500*i/all.length);
        })+beat(text(320,290,notes,cream,26),1150);
    };
  }
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
  const c=calendar;
  add('a2a-sonntage-gerade',c(5,30,[9,23],[2,16,30],'Beispiel · gerade Sonntagsdaten in Mint'),null,null,
    c(5,30,[9,23],[2,16,30],'Drei gerade Sonntagsdaten'),c(5,30,[23,24],[25],'Zwei Tage nach Sonntag'));
  add('h1t-dritter-mittwoch',null,c(2,15,[1],[],'Erster Mittwoch'),c(2,15,[1,8],[15],'Zwei Wochen später'));
  add('h2t-tonne-dreimal',null,c(0,30,[1,15],[29],'Beispiel mit Leerung am Montag'),c(0,30,[1,15],[29],'Zwei Abstände von je 14 Tagen'));
  add('t2a-februar-fuenf-freitage',c(4,29,[1,8,15,22],[29],'Februar mit fünf Freitagen'),c(4,29,[1],[29],'Vier Wochen Abstand'));
  add('smlb-februar-fuenf-montage',c(0,28,[1,8,15,22],[],'Beispiel mit Start am Montag'),null,c(0,29,[1,8,15,22],[29],'Schaltjahr mit Montag als erstem Tag'));
  add('smlb-fuenf-wochenenden-monat',c(5,28,[1,8,15,22],[2,9,16,23],'Vier volle Wochen'),null,null,
    c(5,30,[1,2,8,9,15,16,22,23],[29,30],'Fünftes Wochenende'));
  add('t2a-mehr-dienstage',null,null,null,null,c(6,31,[1,2,3],[29,30,31],'Sonntag bis Dienstag zum fünften Mal'));
  add('t2a-sechs-zeilen',c(6,1,[1],[],'Monatsbeginn am Sonntag'),c(6,29,[1],range(2,29),'Vier volle Wochen nach dem ersten Tag'),c(6,30,[1],[30],'Sechste Zeile'));
  add('h6-februar-wochen',null,c(0,28,[],range(1,28),'Start am Montag'),c(1,28,[1,2,3,4,5,6,28],range(7,27),'Start am Dienstag · volle Wochen in Mint'));
  add('t-mondays-30',c(5,3,[1],[3],'Der erste Montag'),c(5,30,[3,10,17,24],[],'Hier endet der Monat'),c(5,30,[29,30],[3,10,17,24],'Nur das Wochenende kommt fünfmal vor'));
  add('t-weekday-13',c(6,13,[1],[8],'Sieben Tage später'),c(6,13,[8,9,10,11,12],[13],'Fünf Tage weiter'));
  add('smlb-erster-und-29',null,c(4,31,[1],[29],'Mai · vier Wochen Abstand'),c(4,31,[1,8,15,22],[29],'Freitage im Mai'));
  add('smlb-stammtisch-wochen',null,c(3,36,[1,8,15,22,29],[36],'Mai 2025 bis zum nächsten Treffen',{32:1,33:2,34:3,35:4,36:'5.6.'}));
  add('t2a-kw-vierter',null,c(0,7,[2,3,4,5,6,7],[1],'Spätester Beginn · Januar',{1:4,2:5,3:6,4:7,5:8,6:9,7:10}),
    c(0,7,[4,5,6],[7],'Frühester Beginn · Dezember und Januar',{1:29,2:30,3:31,4:1,5:2,6:3,7:4}));
  add('t2a-kw53',c(0,7,[1,2,3,4],[5,6,7],'Dezember und Januar',{1:28,2:29,3:30,4:31,5:1,6:2,7:3}));
  add('a-februar-gleich',null,c(0,29,[1],[29],'Beispiel mit Start am Montag'));
  add('h2t-maerz-wie-februar',null,c(0,29,[1],[29],'Beispiel · Februar und erster Märztag',{29:'1.3.'}));

  // Der erste Punkt zählt nicht als Sprung. Jeder Bogen erhält seine
  // eigene Zahl, die Ankunft der Pfeilspitze löst den nächsten Bogen aus.
  const hops=(list,unit,reverse=false)=>()=>{
    const names=list.split(' '),n=names.length, pitch=540/(n-1), ms=1700/(n-1);
    const x=j=>reverse?590-j*pitch:50+j*pitch;
    const sign=reverse?-1:1;
    return line('M50 169H590',faint,6)+seq(n,j=>{
      const a=x(j),b=x(j+1),col=j===0?gold:j===n-1?mint:cream;
      return (j<n-1?trace(`M${a} 156 Q${(a+b)/2} 31 ${b-sign*6} 150`,gold,j*ms,ms,Math.ceil(Math.hypot(pitch,245)))
        +beat(line(`M${b-sign*18} 143l${sign*13} 9 ${sign*3} -16`,gold,4),j*ms+ms*.7,160)
        +beat(text((a+b)/2,66,j+1,gold,29),j*ms):'')
        +beat(dot(a,169,13,col)+text(a,224,names[j],col,34,Math.min(95,pitch-5)),ms*j);
    })+text(320,276,unit,dim,26);
  };
  const walk=(start,k,rev=false)=>hops(Array.from({length:k+1},(_,j)=>days[(start+(rev?-j:j)+7)%7]).join(' '),k===1?'Tag':'Tage',rev);
  add('t-1000-days',null,null,walk(0,6));
  add('t-chain-today',null,null,walk(5,3,true));
  add('t-chain-day-before',null,null,null,walk(2,1));
  add('t-five-days-ago',null,null,walk(4,5));
  add('day-before-after',walk(2,2),walk(4,1,true));
  add('vorgestern',walk(4,2),walk(4,3));
  add('h4t-sieben-naechte',hops('Sa So Mo Di Mi','Nächte'),hops('Sa So Mo Di Mi Do Fr Sa','Nächte'));
  add('smlb-morgen-woche',null,walk(4,7));
  add('smlb-weihnachten-neujahr',null,hops('25. 26. 27. 28. 29. 30. 31. 1.','Tage'),walk(2,7));
  add('t-xmas-silvester',null,hops('24. 25. 26. 27. 28. 29. 30. 31.','Tage im Dezember'));
  add('t2a-tag-60',null,hops('28.2. 1.3.','Tag'));
  add('smlf-september-drei-tage',null,null,hops('29.9. 30.9. 1.10. 2.10.','Tage'));
  add('m2b-tage-aelter',null,null,hops('2.6. 1.6. 31.5. 30.5.','Tage zurück',true));
  add('t-every-tenth',hops('1. 2. 3. 4. 5. 6. 7. 8.','Abstände zu je zehn Tagen'),null,hops('Mo Do So Mi Sa Di Fr Mo','Abstände zu je zehn Tagen'));
  add('m2b-gleicher-wochentag',null,null,null,null,hops('4.4. 6.6. 8.8. 10.10. 12.12.','Abstände zu je neun Wochen'));
  add('m2b-geburtstag-sprung',walk(6,3),walk(2,2),null,walk(4,3),walk(0,2));
  add('t2a-schalttag-samstag',null,null,walk(5,5),null,hops('2020 2024 2028 2032 2036 2040 2044 2048','Sprünge zu je vier Jahren'));
  plans.get('t2a-februar-fuenf-freitage')[4]=walk(4,5);

  // Zeitachse mit proportionalen Teilstrecken. Der Pfeil zeigt die
  // Richtung der Rechnung auf, auch beim Zurückrechnen ab einem Termin.
  function timeline(times,lengths,labels,unit='min',reverse=false) {
    return ()=>{
      const names=times.split(' '), parts=labels.split('/'), total=lengths.reduce((a,b)=>a+b);
      const x=t=>68+504*t/total;
      let t=0;
      const band=lengths.map((v,j)=>{
        const start=x(t),end=x(t+v),middle=(start+end)/2,w=end-start;
        const delay=1700*(reverse?total-t-v:t)/total,ms=1700*v/total;
        t+=v;
        const color=[gold,mint,coral,cream][j%4];
        return text(middle,77,parts[j],color,28,w-6)
          +rect(start,115,w,50,faint,0)
          +trace(`M${reverse?end:start} 140H${reverse?start:end}`,color,delay,ms,w,45,"butt")
          +beat(text(middle,150,String(v).replace('.',',')+(unit?' '+unit:''),ink,29,w-4),delay+.45*ms);
      }).join('');
      t=0;
      const marks=names.map((name,j)=>{
        if(j)t+=lengths[j-1];
        const at=x(t),delay=1700*(reverse?1-t/total:t/total);
        const limit=Math.min(122,504*Math.min(lengths[j-1]||total,lengths[j]||total)/total-5);
        return line(`M${at} 98V182`,ink,5)+dot(at,100,6,cream)
          +beat(dot(at,184,9,cream)+text(at,232,name,cream,32,limit),delay);
      }).join('');
      const d=reverse?-1:1, begin=reverse?572:68;
      const guide=trace(`M${begin} 267h${d*504}`,mint,0,1700,504,3)
        +beat(line(`M${begin+d*492} 258l${d*12} 9 ${-d*12} 9`,mint,4),1530);
      return band+marks+guide;
    };
  }
  const t=timeline;
  add('h4t-hotelnacht',t('15:00 0:00 11:00',[9,11],'Anreisetag/Abreisetag','h'));
  add('h4t-naeher-an-mitternacht',null,t('23:30 0:00 0:45',[30,45],'davor/danach'));
  add('h1t-mitternacht',null,t('18:00 0:00 0:00 18:00',[6,24,18],'Fr/Samstag/Sonntag','h'));
  add('h1t-winternacht',t('16:00 0:00 8:00',[8,8],'Abend/Morgen','h'));
  add('smlb-pizzateig-36h',null,t('10:00 10:00 22:00',[24,12],'Freitag bis Samstag/Samstag','h'));
  add('st26-kuss',null,null,t('23:58 0:00 0:01',[2,1],'Altes Jahr/Neues Jahr','min',true));
  add('h2t-zwillinge-silvester',null,t('23:55 0:00 0:05',[5,5],'31. Dezember/1. Januar'));
  add('h2t-bis-mitternacht',null,t('12:00 20:00 0:00',[8,4],'vergangen/übrig','h'));
  add('smle-kino-werbung',null,t('20:00 20:15 20:20',[15,5],'Werbung bis zur Ankunft/Rest'),t('20:00 20:15 20:20',[15,5],'Vor der Ankunft/bis Film'));
  add('smle-waschmaschine-ende',null,t('18:00 21:00 23:00',[3,2],'Warten/Waschen','h',true),t('18:00 21:00 23:00',[3,2],'Warten/Waschen','h'));
  add('smlf-auflauf-brot',null,t('18:30 18:45 18:55',[15,10],'Auflauf allein/mit Brot','min',true),
    t('18:30 18:45 18:55',[15,10],'Auflauf allein/mit Brot'));
  add('smlb-zwillinge-oktober',null,t('2:45 2:00 2:15',[15,15],'Sommerzeit/Winterzeit'));
  add('smlb-sbahn-verspaetung',null,t('10:00 10:05 10:15',[5,10],'vor Ankunft/Warten'));
  add('smlb-parkscheibe-zeit',null,t('14:10 14:30 16:30',[20,120],'Puffer/Parkzeit'));
  add('t2b-tokio',null,t('20:00 0:00 4:00',[4,4],'Montag/Dienstag','h'));
  add('smlb-silvester-zweimal',null,null,t('19:00 0:00 12:00',[5,12],'31. Dezember/1. Januar','h',true));
  add('t-train-minutes',null,null,null,t('14:48 15:00 15:13',[12,13],'bis zur vollen Stunde/Rest der Fahrt'));
  add('t2b-zehntel',null,t('59,8 60,0 60,2',[.2,.2],'bis zur Minute/danach','s'),hops('59,8 59,9 60,0 60,1 60,2','Zehntelsekunden'));
  add('smlb-schalttag-alter',hops('2000 2004 2008 2012 2016 2020 2024','Schalttage nach der Geburt'));
  add('smlc-halbwertszeit',t('15:00 20:00 1:00',[5,5],'erste fünf Stunden/weitere fünf Stunden','h'),null,t('15:00 20:00 1:00',[5,5],'Ganz → halb/Halb → Viertel','h'));
  add('hfb-seilbahn',null,t('0 8 12 20',[8,4,8],'Bergfahrt/Halt/Talfahrt'),t('0 8 12 20 24',[8,4,8,4],'Bergfahrt/Halt/Talfahrt/Halt'));
  add('h1t-vor-in-zwanzig',null,null,t('20 40 60',[20,20],'bis heute/ab heute','Jahre'));
  add('h2t-doppelt-in-fuenf',null,t('10 15 20',[5,5],'bis heute/ab heute','Jahre'));
  add('h2t-drittel-verheiratet',null,null,t('0 24 36',[24,12],'vor der Hochzeit/Ehe','Jahre'));
  add('smlc-akku-halb-so-schnell',null,null,null,t('0 % 50 % 100 %',[30,60],'erste Hälfte/zweite Hälfte'));
  add('t2a-jahresmitte',null,null,null,hops('30.6. 1.7. 2.7.','Tage nach dem ersten Halbjahr'));

  // Zwei Spuren mit demselben Nullpunkt und Maßstab. Bei Lesepause und
  // ohne Bewegung bleibt der gemeinsame Endvergleich vollständig sichtbar.
  function lanes(unit,a,b){
    return ()=>{
      const total=row=>row.slice(1).reduce((sum,v)=>sum+v,0);
      const maximum=Math.max(total(a),total(b)),scale=392/maximum;
      const number=v=>String(v).replace('.',',');
      const end=152+scale*Math.min(total(a),total(b));
      return text(348,48,unit,dim,27)+[a,b].map((row,i)=>{
        const y=76+i*110;
        let x=152;
        return text(74,y+41,row[0],cream,30,138)+rect(152,y,392,62,faint)
          +row.slice(1).map((v,j)=>{
            const w=scale*v,delay=(x-152)*1450/392,ms=w*1450/392;
            const pic=beat(rect(x+1,y,w-2,62,j%2?gold:mint,5),delay,ms,true)
              +(row.length>2&&w>45?beat(text(x+w/2,y+41,number(v),ink,29,w-6),delay+ms*.7):'');
            x+=w;
            return pic;
          }).join('')+beat(text(589,y+43,number(total(row)),i?gold:mint,34,88),1470);
      }).join('')+beat(line(`M${end} 65V258`,cream,3)+dot(end,65,6,cream)+dot(end,258,6,cream),1580);
    };
  }
  const l=lanes;
  plans.get('h4t-hotelnacht')[1]=l('Stunden',['Hotel',9,11],['Tag',24]);
  plans.get('h1t-winternacht')[1]=l('Stunden',['Nacht',8,8],['Tag',8]);
  add('smlc-halbe-zeit-strecke',null,null,null,l('Minuten',['Anna',40,40],['Ben',60,30]));
  add('smlc-reisezeit-tuer-zu-tuer',null,l('Stunden',['Flug',1,1.5,1,1],['Zug',4]));
  add('smlb-mikrowelle-90',null,l('Sekunden',['1:00',60],['0:90',60,30]));
  add('t2c-hoerbuch-tempo',null,null,l('Hörzeit in Stunden',['Normal',6],['1,5-fach',4]),l('Stunden',['Gesamt',4,2],['Gehört',4]));
  add('smlf-termin-ueberlappung',null,t('9:45 10:45 11:30',[60,45],'Erste Stunde/Rest'),l('Minuten',['Nötig',105,15],['Frei',105]));
  add('h4t-anderthalb-stunden',null,l('Minuten',['Film A',60,30],['Film B',90,10]));
  add('h3a-einholen',l('Weg je fünf Minuten in Teilen',['Freund',1,1,1],['Du',2]),l('Weg je fünf Minuten in Teilen',['Freund',1,1,1,1],['Du',2,2]));
  add('h2t-arbeitsanteil',null,null,l('Stunden pro Woche',['Viertel',42],['Arbeit',8,8,8,8,8]));
  add('h2t-abstand-bleibt',l('Heute · Beispiel in Jahren',['Tom',10,10,10],['Mia',10]),l('Zehn Jahre später',['Tom',20,20],['Mia',20]));
  add('h3a-vollmond',l('Tage',['Monat',30],['Zyklus',29.5]),l('Tage im Schaltjahr',['Februar',29],['Zyklus',29.5]));
  add('h3a-zwei-linien',null,null,t('A B A',[1,9],'B/Minuten mit Linie A als nächster Bahn',''));
  add('h1t-verschlafen',null,l('Stunden pro Tag',['Tag',8,8,8],['Schlaf',8]),l('Jahre',['Leben',20,20,20],['Schlaf',20]));
  add('smle-februar-schlaf',null,l('Schlafstunden je Monat',['31 Nächte',248],['30 Nächte',240]),l('Schlafstunden je Monat',['30 Nächte',240],['Februar',224]));
  add('t2a-zwei-jahre-sonntage',l('Tage',['Jahr 1',365],['Jahr 2',366]));
  add('h2t-halbjahre',null,l('Tage im Schaltjahr',['1. Hälfte',182],['2. Hälfte',184]));
  add('h1t-zwei-wochen',null,l('Termine · mindestens pro Jahr',['2 je Monat',24],['14-täglich',26]));


  // Eine gemeinsame Woche pro Zeile. Punkte bezeichnen markierte Tage.
  // Lauftraining und Urlaub rutschen über den Sonntag hinaus in die Folgezeile.
  function weeks(rows,key){
    return ()=>{
      const h=Math.min(68,204/rows.length), y0=53+(204-h*rows.length)/2;
      return seq(7,d=>text(77+d*81,38,days[d],d>4?gold:cream,29))
        +rows.map((week,r)=>seq(7,d=>{
          const x=77+d*81,y=y0+r*h,ch=week[d];
          if(ch===' ')return '';
          const color=ch==='*'?gold:mint;
          return rect(x-37,y,74,h-5,faint)
            +(ch==='-'?'':beat(rect(x-37,y,74,h-5,color)
              +(ch==='*'?dot(x,y+(h-5)/2,Math.min(11,h*.24),ink):line(`M${x-10} ${y+h/2-3}l7 7 14 -14`,ink,5)),
              (r*7+d)*1650/(rows.length*7)));
        })).join('')+text(320,289,key,cream,26);
    };
  }
  add('h2t-urlaub-am-stueck',weeks(['+++++--','+++++--'],'Zehn Urlaubstage'),
    weeks(['     **','+++++**','+++++**'],'Urlaub und drei freie Wochenenden'));
  add('h2t-urlaubswochen',null,weeks(['+++++**'],'Fünf Urlaubstage und das Wochenende'),
    weeks(Array(6).fill('+++++**'),'Sechs Wochen mit je fünf Urlaubstagen'));
  add('h2t-jeden-zweiten-tag',weeks(['+-+-+-+'],'Lauftage dieser Woche'),
    weeks(['      *','-+     '],'Montag ist Ruhetag'),weeks(['+-+-+-+','-+-+-+-'],'Lauftage beider Wochen'));
  add('a-tage-jeder-zweite',weeks(['+-+-+-+'],'Jeder zweite Tag'),null,weeks(['+-+-+-+','-+     '],'Weiter in der nächsten Woche'));
  add('t2a-mo-fr-dazwischen',null,weeks(['*+++*  '],'Start und Ende zählen nicht'),weeks(['-+++-  '],'Die Tage dazwischen'));
  add('h1t-wochenmitte',null,weeks(['***+***'],'Drei Tage auf jeder Seite'));
  add('smle-paket-werktage',null,weeks(['    *+-'],'Versand am Freitag · Sonntag zählt nicht'),weeks(['    *+-','+      '],'Zwei Werktage nach dem Versand'));
  add('t2a-kw-zehn-tage',null,weeks(['  *++++','+      '],'Fünf Tage ab Mittwoch'),weeks(['  *++++','++++++ '],'Zehn Tage ab Mittwoch'));
  add('t-weekday-skip',null,weeks(['+-+-+-+'],'Jeder zweite Wochentag'),weeks(['+-+-+-+','-+-+-+-','+      '],'Nach Samstag wieder Montag'));

  // Ein später überarbeiteter Schritt fällt auf das Standardbild zurück.
  function stamp(q,s) {
    let h=0;
    for(const c of [q.q,s.text,s.board,s.big].join('|'))h=Math.imul(31,h)+c.charCodeAt(0)|0;
    return (h>>>0).toString(36);
  }
  const reviewed={
    'a2a-sonntage-gerade':["1ux7e3v",null,null,"18jfgdt","97iq8u"],
    'h1t-dritter-mittwoch':[null,"iedvt6","1h3is7q"],
    'h2t-tonne-dreimal':[null,"1rzh5if","1xnxnr5"],
    't2a-februar-fuenf-freitage':["19xwvmj","p9git4",null,null,"opj9k9"],
    'smlb-februar-fuenf-montage':["w2d57g",null,"7z8fhb"],
    'smlb-fuenf-wochenenden-monat':["x0114x",null,null,"1i3hc5w"],
    't2a-mehr-dienstage':[null,null,null,null,"1mkb2ke"],
    't2a-sechs-zeilen':["1at9su6","4go2mr","1b0qs56"],
    'h6-februar-wochen':[null,"2fbxd3","jb8qke"],
    't-mondays-30':["1vhqeqk","1njnxkt","1xlcjzu"],
    't-weekday-13':["h4y931","uxyyqk"],
    'smlb-erster-und-29':[null,"1kp685d","7cdlvb"],
    'smlb-stammtisch-wochen':[null,"cssz13"],
    't2a-kw-vierter':[null,"mws6m8","d7gr2b"],
    't2a-kw53':["hy7mc4"],
    'a-februar-gleich':[null,"v3ptfp"],
    'h2t-maerz-wie-februar':[null,"xgxm0h"],
    't-1000-days':[null,null,"85rz5q"],
    't-chain-today':[null,null,"wteq2o"],
    't-chain-day-before':[null,null,null,"1jklr2c"],
    't-five-days-ago':[null,null,"18ib2nh"],
    'day-before-after':["umcaqu","1c2nmkr"],
    'vorgestern':["1i71let","hna62a"],
    'h4t-sieben-naechte':["11ryyvh","grdjpv"],
    'smlb-morgen-woche':[null,"gdpcfu"],
    'smlb-weihnachten-neujahr':[null,"13s735p","dbeuj4"],
    't-xmas-silvester':[null,"1yrbvkz"],
    't2a-tag-60':[null,"3d0vlu"],
    'smlf-september-drei-tage':[null,null,"13rrmi0"],
    'm2b-tage-aelter':[null,null,"125jlmx"],
    't-every-tenth':["1jomcij",null,"14440s8"],
    'm2b-gleicher-wochentag':[null,null,null,null,"lbzhw2"],
    'm2b-geburtstag-sprung':["ait6di","utzu7x",null,"ivi32y","fi58qh"],
    't2a-schalttag-samstag':[null,null,"zgxh3r",null,"e6dpez"],
    'h4t-hotelnacht':["vr90l9","ci7wrk"],
    'h4t-naeher-an-mitternacht':[null,"16nyaq2"],
    'h1t-mitternacht':[null,"esby50"],
    'h1t-winternacht':["up7btr","3j62b"],
    'smlb-pizzateig-36h':[null,"bsknob"],
    'st26-kuss':[null,null,"1bkv108"],
    'h2t-zwillinge-silvester':[null,"1w3bt7o"],
    'h2t-bis-mitternacht':[null,"1xqinrq"],
    'smle-kino-werbung':[null,"15etzz7","ungfs5"],
    'smle-waschmaschine-ende':[null,"n16j3j","1ys485"],
    'smlf-auflauf-brot':[null,"s6mloo","1d3z8yp"],
    'smlb-zwillinge-oktober':[null,"1wfqdxp"],
    'smlb-sbahn-verspaetung':[null,"10auc7m"],
    'smlb-parkscheibe-zeit':[null,"xyadvd"],
    't2b-tokio':[null,"7aaris"],
    'smlb-silvester-zweimal':[null,null,"oeroks"],
    't-train-minutes':[null,null,null,"18hnwcv"],
    't2b-zehntel':[null,"15sksc4","19xx2t6"],
    'smlb-schalttag-alter':["m6essx"],
    'smlc-halbwertszeit':["2ght1k",null,"1pgwlzv"],
    'hfb-seilbahn':[null,"60x4i4","rla5v0"],
    'h1t-vor-in-zwanzig':[null,null,"t8cl2t"],
    'h2t-doppelt-in-fuenf':[null,"sjf369"],
    'h2t-drittel-verheiratet':[null,null,"ohvcmy"],
    'smlc-akku-halb-so-schnell':[null,null,null,"14bg50r"],
    't2a-jahresmitte':[null,null,null,"6sk7f5"],
    'smlc-halbe-zeit-strecke':[null,null,null,"m0fwjr"],
    'smlc-reisezeit-tuer-zu-tuer':[null,"1gacxpb"],
    'smlb-mikrowelle-90':[null,"1qcwic7"],
    't2c-hoerbuch-tempo':[null,null,"1b67xe2","biuszj"],
    'smlf-termin-ueberlappung':[null,"1rk1jo0","13dg57z"],
    'h4t-anderthalb-stunden':[null,"ntfiim"],
    'h3a-einholen':["rmgqgb","hmbdxi"],
    'h2t-arbeitsanteil':[null,null,"xrmyde"],
    'h2t-abstand-bleibt':["1533nxb","1ylp76c"],
    'h3a-vollmond':["7rggw4","14sgsu9"],
    'h3a-zwei-linien':[null,null,"w888sv"],
    'h1t-verschlafen':[null,"1r5e0sg","1a1tadx"],
    'smle-februar-schlaf':[null,"fuxqqy","h3dr90"],
    't2a-zwei-jahre-sonntage':["1o6yhbq"],
    'h2t-halbjahre':[null,"ceyuli"],
    'h1t-zwei-wochen':[null,"gfpr2g"],
    'h2t-urlaub-am-stueck':["8jsuux","1pufwha"],
    'h2t-urlaubswochen':[null,"131sxqw","1clkrfv"],
    'h2t-jeden-zweiten-tag':["34v9kf","1icshs8","jis2u0"],
    'a-tage-jeder-zweite':["1n5cui9",null,"ba9pw9"],
    't2a-mo-fr-dazwischen':[null,"1bgmc0o","8ahk2p"],
    'h1t-wochenmitte':[null,"1vnu3lu"],
    'smle-paket-werktage':[null,"1mvto6c","1e5wfkg"],
    't2a-kw-zehn-tage':[null,"1i1y6fx","139v5mc"],
    't-weekday-skip':[null,"di1354","1ut8ndz"]
  };
  function draw(q,step,index,steps){
    if(q?.cat!=='Zeit'||q.wechsel||!step?.text||!Number.isInteger(index))return null;
    const frame=plans.get(q.id)?.[index];
    if(!frame||reviewed[q.id]?.[index]!==stamp(q,step))return null;
    const svg=document.createElementNS(ns,'svg');
    for(const [k,v] of Object.entries({xmlns:ns,'class':'sml-zeit',viewBox:'0 0 640 300',
      width:'100%',height:'100%','text-anchor':'middle','font-family':'Arial, sans-serif',
      'font-weight':'700','aria-hidden':'true'}))svg.setAttribute(k,v);
    svg.innerHTML=styles+frame();
    return svg;
  }
  root.SMLZeit={draw};
})(window);
