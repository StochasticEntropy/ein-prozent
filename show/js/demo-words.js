// Wortwerkstatt der Abendshow. Regie nur für die jeweils gesichtete Frage und Erklärzeile.
// Großbuchstaben wandern, kleine bleiben liegen. > neu ordnen, < rückwärts lesen,
// - streichen, + ersetzen/ergänzen, @ aus Wortzeilen pflücken. ! und ? kennzeichnen Fehlversuche.
(function(root){
  'use strict';
  function stamp(q,s) {
    const input=[q.q,s.text,s.board,s.big].join('|');
    let h=0;
    for(const c of input) h=Math.imul(31,h)+c.charCodeAt(0)|0;
    return (h>>>0).toString(36);
  }
  const plans=new Map();
  function plan(id,i,key,score){plans.set(id+'/'+i,{key,score});}
  plan('anagram-tiger',1,'5sih7x','RETIG>TIGER');
  plan('palindrome',0,'1vtkghj','RADAR<RADAR;KAJAK<KAJAK;RENTNER<RENTNER');
  plan('palindrome',1,'oomgr6','REGAL<LAGER');
  plan('anagram-italy',0,'4kawd4','talIENi>IEN');
  plan('anagram-italy',1,'d6rfvs','TALienI>TALI');
  plan('anagram-italy',2,'3fuhat','TALIENI>ITALIEN');
  plan('denmark',2,'36bld4','MÄNEDARK>DÄNEMARK');
  plan('jfm',0,'gcsb0b','@Januar Februar März April>JFMA');
  plan('jfm',1,'q4qe2q','@Mai Juni Juli August>MJJA');
  plan('mdm',0,'1lnti25','@Montag Dienstag Mittwoch Donnerstag>MDMD');
  plan('mdm',1,'13ulwaq','@Freitag Samstag Sonntag>FSS');
  plan('ezdv',1,'1jpwoy9','@Eins Zwei Drei Vier>EZDV');
  plan('ezdv',2,'9bowak','@Fünf Sechs Sieben Acht>FSSA');
  plan('planets',1,'1i1qi20','@Merkur Venus Erde Mars>MVEM');
  plan('planets',2,'11pqsdj','@Jupiter Saturn Uranus Neptun>JSUN');
  plan('m2a-alphabet-im-satz',0,'9sqqjc','Am BaCh campen DrEi>ABCDE');
  plan('m2a-alphabet-im-satz',2,'11rtrbh','hasen jagen kleIne>I');
  plan('m2a-vokaltausch-mund',4,'1mlkkke','MOND+MUND');
  plan('m2a-unveraenderlich',3,'1a8o736','LEERES>LREEES');
  plan('ww-teepause',1,'1ai5akn','TOM HATTE EIN ESSEN>TOM HAT TEE IN ESSEN');
  plan('ww-teepause',2,'518chy','tom hat TEE in essen>TEE');
  plan('ww-postkarte',1,'1tepllo','LIEBE RIKA>LIEB ERIKA');
  plan('ww-postkarte',2,'1244syz','lieb ERIKA>ERIKA');
  plan('ww-vorname',1,'11mo2c','MAI KÄFER>MAIK ÄFER');
  plan('ww-vorname',2,'1stctv5','MAIK äfer>MAIK');
  plan('wk-eid',2,'iy7p7r','krEIDE-EIDE');
  plan('wk-morgen',0,'yql3bf','HASE>HESA');
  plan('wk-morgen',1,'117oaoc','KROKODIL>KRIKODOL');
  plan('wk-morgen',2,'bke7g8','PALIKEN>PELIKAN');
  plan('wk-echo',0,'1xn4xlb','kofFER>FER');
  plan('wk-echo',1,'ubi9l8','fedER>ER');
  plan('wk-echo',2,'1jilvqj','anANAS>ANAS');
  plan('wk-gedicht',0,'lk9l4','TURM+WURM');
  plan('wk-gedicht',1,'uj8xfn','dOTTER-OTTER');
  plan('wk-gedicht',2,'mc1sek','DRAMA+LAMA;TISCH+FISCH');
  plan('wk-gedicht',3,'1trv8l5','@Wurm Otter Lama Fisch>WOLF');
  plan('wd-pollerschaden',2,'1jqw7zz','UMgeFAHREN-UMFAHREN');
  plan('wd-stegwohnung',1,'d7ahlk','HAUS BOOT>BOOT S HAUS');
  plan('h2b-kuhmilch',2,'5l7s68','MILCH SCHAF>SCHAF MILCH');
  plan('h2b-kuhmilch',1,'1o19oj5','MILCH KUH>KUH MILCH');
  plan('h2b-nimmer',2,'c8l3pw','nIMMER-IMMER');
  plan('h2b-bonbon',2,'x2wpjd','BON BON>BONBON');
  plan('h2b-siebenacht',1,'heej3g','siebeN ACHT>NACHT');
  plan('h2b-jason',2,'5fjxqy','@Juli August September Oktober November>JASON');
  plan('smlf-zahl-im-wort',1,'ost6ew','schACHTel>ACHT;ZWEIfel>ZWEI;gemEINSam>EINS');
  plan('smld-mailand',1,'gya6fj','MAIland>MAI');
  plan('smld-stadt-tier',1,'8gat8f','WOLFsburg>WOLF;SCHWEINfurt>SCHWEIN;wESEL>ESEL');
  plan('smld-wien-wein',1,'armshx','WIEN>WEIN');
  plan('s-fisch',1,'1qfi19r','TISCH+FISCH');
  plan('s-nebel',1,'1d21816','NEBEL<LEBEN');
  plan('s-eule',1,'1d0rbv7','bEULE>EULE;kEULE>EULE;hEULEn>EULE');
  plan('s-leid',1,'w13re0','kLEID-LEID');
  plan('s-birne',1,'1kx2cf0','NERIB<BIREN');
  plan('s-birne',2,'12hkvrz','BIREN>BIRNE');
  plan('s-igel',2,'7l0r2o','zweI GELbe>IGEL');
  plan('s-golf',1,'1gv0ma1','WOLF+GOLF;GOLF+GOLD');
  plan('s-golf',2,'xctcm0','WOLF+WOLD!');
  plan('s-hantel',1,'15jyqyr','HUND MANTEL>MUND HANTEL');
  plan('s-regal',1,'16t37w4','LAGER<REGAL');
  plan('s-reittier',2,'1goykkf','REITTIER<REITTIER');
  plan('s-arzt',0,'1u1k0kb','ZRAT>ZART?');
  plan('s-arzt',2,'10f4al','ZRAT>ARZT');
  plan('s-finger',1,'1nmkhke','@Daumen Zeigefinger Mittelfinger Ringfinger>DZMR');
  plan('s-karten',1,'1575ga1','@Bube Dame König>BDK');
  plan('s-biene',1,'1ytw1c4','BEINE>BIENE');
  plan('s-mali',1,'14rbd8u','beI LAMpenlicht liest oma<MALI');
  plan('s-mali',2,'43i8st','beI LAMpenlicht<MALI');
  plan('s-sterne',0,'3hi5lj','SIRENE>EEINRS;SERIEN>EEINRS;RIESEN>EEINRS');
  plan('s-sterne',1,'12uffyy','STERNE>EENRST');
  plan('s-schienbein',1,'1hfvafu','INEBCHSNIE>II NN EE B SCH');
  plan('s-schienbein',2,'y6itnj','INEBCHSNIE>SCH IEN BEIN');
  plan('s-schifffahrt',2,'m875ko','SCHIFF FAHRT>SCHIFFFAHRT');
  plan('s-zahn',1,'c6js3p','ZEHN+ZAHN');
  plan('s-zahn',2,'6fm1st','ZEHN+ZEHE');
  plan('s-wochentage-rueck',1,'15d4qgu','MONTAG<GATNOM;DIENSTAG<GATSNEID');
  plan('s-wochentage-rueck',2,'3l0p62','MITTWOCH<HCOWTTIM');
  plan('s-frage-initialen',2,'1wxgi9f','@Welcher Buchstabe Kommt Als Nächstes>WBKAN');
  plan('s-lachs',1,'88j2d4','TORTE>OTTER');
  plan('s-lachs',2,'1x8hrh2','SCHAL>LACHS');
  plan('s-hering',1,'1c3bjrp','eHERING-HERING');
  plan('s-staubecken',3,'qtlnan','STAU BECKEN>STAUB ECKEN');
  plan('s-achtzehn',0,'gmfejw','hZNctaEH>ZEHN');
  plan('s-achtzehn',1,'8zfk5p','HCTA>ACHT');
  plan('s-achtzehn',2,'1i0kfne','HZNCTAEH>ACHT ZEHN');
  plan('s-zahlen-summe',1,'1ul4ch5','klaVIER>VIER;hELFer>ELF');
  plan('s-zahlen-summe',2,'1vdvtiu','nACHT>ACHT;lEINSamen>EINS');
  plan('s-monate-zweiter',1,'3dt6jy','@jAnuar fEbruar mÄrz aPril mAi>AEÄPA');
  plan('s-monate-zweiter',2,'bq7ke9','@jUni jUli aUgust sEptember>UUUE');
  plan('s-monate-zweiter',3,'1ea9dcq','oKtober>K');
  plan('s-zahlwort-ende',1,'sq5bi5','@einS zweI dreI vieR>SIIR');
  plan('s-zahlwort-ende',2,'1mt007k','@fünF sechS siebeN achT>FSNT');
  plan('s-zahlwort-ende',3,'rat6u3','neuN>N');
  plan('s-spiegel-uhu',2,'dazgee','UHU<UHU');
  plan('s2a-haut',1,'1lo1xeg','HUT+HAUT');
  plan('s2a-traube-r',1,'dxxbg3','TRaUBE-TRUBE!;GRaS-GRS!;BRaND-BRND!');
  plan('s2a-traube-r',2,'19tws2t','TrAUBE-TAUBE;GrAS-GAS;BrAND-BAND');
  plan('s2a-rede',1,'whytwj','ERDbeEre>REDE');
  plan('s2a-rede',0,'ft1w40','ERDBEERE>EEEE RR D B');
  plan('s2a-maus-esel',1,'oleu2u','MeAsUeSl>MAUS');
  plan('s2a-maus-esel',2,'mmvnwc','mEaSuEsL>ESEL');
  plan('s2a-kollegin',0,'892lj2','KOLLEGIN<NIGELLOK');
  plan('s2a-kollegin',1,'13rd5yk','nIGELlok>IGEL');
  plan('s2a-kollegin',2,'jvqsay','kolLEGIn<IGEL');
  plan('s2a-schalter',3,'pm9u6y','SCHAL ALTER>SCHALTER');
  plan('s2a-ananas-ana',1,'19cu4gl','ANAnas>ANA');
  plan('s2a-ananas-ana',2,'dd6k2z','anANAs>ANA');
  plan('s2a-ananas-ana',3,'nwursr','ANANAS>ANA ANA');
  plan('s2a-fuchs-fehler',0,'a4gqe1','AFKE+AFFE;HOND+HUND');
  plan('s2a-fuchs-fehler',1,'yxufdl','ELSH+ELCH;HUKN+HUHN');
  plan('s2a-fuchs-fehler',2,'1vt3qgk','AMTEL+AMSEL');
  plan('s2a-fuchs-fehler',4,'1p4yz7k','@afFe hUnd elCh huHn amSel>FUCHS');
  plan('s2a-zebra-raetsel',3,'1nmrztn','@Ziege hEft Braut oRt lAger>ZEBRA');
  plan('s2a-adlerchering',0,'s9ye5s','ADLERcHERING>ADLER HERING');
  plan('s2a-adlerchering',3,'lpc8xr','adLERCHEring>LERCHE');
  plan('s2a-kaffeekanne',1,'1bi72b5','KAFFeeKANNe>KK AA FF NN');
  plan('s2a-kaffeekanne',2,'16ekurc','kaffEEkannE>EEE');
  plan('s2a-kaffeekanne',3,'uprp51','KAFFEEKANNE>KK AA FF NN EEE');
  plan('s2a-hund-lachs',0,'1n12me1','hunlDACHS>DACHS');
  plan('s2a-hund-lachs',1,'w1nsxs','HUNLdachs>HUNL!');
  plan('s2a-hund-lachs',2,'1yzci16','HUNlDachs>HUND');
  plan('s2a-hund-lachs',3,'12k7do3','HUNlDachs>HUND;hunLdACHS>LACHS');
  plan('s2a-lampe-ampel',3,'pyp42t','LAMPE>ALMPE>AMLPE>AMPLE>AMPEL');
  plan('s2a-lampe-ampel',1,'j03k98','LAMPE>AMPEL');
  plan('s2a-doppel-elster',2,'etq4s5','@mEer baLl taSse miTte bEet heRr>ELSTER');
  plan('s2a-treppe-pinguin',1,'1v4pwjl','@Paket kIste soNne berG>PING');
  plan('s2a-treppe-pinguin',2,'1w6ft5w','@radaU safarI kapitäN>UIN');
  plan('s2a-treppe-pinguin',3,'ccunv4','@Paket kIste soNne berG radaU safarI kapitäN>PINGUIN');
  plan('s2b-salami',1,'bj9yfy','@SAlat LAma MInute>SALAMI');
  plan('s2b-fasan',4,'1sadppv','soFA SANdale>FASAN');
  plan('s2b-reim-rechnen',0,'ogtdhl','STIER+VIER');
  plan('s2b-reim-rechnen',1,'1y0da5y','mACHT-ACHT;SchIEBEN-SIEBEN');
  plan('s2c-fussball-tausch',0,'1k3238r','SPIEL BALL>BALL SPIEL;BLUMEn TOPF-TOPF BLUME;HAUS GARTEN>GARTEN HAUS');
  plan('st26-kueche',1,'49dk2g','SCHWEIN+SCHAL');
  plan('st26-limonade',1,'2lhh5m','LImoNAde-LINA');
  plan('st26-zugabe',0,'15gsvya','RadiO<OR');
  plan('st26-zugabe',1,'j0195r','NorD<DN');
  plan('st26-zugabe',2,'6waxuh','RiesE<ER;OR DN ER>ORDNER');
  plan('w-palme',0,'1pb46zt','LAMPE>AELMP');
  plan('w-palme',1,'13h9if4','AMPEL>AELMP;PALME>AELMP');
  plan('w-palme',2,'1lr8pm3','LAMPE>PALME');
  plan('w-tier-im-tier',1,'1ryd1lh','aMEISE>MEISE;schWALbe>WAL;trutHAHN>HAHN');
  plan('w-schmetterling',2,'1k9zjcl','SCHMTTRLNG+SCHMETTERLING');
  plan('w-geier',1,'nxv1wx','gEIER-EIER');
  plan('w-gastanker',1,'ir66lv','GAS TANKER>GAST ANKER');
  plan('w-rueckstand',1,'we7kx0','DNATS<STAND');
  plan('w-telestichon',0,'1bc3b3e','@Heute Kommen Nicht Alle>HKNA!');
  plan('w-telestichon',1,'1myyqxo','@heutE kommeN nichT allE>ENTE');
  plan('w-farbe-tausch',0,'1s7uhfo','bROT-ROT?');
  plan('w-farbe-tausch',2,'u48zmf','GELD+GELB;ROST+ROSA;BRAUT+BRAUN');
  plan('w-hai',1,'pila7m','IAH<HAI');
  plan('w-alle-vokale',2,'81fid8','dAUmEnkInO>AUEIO');
  plan('w-satz-tier',0,'s87sv8','elLA MAl>LAMA');
  plan('w-satz-tier',1,'5r4abt','bäckeR EHrt>REH;rutH UND>HUND');
  plan('w-krapfen',2,'ps47qw','KARPFEN>KRAPFEN');
  plan('w-ton',2,'m7dqb3','NOT<TON');
  plan('w-blumentopferde',2,'l0cfan','BLUMENTOPF ERDE>BLUMENTO PFERDE');
  plan('w-akrostichon',1,'pypuoa','@Katrin Aß Täglich Zwei Eier>KATZE');
  plan('w2b-bauch',0,'2g0pdc','BAUm-BAU');
  plan('w2b-bauch',1,'1gaqqug','BAU+BAUCH');
  plan('w2b-neid',0,'djthpd','HUND>DUNH!;ROSE>EOSR!;KATZE>EATZK!');
  plan('w2b-neid',1,'1r0qpv9','NEID>DEIN');
  plan('w2b-zebra',0,'1o3ow2d','TIgER-TIER;VIpER-VIER');
  plan('w2b-zebra',1,'lvg3y8','ADlER-ADER;ZEbRA-ZERA!');
  plan('w2b-hocker',1,'4aoc40','HOCKER>KOCHER');
  plan('w2b-sehne',0,'8bnbch','SEHEN>SEHNE');
  plan('w2b-sehne',2,'fpq3p9','RIECHEN>REICHEN');
  plan('w2b-hundert',2,'10fwpp3','HUNDert>HUND');
  plan('w2b-kamel',1,'1cemhw3','KAMEL>MAKEL');
  plan('w2b-stiefel',2,'1palj7f','sTiEfEl>TEE');
  plan('w2b-greis',2,'i72afb','gREIS-REIS;rEIS-EIS');
  plan('w2b-nagel',1,'14096fx','ANGEL>NAGEL');
  plan('w2b-nagel',2,'7dockf','LAGEN>NAGEL');
  plan('w2b-tunika',0,'1dbvnf','MANTEL>ANTELM!');
  plan('w2b-tunika',2,'1p4dmtp','UNIKAT>TUNIKA');
  plan('w2b-tunika',3,'keix5x','TUNIKA>UNIKAT');
  plan('w2b-ruebe',0,'1n3z13r','BLAU>LAUB');
  plan('w2b-ruebe',1,'2y4hty','LINSE>INSEL;RANKE>ANKER');
  plan('w2b-ruebe',2,'1xuqlzb','RÜBE>ÜBER');
  plan('w2b-volk',1,'hpel83','VOLl-VOL');
  plan('w2b-volk',2,'1m9a96x','VOL+VOLK');
  plan('w2b-sieben',2,'12703oa','SIEBen-SIEB');
  plan('w2b-natter',2,'67081w','NATTER>RATTEN');
  plan('w2b-zweite-reihe',0,'1s1ciws','KaNtInE>KNIE');
  plan('w2b-zweite-reihe',1,'117neo0','DiAgRaMm>DARM;FaLtUnG>FLUG');
  plan('w2b-zweite-reihe',2,'w8zjug','EiNsTiEg>ENTE');
  plan('w2b-leber-reihe',0,'9lne0b','lEBER-EBER?');
  plan('w2b-leber-reihe',1,'12yh9lp','TEuER-TEER;BAuCH-BACH;KIRsCHE-KIRCHE');
  plan('w2b-leber-reihe',2,'10h4jko','LEbER-LEER');
  plan('w2b-gans-reihe',0,'n83bj9','gEWÖLbe<LÖWE');
  plan('w2b-gans-reihe',1,'148i0az','KNIFf<FINK;REITSchule<STIER');
  plan('w2b-gans-reihe',2,'2gwwu6','fusSNAGel<GANS');
  plan('w2b-paartausch',1,'wecllu','UH DN>HU ND');
  plan('w2b-paartausch',2,'6qxup0','AK ZT E>KA TZ E');
  plan('w2b-paartausch',3,'1cab5j7','EN EB L>NE BE L');
  plan('w2b-ohr',1,'1d18p5t','ledeRHOse<OHR');
  plan('w2b-ohr',2,'1ijc2mu','jOgHuRt>OHR');
  plan('w2b-ohr',3,'8573dy','fRüHsOmmer<OHR');
  plan('a-lese-esel',2,'1wqcl0z','LESE<ESEL');
  plan('wk-buchstabenuhr',0,'187d9om','ACht>AC;ZEhn>ZE');
  plan('wk-buchstabenuhr',1,'1s5m5y2','NEUn-NEU');
  plan('z2c-sechzehn-siebzehn',1,'5wyzjn','SECHsZEHN-SECHZEHN');
  plan('z2c-sechzehn-siebzehn',2,'vk1sgj','SIEBenZEHN-SIEBZEHN');

  const css=`<style>
    @keyframes smlLesen {from{opacity:0;transform:translate(var(--dx),var(--dy))}15%{opacity:1}to{opacity:1;transform:translate(0,0)}}
    @keyframes smlWeg {from{stroke-dashoffset:1}}
    @keyframes smlLicht {from{opacity:0}}
    @media(prefers-reduced-motion:no-preference) {
      .sml-words .sw-fly {animation:smlLesen .74s cubic-bezier(.36,.04,.16,1) var(--t) both}
      .sml-words .sw-link {stroke-dasharray:1;animation:smlWeg .73s ease-in-out var(--t) both}
      .sml-words .sw-glow {animation:smlLicht .2s ease-out var(--t) both}
      .ws-paused .sml-words * {animation-play-state:paused!important}
      .calm .sml-words * {animation:none!important}
    }
  </style>`;
  const mint='#87edd0',gold='#ffd276',red='#ff9986',ink='#092d2e',cream='#fff4d8';
  const up=c=>c==='ß'?c:c.toUpperCase();
  const tile=(x,y,c,w,h,color,fg)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${Math.min(8,w*.17)}" fill="${color}"/><text x="${x}" y="${y+Math.min(w*.8,h*.7)*.34}" font-size="${Math.min(w*.8,h*.7)}" fill="${fg}">${c}</text>`;
  function line(d,t,c,opacity=1){
    return `<path class="sw-link" pathLength="1" style="--t:${t}ms" d="${d}" opacity="${opacity}" stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  }
  function letters(str,width,h,x,y,align=false) {
    const units=str.replace(/ /g,'').length+.45*(str.split(' ').length-1);
    const d=Math.min(h*.98,width/units),out=[];
    let left=align?x:x-units*d/2;
    for(const c of str){
      if(c!==' ') out.push({c:up(c),use:/[A-ZÄÖÜ]/.test(c),x:left+d/2,y,w:d*.88,h:Math.min(d*1.22,h)});
      left+=c===' '?d*.45:d;
    }
    return out;
  }
  // Beim Einfügen gleiche Buchstaben der Reihe nach verankern.
  function common(a,b){
    const dp=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
    for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)
      dp[i][j]=a[i].c===b[j].c?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
    let i=0,j=0;
    while(i<a.length&&j<b.length){
      if(a[i].c===b[j].c)b[j++].src=a[i++];
      else if(dp[i+1][j]>=dp[i][j+1])i++;
      else j++;
    }
  }
  // Wiederholte Buchstaben und gemeinsame Wortteile können mehrere Lesarten haben.
  // Nur die zur Erklärung gehörige nehmen. Doppelte Ziel- bzw. Startplätze sind Absicht.
  const routes={
    'TALIENI>ITALIEN':[6,0,1,2,3,4,5],
    'MILCH KUH>KUH MILCH':[5,6,7,0,1,2,3,4],
    'MILCH SCHAF>SCHAF MILCH':[5,6,7,8,9,0,1,2,3,4],
    'HAUS BOOT>BOOT S HAUS':[4,5,6,7,-1,0,1,2,3],
    'SPIEL BALL>BALL SPIEL':[5,6,7,8,0,1,2,3,4],
    'HAUS GARTEN>GARTEN HAUS':[4,5,6,7,8,9,0,1,2,3],
    'ANANAS>ANA ANA':[0,1,2,2,3,4],
    'SCHAL ALTER>SCHALTER':[0,1,2,3,4,7,8,9]
  };
  function swaps(rule){
    const words=rule.split('>');
    let last,body='';
    for(const [j,word] of words.entries()){
      const y=30+60*j,row=letters(word,480,49,320,y);
      const diff=last?row.map((v,k)=>v.c===last[k].c?-1:k).filter(k=>k>=0):[];
      if(last&&(diff.length!==2||diff.some((a,i)=>row[a].c!==last[diff[1-i]].c)))return null;
      const t=100+j*620;
      body+=`<text class="sw-glow" style="--t:${t}ms" x="146" y="${y+9}" font-size="26" fill="${cream}">${j}</text>`;
      row.forEach((v,k)=>{
        const src=diff.includes(k)?last[diff[1-diff.indexOf(k)]]:last?.[k];
        const color=diff.includes(k)?gold:'#184745';
        body+=`<g class="sw-fly" style="--dx:${src?src.x-v.x:0}px;--dy:${src?-60:0}px;--t:${t}ms">${tile(v.x,y,v.c,v.w,v.h,color,color===gold?ink:cream)}</g>`;
      });
      last=row;
    }
    return body;
  }
  function render(rule,k,n) {
    if(rule.split('>').length===5)return swaps(rule);
    const [,table,from,op,to,status]=rule.match(/^(@?)([a-zA-ZßäöüÄÖÜ ]+)([<>+\-])([A-ZÄÖÜ ]+)([!?]?)$/);
    const rows=from.split(' '),dy=300/n,top=k*dy,step=274/rows.length;
    const a=table?rows.flatMap((word,j)=>letters(word,288,Math.min(55,step*.86,290/Math.max(...rows.map(s=>s.length))),16,13+step*(j+.5),true)):
      letters(from,594,dy*(n===1 ? .29 : .34),320,top+dy*.235);
    const b=table?letters(to,status?214:276,66,status?452:475,150):letters(to,status?502:594,dy*(n===1 ? .29 : .34),320,top+dy*.765);
    const selected=a.filter(p=>p.use);
    if(routes[rule]){b.forEach((v,i)=>v.src=a[routes[rule][i]]);}
    else if(op==='+')common(a,b);
    else {
      if(op==='<')selected.reverse();
      const seq=selected.map(p=>p.c).join(''),target=b.map(p=>p.c).join('');
      if(seq===target)b.forEach((v,j)=>v.src=selected[j]);
      else{
        // Bei echten Umstellungen zuerst alle unveränderten Plätze sichern.
        b.forEach((v,j)=>{if(selected[j]?.c===v.c){v.src=selected[j];selected[j]=null;}});
        for(const v of b)if(!v.src){
          const j=selected.findIndex(p=>p?.c===v.c);
          if(j<0)return null;
          v.src=selected[j];selected[j]=null;
        }
      }
      if(b.length!==selected.length||b.some(v=>v.src.c!==v.c))return null;
    }
    if(b.some(v=>v.src&&v.src.c!==v.c))return null;
    if(rule==='SCHAL ALTER>SCHALTER'){
      b.push({...b[3],src:a[5],linkOnly:true},{...b[4],src:a[6],linkOnly:true});
    }
    const used=new Set(b.map(v=>v.src)),pick=rule==='ANANAS>ANA ANA'||(op!=='+'&&op!=='-'&&selected.length!==a.length);
    let paths='',base='',moves='';
    const start=k*330;
    // Beim Verschieben einer Wortgrenze bleibt die Buchstabenfolge identisch.
    // Die Kerben zeigen den alten und den neuen Schnitt auch im Standbild.
    if(from!==to&&from.replace(/ /g,'')===to.replace(/ /g,'')){
      for(const row of [a,b])for(const [j,p] of row.entries()){
        const next=row[j+1];
        if(next&&next.x-p.x>p.w*1.35)
          paths+=line(`M${(p.x+next.x)/2} ${p.y-p.h*.62}v${p.h*1.24}`,row===a?0:820,row===a?gold:mint);
      }
    }
    for(const [j,p] of a.entries()){
      const x=p.x,y=p.y,usedHere=used.has(p),strike=!usedHere&&!pick;
      const focus=usedHere&&(rule==='SCHAL ALTER>SCHALTER'?j>=3&&j<=6:pick||op==='<'||b[j]?.src!==p||Math.abs(x-b[j]?.x)>5);
      base+=tile(x,y,p.c,p.w,p.h,focus?gold:'#184745',focus?ink:cream);
      if(strike)base+=line(`M${x-.42*p.w} ${y+.35*p.h}l${p.w*.84} ${-.7*p.h}`,start+140,red);
      if(pick&&!table&&n===1&&a.length<=13)base+=`<text x="${x}" y="22" font-size="19" fill="${usedHere?gold:cream}">${j+1}</text>`;
    }
    for(const [j,v] of b.entries()){
      const p=v.src,t=start+400+j*Math.min(180,1200/b.length);
      const x=v.x,y=v.y,dx=p?p.x-x:0,dy=p?p.y-y:-42;
      if(p){
        const d=table?`M${p.x} ${p.y}C326 ${p.y} 326 ${y} ${x} ${y}`:
          `M${p.x} ${p.y+p.h/2}C${p.x} ${top+150/n} ${x} ${top+150/n} ${x} ${y-v.h/2}`;
        paths+=line(d,t-80,pick?gold:mint,pick ? .65 : .42);
      }
      if(v.linkOnly)continue;
      const fill=!p?gold:!pick&&op!=='<'&&p===a[j]&&Math.abs(dx)<5?'#28605a':mint;
      moves+=`<g class="sw-fly" style="--dx:${dx}px;--dy:${dy}px;--t:${t}ms">${tile(x,y,v.c,v.w,v.h,fill,fill===mint||fill===gold?ink:cream)}</g>`;
    }
    if(status)moves+=`<text class="sw-glow" style="--t:${start+880}ms" x="606" y="${b[0].y+10}" fill="${red}" font-size="32">${status==='!'?'×':'?'}</text>`;
    return paths+base+moves;
  }
  function draw(q,step,index,steps){
    const entry=plans.get(q?.id+'/'+index);
    if(!entry||!step||q.svg||entry.key!==stamp(q,step))return null;
    const rows=entry.score.split(';');
    const parts=rows.map((rule,i)=>render(rule,i,rows.length));
    if(parts.some(x=>!x))return null;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    for(const [attr,value] of Object.entries({class:'sml-words',viewBox:'0 0 640 300','aria-hidden':'true',
      'text-anchor':'middle','font-family':'Arial, sans-serif','font-weight':'700',width:'100%',height:'100%'}))svg.setAttribute(attr,value);
    svg.innerHTML=css+parts.join('');
    return svg;
  }
  root.SMLWords={draw};
})(window);
