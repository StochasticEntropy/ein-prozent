// Eigene Tafelschrift. Die Mittellinie ist zugleich die Spur der Kreide.
// Zeichenbreite, dann Punktepaare. | absetzen, Q quadratischer Bogen. Grundlinie bei 10.
const paths={
  A:'9 0 10 3.6 0 7 10|1.5 6.3 5.7 6.2',
  B:'8.5 0 0 0 10|0 0 Q6.5 -1 6 2.4 Q5.6 5 0 4.8 Q7 4 6.6 7.5 Q6.3 10.5 0 10',
  C:'9 6.7 1.1 Q5 -.8 2.7 .3 Q0 1.4 0 5.6 Q.1 12 6.6 9',
  D:'9 0 0 0 10|0 0 Q7 -.6 7 5 Q6.9 10.4 0 10',
  E:'8 5.9 0 0 .1 0 10 6 9.9|.1 5 4.7 4.9',
  F:'8 0 10 0 .2 6 0|0 5.1 4.7 5',
  G:'9.5 7 1 Q4 -1 2 .7 Q0 2 0 5.3 Q0 11.6 7 9.4 7 5.6 4.1 5.6',
  H:'9 0 0 0 10|0 5 6.8 4.7|6.9 0 6.9 10',
  I:'6 0 .1 3.8 0|2 0 2 10|0 10 4 9.9',
  J:'7.5 5.4 0 5.4 7 Q5.3 10 2.7 10 Q.7 10 0 8',
  K:'8.5 0 0 0 10|6 0 0 6|2.4 3.7 6.5 10',
  L:'8 0 0 0 10 6 9.9',
  M:'11 0 10 .4 0 4.5 7 8.6 0 9 10',
  N:'9 0 10 0 0 7 10 7 0',
  O:'9.5 4.3 .1 Q.1 -.6 0 5 Q-.1 10.1 3.6 10 Q7.4 10 7.4 5 Q7.5 .4 4 .1',
  P:'8.5 0 0 0 10|0 .1 Q6.5 -.8 6.4 2.8 Q6.1 6 0 5.5',
  Q:'10 3.9 0 Q0 0 0 5 Q-.2 10 3.6 10 Q7.5 10 7.5 5 Q7.6 0 3.8 0|4.4 7 8 11',
  R:'8.7 0 0 0 10|0 .1 Q6.5 -.8 6.3 2.7 Q6 5.7 0 5.1|2.5 5.1 6.7 10',
  S:'8.5 6.1 1 Q4 -.7 1.6 .5 Q-2 2.6 3.4 4.9 Q8.1 6.7 5.6 9 Q3.3 11 0 9',
  T:'9 0 .2 7 0|3.5 .1 3.5 10',
  U:'9 0 0 0 6.6 Q0 10 3.4 10 Q7 10 7 6.4 7 0',
  V:'9 0 .1 3.6 10 7 0',
  W:'12 0 0 2 10 5 2.9 7.8 10 10 0',
  X:'9 0 0 7 10|7 0 0 10',
  Y:'9 0 0 3.5 5.4 7 0|3.5 5.4 3.5 10',
  Z:'9 0 .2 7 0 0 10 7 9.9',
  a:'7.6 5.4 4.4 Q4.7 2.4 2 3.6 Q0 4.6 0 7.8 Q0 12.7 5.3 8|5.4 3 5.5 10',
  b:'7.8 0 0 0 10|0 5 Q5.8 .2 5.6 6.3 Q5.4 11 0 9.4',
  c:'7 4.8 3.6 Q.5 2.2 0 6.7 Q-.3 11.1 5 9.4',
  d:'7.8 5.4 4 Q.3 1.5 0 7 Q0 12.4 5.4 8.3|5.5 0 5.6 10',
  e:'7.6 .1 6.7 Q5.7 6.7 5.5 4.9 Q5.1 2.7 2.6 3.3 Q0 3.8 0 7 Q0 11.5 5.4 9.3',
  f:'6.6 5.1 .2 Q1.6 -.8 1.6 2.5 1.6 10|0 3.9 4.5 3.8',
  g:'7.8 5.4 4 Q.5 1.4 0 6.8 Q0 11.8 5.5 8|5.5 3 5.4 10 Q5.3 14.4 .6 12.4',
  h:'7.8 0 0 0 10|0 5.8 Q5.3 .2 5.5 5.6 5.6 10',
  i:'3.2 .2 3.3 .2 10|.2 .5 .2 .9',
  j:'4.4 2.1 3.3 2.1 10.7 Q2.1 13.5 -.7 12.7|2 .5 2 .9',
  k:'7.2 0 0 0 10|4.7 3.1 0 7|2.2 5.3 5 10',
  l:'3.8 0 0 0 8.6 Q0 10 1.2 10',
  m:'11.3 0 3.3 0 10|0 5.4 Q4.3 .7 4.4 5.5 4.4 10|4.4 5.4 Q9 .7 9 5.3 9.1 10',
  n:'7.8 0 3.2 0 10|0 5.6 Q5.4 .3 5.5 5.5 5.6 10',
  o:'7.8 3 3.2 Q.1 3.1 0 6.8 Q0 10 2.7 10 Q5.5 9.9 5.6 6.6 Q5.7 3.2 2.8 3.2',
  p:'7.7 0 3 0 13|0 5.1 Q5.4 .6 5.6 6.1 Q5.6 10.8 0 9.5',
  q:'7.8 5.4 4 Q.4 1.3 0 7 Q0 12.2 5.4 8.1|5.5 3 5.6 13',
  r:'6.1 0 3.4 0 10|0 6.4 Q1.5 2.9 4 3.3',
  s:'6.9 4.6 3.6 Q1 2.4 .2 4.5 Q-.2 5.9 2.5 6.6 Q5.8 7.6 4.2 9.3 Q2.7 10.7 0 9.4',
  t:'6.2 1.7 1 1.7 7.8 Q1.7 10.6 4.4 9.7|0 3.7 4.2 3.6',
  u:'7.8 0 3.1 0 7.7 Q0 12.1 5.4 8|5.4 3.1 5.5 10',
  v:'7.6 0 3.1 2.9 10 5.5 3.1',
  w:'10.7 0 3.1 1.9 10 4.3 4.2 6.6 10 8.6 3.1',
  x:'7.4 0 3 5.4 10|5.3 3.1 0 10',
  y:'7.6 0 3.2 2.9 9.9|5.6 3.1 2.3 11.1 Q1.6 13.2 -.3 12.9',
  z:'7.3 0 3.4 5.1 3.3 0 10 5.2 9.9',
  ß:'8.3 0 10 0 2.9 Q.1 -.2 2.9 0 Q7 .6 3 4.3 Q8.3 7 5.1 9.5 Q4 10.4 2.3 9.6',
  0:'8.4 3.3 0 Q0 0 0 5 Q-.1 10 3 10 Q6.2 10 6.2 5 Q6.3 0 3.2 0',
  1:'7.1 0 2.6 3.1 0 3.1 10|.8 10 5.1 10',
  2:'8.4 0 2.1 Q1.6 -.9 4.7 .4 Q9.2 2.7 0 10 6.3 10',
  3:'8.2 .3 .9 Q6.3 -1.6 5.5 2.5 Q5.2 4.4 2 4.7 Q6.4 4.4 6 7.4 Q5.6 11.2 0 9.4',
  4:'8.8 4.3 0 0 6.8 6.9 6.8|5.1 3.7 5.1 10',
  5:'8.3 5.8 0 .8 .1 .4 4.5 Q6.3 2.5 6.1 6.9 Q5.4 11.2 0 9.4',
  6:'8.3 5.5 .1 Q.4 1.1 0 6.6 Q0 10 3.1 10 Q6.2 10 6.1 7 Q6 2.8 .2 5.6',
  7:'8.4 0 .1 6.4 0 1.7 10|2 5 5.9 5',
  8:'8.4 3.3 4.8 Q-1.6 2.5 1.5 .4 Q3 -.5 5 .4 Q7.6 2.3 3.2 4.8 Q-.5 6 0 8 Q.4 10 3.1 10 Q6.2 10 6.2 7.5 Q6.2 6.2 3.2 4.8',
  9:'8.3 5.9 4.3 Q.1 7.2 0 2.9 Q0 0 3.1 0 Q6.3 0 6 4.1 Q5.7 8.8 1.5 10',
  ' ':'4.7', '.':'3.2 .3 9.4 .3 10', ',':'3.5 1 9 0 11.6',
  ':':'3.5 .5 3.9 .5 4.5|.5 8.6 .5 9.2', '·':'3.5 .4 5.3 .4 5.8',
  '…':'10 0 9.4 0 10|3.6 9.4 3.6 10|7.2 9.4 7.2 10',
  '„':'6 1 9 0 11.5|3.9 9 2.9 11.5','“':'6 1 0 0 2.5|3.9 0 2.9 2.5',
  '?':'7.7 0 1.7 Q1.2 -.7 4 .3 Q7.4 2.2 3.7 4.8 Q2.5 5.6 2.5 6.9|2.5 9.4 2.5 10',
  '!':'3.6 .5 0 .4 6.6|.4 9.4 .4 10',
  '(':'5.3 3 -.6 Q-2.5 5.5 3 11.4',')':'5.3 0 -.6 Q5.5 5.5 0 11.4',
  '|':'3.7 .5 -.6 .5 11', '_':'8 0 10.4 7.5 10.4', '/':'7.5 5.5 -.5 0 11',
  '-':'6 0 5.6 4 5.6', '−':'9 0 5.6 6.7 5.6', '+':'9 0 5.6 6.7 5.6|3.4 2.2 3.4 9',
  '×':'8.8 .4 2.5 6.2 8.5|6.3 2.5 .4 8.5', '÷':'9 0 5.6 6.7 5.6|3.4 2 3.4 2.5|3.4 8.6 3.4 9',
  '=':'9 0 4 6.7 4|0 7.1 6.7 7.1', '≈':'9 0 4 Q1.4 2.8 3.3 4 Q5.1 5.1 6.7 4|0 7.4 Q1.4 6.2 3.3 7.4 Q5.1 8.5 6.7 7.4',
  '>':'8.8 .1 2.2 6.6 5.4 .1 8.6','<':'8.8 6.6 2.2 .1 5.4 6.6 8.6',
  '→':'13 0 5.4 10.6 5.4|7.3 2.3 10.6 5.4 7.3 8.6',
  '←':'13 10.6 5.4 0 5.4|3.3 2.3 0 5.4 3.3 8.6',
  '↑':'10 4 10 4 0|.5 3.2 4 0 7.5 3.2',
  '⇔':'15 1.6 4 11.4 4|1.6 7 11.4 7|3.3 2 0 5.5 3.3 9|9.7 2 13 5.5 9.7 9',
  '⇄':'13 0 3.5 10.6 3.5 8 .8|10.6 7.5 0 7.5 2.6 10.2',
  '↩':'13 8 1.2 Q15 6.4 6.3 6.4 0 6.4|3.3 3.2 0 6.4 3.3 9.6',
  '€':'10 7.8 .6 Q2 -1.5 1.8 5.2 Q1.7 11.5 8 9.5|0 3.8 6.4 3.8|0 6.5 6 6.5',
  '%':'11 8.4 0 .2 10|1.9 0 Q-1.7 1.7 1 3.5 Q3.9 3.9 3.2 1 Q3 0 1.9 0|7.4 6.5 Q3.8 8.2 6.5 10 Q9.4 10.4 8.7 7.5 Q8.5 6.5 7.4 6.5',
  '✓':'10 0 5.8 2.7 9.4 8 .6', '✗':'10 1 1 7.6 9|7.2 1.5 .4 9.5',
  '°':'6 2 -.3 Q-1.8 1.6 1.2 3.5 Q4.1 3.9 3.6 1 Q3.3 -.3 2 -.3',
  '²':'6 0 .7 Q1 -.9 3 .1 Q5 1 0 4.8 3.9 4.8',
  '³':'6 0 0 Q5 -1 2.8 1.8 1.2 2.2 Q5.5 2.5 3 4.5 Q1.8 5 0 4.5',
  '½':'12 0 1.5 1.7 0 1.7 4.5|8 .4 1.5 10|6.1 6 Q7.3 4.4 9.1 5.4 Q11 6.6 6.1 10 10 10',
  '¼':'13 0 1.5 1.7 0 1.7 4.5|8 .4 1.5 10|9 5 6 8.5 11 8.5|9.8 6.5 9.8 10',
  '⅓':'12 0 1.5 1.7 0 1.7 4.5|8 .4 1.5 10|6 5.4 Q11 4.5 8.8 7 7.2 7.4 Q11.5 7.7 9 9.7 Q7.8 10.2 6 9.7',
  '’':'3.8 1.2 0 Q1.6 1.3 .2 2.6',
  '⚭':'14 3.8 2 Q.1 2 0 5.5 Q0 9 3.6 9 Q7.2 9 7.2 5.5 Q7.2 2 3.6 2|8.5 2 Q5 2 5 5.5 Q5 9 8.5 9 Q12 9 12 5.5 Q12 2 8.5 2',
  // Kleine Tafelskizzen. Auch ihre Konturen entstehen direkt unter der Kreide.
  '🌲':'14 6 -1.6 2 3.2 4.1 3.2 1 6.3 3.2 6.3 0 9.7 12 9.7 8.7 6.3 11 6.3 7.9 3.2 10 3.2 6 -1.6|6 9.7 6 12.2',
  '🪜':'10 .3 -1.6 0 12|7.3 -1.6 7.6 12|.3 .4 7.3 .4|.3 3.6 7.3 3.6|.3 6.8 7.3 6.8|0 10 7.6 10',
  '🔊':'16 0 3 3.4 3 7 -1 7 11 3.4 7 0 7 0 3|9.3 2.4 Q11.3 5 9.3 7.6|11.5 .7 Q15.5 5 11.5 9.4',
  '🥚':'13 5.3 -1 Q2 -1 .6 5 Q-.9 11.1 5.2 11.3 Q11.3 11.2 9.9 5 Q8.7 -1 5.3 -1',
  '🥛':'13 0 0 1.4 10.4 Q5.2 11.9 9 10.4 10.4 0 Q5.2 -1.8 0 0|.5 3.4 Q5.2 4.6 9.9 3.4|7.1 5.6 6.9 8.3',
  '🦆':'18 2.8 3 Q2.5 -.2 5.7 -.4 Q9 -.3 8.4 4.5 Q11.3 5 15.5 3.4 Q15 11.6 7.4 10.7 Q-.5 10 3.6 5.4 0 4 2.8 3|5 1.8 5 2|6.4 6.1 Q7 9.7 11.9 6.6',
  '✋':'15 4.7 11.6 Q3.4 9.7 .3 5.6 Q-.2 3.5 1.7 4.5 3.5 6.2 3.4 .9 Q4.5 -1 5.6 .8 5.6 4.4 5.6 -.9 Q6.7 -2.6 7.8 -.9 7.8 4.4 7.8 .4 Q9 -.9 10 1 10 5 10 2.4 Q11.3 1 12 2.8 12 7.1 Q12 9.6 10.1 11.6 4.7 11.6',
  '🦷':'14 6 .5 Q-.4 -2.3 .2 3.4 Q2.6 14.5 4 11 Q6 2.4 8 11 Q9.5 14.5 11.8 3.4 Q12.5 -2.3 6 .5',
  '🦶':'12 2 3.5 Q5 1.7 8.6 4.5 Q5.8 7.2 6.4 9.1 Q7.6 12.5 3.2 12 Q1.8 11.4 2 9 1.5 6 Q1 4.8 2 3.5|1 -.8 1 .6|3.8 -.7 3.8 .1|6 .1 6 .6|7.9 1.2 7.9 1.6|9.6 2.6 9.6 2.8',
  '🐓':'21 2.6 1.4 0 2.7 2.8 3.3 Q.7 8.7 7.6 9 Q13.2 9.1 13.9 4.4 Q17 1.7 18.5 5.9 Q19.6 -.8 14.5 0 Q11.4 .5 11 3.3 Q8.8 4.3 7.3 2.2 Q6 -.6 2.6 1.4|3.4 .5 Q2 -2.5 4.5 -1 6 -2.7 6.3 .8|4.4 2.3 4.4 2.4|6.5 4.2 Q6 7.3 10.4 6.5|6 9 6 11.6 4.3 11.6|10 9 10 11.6 8.4 11.6',
  '🐄':'21 3 .6 Q3 -1.2 1 -1.5 Q1 1 3 1|7 .5 Q7.2 -1.6 9 -1.6 Q9 1.2 7 1|2.4 .8 Q.4 4.5 2.5 6.6 6.8 6.6 Q9.1 4.5 7.5 .8 2.4 .8|3.1 2.4 3.1 2.5|6.6 2.4 6.6 2.5|1.5 4.6 7.6 4.6|8.4 2 15.5 2 Q18 2 18 5 18 11 15.6 11 15.6 8.1 8 8.1 8 11 5.6 11 5.6 6.8|10.2 2.1 Q9.6 8 13.6 4.2 13.6 2.1|18 3.2 19.2 7.3',
  '🐴':'17 3 1.4 2.5 -1.8 6.1 .6 Q11.4 -1 14 8.2 10 11.6 Q9.7 7.4 7.9 6.2 3.2 10.8 Q-.5 10.3 .2 7.6 2.5 4.2 Q1.3 2.3 3 1.4|4.2 3.3 4.2 3.7|2.2 8.2 2.2 8.4|7.2 .9 Q11.8 3.8 12.1 8.6',
  '&':'10 8 10 Q-.8 2.8 2 .5 Q4.8 -1.4 5 1.7 Q5 3 1.8 5 Q-2 7.4 1.6 9.7 Q5.3 11.3 8 4.6'
};
Object.assign(paths,{'–':paths['−'],'›':paths['>'],'✔':paths['✓'],'✘':paths['✗'],
  '↔':paths['→']+'|3.3 2.3 0 5.4 3.3 8.6','≠':paths['=']+'|5.7 1 .8 10',
  '≥':paths['>']+'|0 11 6.6 11','≤':paths['<']+'|0 11 6.6 11','±':paths['+']+'|0 11.2 6.7 11.2',
  'Ø':paths.O+'|7.6 -.2 0 10.4'});
for(const a of 'AOUaou'){
  const x=parseFloat(paths[a])/2-1.1,y=a<'a'?-2.8:.3;
  paths[(a+'\u0308').normalize()]=paths[a]+`|${x-1.6} ${y} ${x-1.6} ${y+.55}|${x+1.6} ${y} ${x+1.6} ${y+.55}`;
}

// Die Bogenlänge bestimmt den Schreibfortschritt. Kurven nur einmal abtasten.
function flatten(part) {
  const tokens=part.replaceAll('Q','Q ').trim().split(/\s+/),points=[];
  for(let i=0;i<tokens.length;) {
    if(tokens[i]==='Q'){
      i++;
      const [x,y]=points.at(-1),u=+tokens[i++],v=+tokens[i++],a=+tokens[i++],b=+tokens[i++];
      for(let j=1;j<=9;j++){
        const s=j/9,r=1-s;
        points.push([x*r*r+2*u*r*s+a*s*s,y*r*r+2*v*r*s+b*s*s]);
      }
    }else points.push([+tokens[i++],+tokens[i++]]);
  }
  return points;
}
const glyphs=new Map();
for(const [char,path] of Object.entries(paths)){
  const split=path.indexOf(' ');
  glyphs.set(char,{width:parseFloat(path),icon:char.codePointAt(0)>0xffff||char==='✋',strokes:split<0?[]:path.slice(split+1).split('|').map(flatten)});
}

// Formate aus dem bereits geprüften Tafeltext übernehmen. Fremde Zeichen,
// etwa ein Emoji als Teil der Aufgabe, im originalen HTML belassen.
function paragraphs(board){
  const blocks=[];
  let row,valid=true;
  function collect(node,style){
    if(node.nodeType===3){
      for(const c of node.data.normalize()){
        const char=/\s/.test(c)?' ':c,g=glyphs.get(char);
        if(!g){valid=false;return;}
        if(char===' '&&(!row.length||row.at(-1).char===' '))continue;
        row.push({char,...g,...style,hard:c==='\u00a0'});
      }
    }else if(node.tagName==='BR')blocks.push(row=[]);
    else{
      if(node.tagName==='SUP'||node.tagName==='SUB'){valid=false;return;}
      const s={...style};
      if(node.tagName==='MARK'){s.color='#74f5ff';s.under=true;}
      if(node.tagName==='S'){s.color='#ffe2df';s.strike=true;}
      if(node.tagName==='U')s.under=true;
      if(node.tagName==='I')s.italic=true;
      if(node.tagName==='B'&&!s.final)s.color='#ffdf86';
      if(node.classList.contains('ws-op'))s.color='#ffb3e8';
      for(const child of node.childNodes)collect(child,s);
    }
  }
  for(const node of board.querySelectorAll('.ws-big,.ex-chalk,.ex-final > span,.ex-final > b')){
    const prior=!!node.closest?.('.ws-before'),final=!!node.closest?.('.ex-final');
    const heading=final&&node.tagName==='SPAN';
    blocks.push(row=[]);
    collect(node,{prior,final,scale:prior?.76:heading?.68:1,
      color:heading?'#74f5ff':node.classList.contains('ws-big')?'#ffdf86':'#fffdf4'});
  }
  for(const block of blocks){
    for(let i=1;i<block.length-1;i++){
      const gap=block[i];
      if(gap.char!==' '||!/[0-9]/.test(block[i-1].char))continue;
      if(/[€%°]/.test(block[i+1].char))gap.hard=true;
    }
  }
  return valid?blocks.filter(b=>b.length):[];
}

// Alle Umbrüche einer Zeile vergleichen, damit ein Pfeil oder ein einzelnes
// Wort möglichst nicht allein in die letzte Zeile rutscht.
function wrap(block,limit){
  const best=[];
  for(let i=block.length-1;i>=0;i--){
    if(i&&block[i-1].char!==' ')continue;
    let width=0;
    for(let end=i;end<block.length;end++){
      width+=block[end].width;
      if(width>limit)break;
      if(end+1<block.length&&(block[end+1].char!==' '||block[end+1].hard))continue;
      const tail=best[end+2];
      if(end+2<block.length&&!tail)continue;
      const lonely=/[→×+−=]/.test(block[end].char)||block[i].char==='·';
      const cost=(tail?.cost||0)+(limit-width)**2+(lonely?.35*limit**2:0);
      if(!best[i]||cost<best[i].cost)best[i]={cost,i,end,width,tail};
    }
  }
  if(!best[0])return null;
  const lines=[];
  for(let line=best[0];line;line=line.tail)
    lines.push({text:block.slice(line.i,line.end+1),width:line.width});
  return lines;
}
function typeset(blocks,w,h){
  if(!blocks.some(b=>!b[0].prior))return;
  for(let size=13;size>=4;size-=.25){
    let height=0;
    const rows=[];
    for(const block of blocks){
      const unit=block[0].scale*size,lines=wrap(block,w*.92/unit);
      if(!lines){height=Infinity;break;}
      for(const line of lines){
        rows.push({...line,unit,y:height+4*unit});
        height+=18.4*unit;
      }
    }
    if(height<=h*.95){
      for(const row of rows)row.y+=(h-height)/2;
      return rows;
    }
  }
}

function script(rows,w){
  const strokes=[];
  let previous,total=0;
  function trace(points,color,width,prior){
    const from=points[0],distance=previous?Math.hypot(previous[0]-from[0],previous[1]-from[1]):0;
    const start=total;
    if(!prior&&previous)total+=Math.max(4,distance*.53);
    const down=total;
    const lengths=[0];
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[u,v]=points[i];
      lengths.push(lengths[i-1]+Math.hypot(x-u,y-v));
    }
    if(!prior)total+=lengths.at(-1);
    strokes.push({points,lengths,start,down,end:total,previous,color,width,prior});
    if(!prior)previous=points.at(-1);
  }
  for(const {text,width,unit,y} of rows){
    let x=(w-width*unit)/2+unit;
    const weight=Math.max(5,unit*1.12);
    let strike,under;
    for(let j=0;j<text.length;j++){
      const c=text[j],next=text[j+1];
      // Kleine Unterschiede im Ansatz und Neigung bleiben beim Zurückspulen stabil.
      const lean=(c.italic?.18:.06)+.023*Math.sin(j*51);
      const base=y+.13*unit*Math.cos(j*2.7);
      for(const stroke of c.strokes){
        trace(stroke.map(([u,v])=>[x+(u+(7-v)*lean)*unit,base+v*unit]),c.color,c.icon?weight*.78:weight,c.prior);
      }
      if(c.strike)strike??=x;
      if(c.under)under??=x;
      x+=unit*c.width;
      const edge=x-1.6*unit;
      if(c.strike&&!next?.strike){
        trace([[strike-.3*unit,y+6.6*unit],[edge,y+5.4*unit]],'#ff8376',weight,c.prior);
        strike=null;
      }
      if(c.under&&!next?.under){
        trace([[under-.3*unit,y+14.4*unit],[edge,y+14.1*unit]],c.color,weight*.67,c.prior);
        under=null;
      }
    }
  }
  return {strokes,total};
}

export function makeChalk(T,props,lesson){
  const {board,image}=lesson;
  if(!image.hidden)return null;
  const {ink,inkW,inkH}=props,w=1024,h=Math.round(w*inkH/inkW);
  const rows=typeset(paragraphs(board),w,h);
  if(!rows)return null;
  const {strokes,total}=script(rows,w);
  if(!total)return null;
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  ctx.lineCap=ctx.lineJoin='round';
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.generateMipmaps=false;map.minFilter=T.LinearFilter;
  const plane=new T.Mesh(new T.PlaneGeometry(inkW,inkH),
    new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));
  ink.add(plane);
  const opacity=board.style.opacity;
  board.style.opacity='0';
  // Abheben zwischen zwei Strichen. Der Stift bewegt sich auf einem
  // kurzen Bogen vor der Tafel, ohne eine diagonale Linie zu hinterlassen.
  function paint(time){
    ctx.clearRect(0,0,w,h);
    for(const s of strokes){
      let [x,y]=s.points[0];
      if(time<s.down){
        const t=(time-s.start)/(s.down-s.start),[u,v]=s.previous;
        return [u+(x-u)*t,v+(y-v)*t,.043*Math.sin(Math.PI*t)];
      }
      if(time===s.down&&!s.prior)return [x,y,0];
      ctx.globalAlpha=s.prior?.63:1;
      ctx.strokeStyle=s.color;ctx.lineWidth=s.width;
      ctx.beginPath();ctx.moveTo(x,y);
      const cutoff=time-s.down;
      for(let j=1;j<s.points.length;j++){
        const [u,v]=s.points[j];
        if(time<s.end&&s.lengths[j]>cutoff){
          const t=(cutoff-s.lengths[j-1])/(s.lengths[j]-s.lengths[j-1]);
          x+=(u-x)*t;y+=(v-y)*t;
          ctx.lineTo(x,y);ctx.stroke();return [x,y,0];
        }
        ctx.lineTo(u,v);x=u;y=v;
      }
      ctx.stroke();
    }
    return null;
  }
  let last,tip;
  function animate(run){
    const time=Math.max(0,Math.min(1,run))*total;
    if(last!==time){tip=paint(time);last=time;map.needsUpdate=true;}
    if(!tip)return null;
    return ink.localToWorld(new T.Vector3((tip[0]/w-.5)*inkW,(.5-tip[1]/h)*inkH,tip[2]));
  }
  function dispose(){
    board.style.opacity=opacity;
    ink.remove(plane);plane.geometry.dispose();plane.material.dispose();map.dispose();
  }
  return {animate,dispose};
}
