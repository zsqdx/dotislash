(() => {
  "use strict";
  const el=id=>document.getElementById(id);
  const card=el('card'), c=card.getContext('2d');
  const ink='#092f36',teal='#005c54',cream='#fffbee',lime='#e5ff90';
  // Static QR for https://dotislash.app/ja/tour-voucher/?src=card . Never encode the traveler's data.
  const qr=["00000000000000000000000000000000000000000",
"00000000000000000000000000000000000000000",
"00000000000000000000000000000000000000000",
"00000000000000000000000000000000000000000",
"00001111111011100110111011100011111110000",
"00001000001011011110001110000010000010000",
"00001011101010001110100101011010111010000",
"00001011101000110010101011001010111010000",
"00001011101011010101100000100010111010000",
"00001000001000001011100100010010000010000",
"00001111111010101010101010101011111110000",
"00000000000000001101100000011000000000000",
"00001001111111010010010010000100101110000",
"00001100010010010101011100110000111000000",
"00001010111100100101100010010100111110000",
"00001101110101000100001000111111001100000",
"00001100001000011101010100001010000010000",
"00000100110011110110011110010000001000000",
"00001111001111001001011111100010010000000",
"00000101000000000000101010000101011010000",
"00001001111010000101100000101111110000000",
"00000100110000101011011110000010101110000",
"00001000111111111001011101011111011010000",
"00001001010010011101100110000000111000000",
"00001100111010001010101101100001010010000",
"00001110110011101100000000111100100000000",
"00001010101100011100011110010111111110000",
"00001010000001111101010110001000101110000",
"00001111001010110110101010011111110000000",
"00000000000011101101111001011000101100000",
"00001111111010111011110100011010101000000",
"00001000001010101000011101111000111000000",
"00001011101010001111110101111111100110000",
"00001011101011101000101001100101001010000",
"00001011101001101111000101100101101110000",
"00001000001000010110000110000111111110000",
"00001111111011001001010100111111110000000",
"00000000000000000000000000000000000000000",
"00000000000000000000000000000000000000000",
"00000000000000000000000000000000000000000",
"00000000000000000000000000000000000000000"];
  function label(s,x,y,sz,weight,color,maxWidth=1230) {
    c.fillStyle=color;
    c.font=weight+' '+sz+'px -apple-system, "Helvetica Neue","Hiragino Sans","Yu Gothic",Arial,sans-serif';
    c.fillText(s,x,y,maxWidth);
  }
  function rect(x,y,w,h,color,r=0) {
    c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
  }
  function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()}
  function hills(){
    dot(1110,148,96,'#ffab69');
    c.fillStyle='#218276';c.beginPath();c.moveTo(578,245);
    c.bezierCurveTo(815,232,824,70,969,147);
    c.bezierCurveTo(1145,249,1302,92,1350,104);c.lineTo(1350,247);c.lineTo(578,247);c.fill();
    c.fillStyle='#003f42';c.beginPath();c.moveTo(919,245);
    c.bezierCurveTo(1133,223,1165,143,1350,160);c.lineTo(1350,247);c.fill();
    for(const [x,y,w] of [[842,67,96],[1184,88,80],[878,89,90]]) rect(x,y,w,6,'#cdeadc',3);
    rect(834,123,230,97,cream,20);rect(831,191,236,26,'#f87245',4);
    for(let i=0;i<4;i++) rect(848+i*53,136,44,40,ink,i===3?9:4);
    rect(1050,195,15,10,'#ffe58d',3);
    for(const x of [879,1019]){dot(x,217,24,ink);dot(x,217,10,'#b2cabe')}
    rect(693,241,657,5,'#88c7af');rect(764,165,44,5,'#a1d7c3',2);rect(741,187,68,5,'#a1d7c3',2);
  }
  function paint(d,t,p,sample){
    rect(0,0,1350,945,cream);rect(0,0,1350,246,teal);hills();
    label(sample?'集合メモ　 /　記入例':'集合メモ',64,104,62,700,cream);
    label('M E E T I N G    P O I N T',66,187,32,600,lime);
    label('現地時間',66,334,40,600,teal);
    label(t||'--:--',48,531,206,800,ink,647);
    label(d||'日付を入力',755,488,d?57:52,700,ink,523);
    const seg = typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(p),s=>s.segment):Array.from(p);
    const lines=[''];
    c.font='700 54px -apple-system, "Helvetica Neue","Hiragino Sans","Yu Gothic",Arial,sans-serif';
    for (const ch of seg) {
      if (c.measureText(lines.at(-1)+ch).width>1218 && lines.length===1)lines.push('');
      lines[lines.length-1]+=ch;
    }
    if(!p) lines[0]='集合場所を入力';
    lines.forEach((s,i)=>label(s,65,(lines.length===1?669:628)+i*74,54,700,ink,1215));
    for(let x=0;x<1350;x+=29)rect(x,742,15,3,'#90a9a4');
    dot(0,742,24,'#e2ece5');dot(1350,742,24,'#e2ece5');
    label('Dotislash',63,856,58,800,teal);
    label('このカードを作る',722,858,37,600,ink,363);
    const u=Math.floor(182/qr.length),x0=1190-Math.floor(qr.length*u/2),y0=845-Math.floor(qr.length*u/2);
    qr.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='1')c.fillRect(x0+i*u,y0+j*u,u,u)});
    card.setAttribute('aria-label',[sample?'記入例':'集合メモ', d, '現地時間',t,p].join(' '));
  }
  const inputs=['date','time','where'].map(el);
  const buttons=['save','share','copy'].map(el);
  const sample=()=>paint('2027年5月16日','07:45','サンプルホテル台北 1階 東口ロビー',true);
  let message='',png=null,revision=0;
  function clearPreview(){
    const img=el('preview');
    if(img.hasAttribute('src'))URL.revokeObjectURL(img.src);
    img.removeAttribute('src');img.hidden=true;
  }
  function update(){
    clearPreview();
    const id=++revision;
    png=null;el('status').textContent='';el('manual').hidden=true;
    el('manual').querySelector('textarea').value='';
    const [day,time,place]=inputs.map(input=>input.value.trim());
    const date=inputs[0].validity.valid && day?day.split('-').map(Number).map((n,i)=>n+'年月日'[i]).join(''):'';
    paint(date,time,place,false);
    const ok=date && time && place && inputs.every(input=>input.validity.valid);
    message=ok?date+'、現地時間の'+time+'に'+place+'で集合です。':'';
    buttons.forEach(btn=>btn.disabled=true);
    if(!ok)return;
    el('copy').disabled=false;
    card.toBlob(blob=>{
      if(id!==revision||!blob)return;
      png=blob;el('save').disabled=false;
      if(navigator.canShare && navigator.share && window.File){
        try {el('share').hidden=!navigator.canShare({files:[file()]});el('share').disabled=false} catch {el('share').hidden=true}
      }
    },'image/png');
  }
  function file(){return new File([png],'meeting.png',{type:'image/png'})}
  function reset(){
    clearPreview();
    ++revision;inputs.forEach(i=>i.value='');message='';png=null;el('manual').querySelector('textarea').value='';
    el('fields').hidden=true;el('make').hidden=false;el('manual').hidden=true;
    buttons.forEach(b=>b.disabled=true);el('status').textContent='';sample();
  }
  el('start').onclick=()=>{el('make').hidden=true;el('fields').hidden=false;update();inputs[0].focus()};
  inputs.forEach(i=>i.addEventListener('input',update));
  el('reset').onclick=()=>{reset();el('start').focus()};
  el('save').onclick=()=>{
    if(!png)return;
    clearPreview();
    const img=el('preview');img.src=URL.createObjectURL(png);img.hidden=false;
    const a=document.createElement('a');a.href=img.src;a.download='meeting.png';
    document.body.appendChild(a);a.click();a.remove();
    el('status').textContent='保存できない場合は下の画像を長押ししてください。';
  };
  el('share').onclick=async()=>{
    if(!png)return;
    try{await navigator.share({files:[file()]})}catch(e){if(e.name!=='AbortError')el('status').textContent='画像を保存してから共有してください。'}
  };
  el('copy').onclick=async()=>{
    if(!message)return;
    const before=revision;
    try{await navigator.clipboard.writeText(message);if(before===revision)el('status').textContent='集合メモをコピーしました。'}
    catch{if(before!==revision)return;const field=el('manual').querySelector('textarea');el('manual').hidden=false;field.value=message;field.select();el('status').textContent='下の文を選択してコピーしてください。'}
  };
  const choices=Array.from(document.querySelectorAll('[data-pick]'));
  choices.forEach(b=>b.onclick=()=>{
    choices.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
    el('meet').classList.add('found');
    el('feedback').textContent=(b.dataset.pick==='745'?'正解！':'8時は出発時刻です。')+' 集合は15分前の7時45分、1階の東口ロビーです。';
  });
  document.querySelector('.choices').hidden=false;
  el('qcopy').hidden=false;
  el('qcopy').onclick=async()=>{
    try{await navigator.clipboard.writeText(el('question').textContent);el('qstatus').textContent='コピーしました。'}
    catch{const range=document.createRange();range.selectNodeContents(el('question'));window.getSelection().removeAllRanges();window.getSelection().addRange(range);el('qstatus').textContent='選択した質問をコピーしてください。'}
  };
  const src=new URLSearchParams(location.search).getAll('src');
  if(src.length===1 && ['card','jp2yt','jp2tt','jp2media','jp'].includes(src[0])){
    const u=new URL(el('install').href);u.searchParams.set('ct',src[0]==='card'?'jpmeetcard':src[0]);el('install').href=u.href;
  }
  window.addEventListener('pagehide',reset);reset();
})();
