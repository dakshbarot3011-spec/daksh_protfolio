(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
var PLAY='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3.5v17l15-8.5z"/></svg>';

/* ============ CONTENT (edit titles, categories, software and text here or in the viewer) ============ */
var P2D=[
 {id:'m1',cat:'2D Character Animation',title:'Rigged Rascal',sw:['After Effects','Illustrator'],desc:'A bouncing character cycle with squash, stretch and a clean seamless loop.',art:'char'},
 {id:'m2',cat:'Logo Animation',title:'Logo Reveal',sw:['After Effects','Illustrator'],desc:'A five-second logo sting with shape morphs and a crisp resolve.',art:'logo'},
 {id:'m3',cat:'Animated Typography',title:'Kinetic Type',sw:['After Effects','Photoshop'],desc:'Words drawn on, split and thrown across frame to the beat of a track.',art:'type'},
 {id:'m4',cat:'Motion Poster',title:'Poster in Motion',sw:['Photoshop','After Effects'],desc:'A static poster rebuilt in layers so colour, shape and type breathe.',art:'poster'},
 {id:'m5',cat:'Social Media Animation',title:'Story Loop',sw:['After Effects','Premiere Pro'],desc:'Vertical 9:16 loops designed to stop the scroll in the first second.',art:'social'},
 {id:'m6',cat:'Product Advertisement',title:'Product Spot',sw:['After Effects','Premiere Pro'],desc:'A short product ad with clean moves, light sweeps and a closing frame.',art:'product'},
 {id:'m7',cat:'Explainer Animation',title:'How It Works',sw:['Illustrator','After Effects'],desc:'A simple system explained in under a minute with connected icons and a calm voice-over.',art:'explain'},
 {id:'m8',cat:'GIF Animation',title:'Loop Set',sw:['Photoshop','After Effects'],desc:'A set of lightweight GIF loops for chat, email and landing pages.',art:'gif'}
];
var PSK=[
 {id:'s1',cat:'Lettering',title:'Hand Lettering',sw:['Illustrator','Photoshop'],desc:'Letterforms sketched by hand, then redrawn as clean vector outlines with a consistent weight.',art:'letter',span:'big'},
 {id:'s2',cat:'Iconography',title:'Icon Set',sw:['Illustrator'],desc:'A set of icons on one keyline grid, with matching stroke weight and corner radius.',art:'icons',span:'tall'},
 {id:'s3',cat:'Pattern Design',title:'Repeat Pattern',sw:['Illustrator','Photoshop'],desc:'A seamless repeat built from three simple shapes and tested at several scales.',art:'pattern',span:'tall'},
 {id:'s4',cat:'Typography',title:'Type Specimen',sw:['InDesign','Illustrator'],desc:'A one-page specimen showing weights, sizes and a sample paragraph for a chosen typeface.',art:'specimen',span:'wide'},
 {id:'s5',cat:'Illustration',title:'Sticker Pack',sw:['Illustrator'],desc:'A small sticker set with bold outlines and a limited palette.',art:'sticker'},
 {id:'s6',cat:'Character Design',title:'Character Sketch',sw:['Photoshop','Illustrator'],desc:'Construction lines and shape studies for a simple character.',art:'sketch'},
 {id:'s7',cat:'Colour Theory',title:'Colour Study',sw:['Illustrator','Photoshop'],desc:'A palette explored through value, contrast and readable text pairings.',art:'swatch',span:'wide'},
 {id:'s8',cat:'Presentation',title:'Flat Mockups',sw:['Photoshop','Figma'],desc:'Flat card, packaging and screen mockups for presenting design work clearly.',art:'mock',span:'wide'}
];
var PGFX=[
 {id:'g1',cat:'Brand Identity',title:'Identity System',sw:['Illustrator','Photoshop'],desc:'A logo, palette and type system built to work from favicon to billboard.',art:'g0'},
 {id:'g2',cat:'Poster Design',title:'Type Poster',sw:['Illustrator'],desc:'A typographic poster with a strong single idea.',art:'g1'},
 {id:'g3',cat:'Packaging Design',title:'Pack Series',sw:['Illustrator','Photoshop'],desc:'A packaging line with one colour system and a clear shelf presence.',art:'g2'},
 {id:'g4',cat:'Social Design',title:'Campaign Kit',sw:['Photoshop','Illustrator'],desc:'A set of templates for a repeatable social campaign.',art:'g3'},
 {id:'g5',cat:'Editorial',title:'Print Layout',sw:['InDesign','Photoshop'],desc:'Magazine spreads with a tight grid and bold imagery.',art:'g4'},
 {id:'g6',cat:'Illustration',title:'Vector Series',sw:['Illustrator'],desc:'A bold vector illustration series with a limited palette.',art:'g5'}
];
var GROUPS=[{key:'gfx',list:PGFX,el:'#gGfx'},{key:'2d',list:P2D,el:'#g2d'},{key:'sk',list:PSK,el:'#gSk'}];
PGFX.forEach(function(p){p.g='gfx'});P2D.forEach(function(p){p.g='2d'});PSK.forEach(function(p){p.g='sk'});
var ALL=PGFX.concat(P2D,PSK);

var MARQ=['Brand identity','Poster design','Packaging','Editorial layout','Illustration','Lettering','2D motion','Logo animation'];

/* ============ helpers ============ */
var toastT;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove('show')},2400)}
function byId(id){for(var i=0;i<ALL.length;i++)if(ALL[i].id===id)return ALL[i]}
var edits={};try{edits=JSON.parse(localStorage.getItem('daksh-edits')||'{}')}catch(e){}
function saveEdits(){try{localStorage.setItem('daksh-edits',JSON.stringify(edits))}catch(e){}}
function get(p){var e=edits[p.id]||{};return {cat:e.cat||p.cat,title:e.title||p.title,desc:e.desc||p.desc,sw:e.sw||p.sw}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ============ media store (files stay in this browser via IndexedDB) ============ */
var media={};
var idbP=new Promise(function(res){try{var r=indexedDB.open('daksh-media',1);r.onupgradeneeded=function(){r.result.createObjectStore('f')};r.onsuccess=function(){res(r.result)};r.onerror=function(){res(null)}}catch(e){res(null)}});
function dbPut(k,v){return idbP.then(function(d){if(!d)return;try{d.transaction('f','readwrite').objectStore('f').put(v,k)}catch(e){}})}
function dbDel(k){return idbP.then(function(d){if(!d)return;try{d.transaction('f','readwrite').objectStore('f').delete(k)}catch(e){}})}
function dbAll(){return idbP.then(function(d){return new Promise(function(res){if(!d)return res([]);try{var out=[],c=d.transaction('f').objectStore('f').openCursor();c.onsuccess=function(){var cur=c.result;if(cur){out.push([cur.key,cur.value]);cur.continue()}else res(out)};c.onerror=function(){res(out)}}catch(e){res([])}})})}
function setMedia(id,blob,persist){
  if(media[id]&&media[id].url)URL.revokeObjectURL(media[id].url);
  media[id]={url:URL.createObjectURL(blob),type:blob.type.indexOf('video')===0?'video':'image'};
  if(persist)dbPut(id,blob);
  paintFace(id);
}
function clearMedia(id){if(media[id]){URL.revokeObjectURL(media[id].url);delete media[id]}dbDel(id);paintFace(id)}
var pickTarget=null;
function pick(id){pickTarget=id;$('#picker').value='';$('#picker').click()}
$('#picker').addEventListener('change',function(e){
  var f=e.target.files&&e.target.files[0];if(!f||!pickTarget)return;
  if(!/^(video|image)\//.test(f.type)){toast('Please choose an MP4, WebM, GIF or image file.');return}
  if(pickTarget==='photo'&&f.type.indexOf('image/')!==0){toast('Please choose a photo: JPG, PNG or WebP.');return}
  if(f.size>400*1024*1024){toast('That file is very large. Try a compressed MP4 under 400 MB.')}
  var id=pickTarget;setMedia(id,f,true);
  if(id==='photo'){applyPhoto()}else if(byCar(id)){refreshSlide(id)}else{refreshCard(id);if(!$('#modal').hidden&&cur&&cur.id===id)renderModal()}
  toast('Added '+f.name);
});

/* ============ flat 2D placeholder art ============ */
function svg(inner,vb){return '<svg viewBox="'+(vb||'0 0 160 90')+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+inner+'</svg>'}
var ART2D={
 char:function(){return svg('<rect class="P" width="160" height="90"/><line x1="0" y1="72" x2="160" y2="72" class="Ws"/><ellipse class="M a-sh tb" cx="80" cy="74" rx="18" ry="3"/><g class="a-bounce tb"><circle class="L" cx="80" cy="48" r="16"/><circle class="W" cx="74" cy="44" r="3"/><circle class="W" cx="87" cy="44" r="3"/><path d="M73 54q7 6 14 0" fill="none" stroke="#0a0b09" stroke-width="2" stroke-linecap="round"/></g>')},
 logo:function(){return svg('<rect class="P" width="160" height="90"/><g class="a-rot tb" style="transform-origin:80px 45px"><rect class="Ls" x="52" y="17" width="56" height="56" rx="6"/></g><circle class="L a-pulse tb" cx="80" cy="45" r="12"/><circle class="Ws" cx="80" cy="45" r="34"/>')},
 type:function(){return svg('<rect class="P" width="160" height="90"/><text x="80" y="56" text-anchor="middle" class="Ls a-draw" style="font:800 34px Syne,sans-serif">MOTION</text><rect class="L" x="30" y="66" width="100" height="2"/>')},
 poster:function(){var s='';for(var i=0;i<10;i++)s+='<rect class="'+(i%3?'M':'L')+'" x="'+(i*24-24)+'" y="0" width="12" height="90" opacity="'+(i%3?.35:.9)+'"/>';return svg('<rect class="P" width="160" height="90"/><g class="a-strip">'+s+'</g><circle class="W" cx="80" cy="45" r="22"/><circle fill="#0a0b09" cx="80" cy="45" r="8"/>')},
 social:function(){return svg('<rect class="P" width="160" height="90"/><rect class="Ls" x="58" y="8" width="44" height="74" rx="8"/><rect class="L a-grow tb" x="66" y="20" width="8" height="50" rx="3"/><rect class="W a-grow tb" x="76" y="20" width="8" height="50" rx="3" style="animation-delay:.3s"/><rect class="L a-grow tb" x="86" y="20" width="8" height="50" rx="3" style="animation-delay:.6s"/>')},
 product:function(){return svg('<rect class="P" width="160" height="90"/><g class="a-fl tb"><rect class="Ls" x="66" y="22" width="28" height="52" rx="8"/><rect class="L" x="72" y="14" width="16" height="10" rx="2"/><rect class="W a-sw" x="70" y="30" width="6" height="36" opacity=".35"/></g><ellipse class="M" cx="80" cy="80" rx="22" ry="3"/>')},
 explain:function(){return svg('<rect class="P" width="160" height="90"/><path class="Ls a-dash" d="M38 45H80M80 45L118 25M80 45L118 65"/><circle class="L a-pulse tb" cx="34" cy="45" r="9"/><circle class="W" cx="80" cy="45" r="7"/><circle class="L" cx="122" cy="24" r="8"/><circle class="L" cx="122" cy="66" r="8"/>')},
 gif:function(){var s='';for(var r=0;r<5;r++)for(var c=0;c<10;c++){var k=(r*7+c*3)%5;s+='<rect class="'+(k<2?'L':'M')+' a-flick" x="'+(18+c*13)+'" y="'+(12+r*14)+'" width="9" height="9" rx="1.5" style="animation-delay:'+((r*c%6)*.25)+'s"/>'}return svg('<rect class="P" width="160" height="90"/>'+s)}
};
var ARTSK={
 letter:function(){return svg('<rect class="P" width="160" height="90"/><g class="Ws"><path d="M0 20H160M0 38H160M0 64H160M0 78H160"/></g><text x="80" y="64" text-anchor="middle" class="L a-fl tb" style="font:800 58px Syne,sans-serif">Aa</text><rect class="W a-sw" x="40" y="14" width="1.5" height="68" opacity=".7"/>')},
 icons:function(){
  var sh=[
   function(x,y){return '<circle class="Ls" cx="'+(x+7)+'" cy="'+(y+7)+'" r="5.5"/>'},
   function(x,y){return '<rect class="L" x="'+(x+2)+'" y="'+(y+2)+'" width="10" height="10" rx="2"/>'},
   function(x,y){return '<path class="Ls" d="M'+(x+7)+' '+(y+1.5)+'L'+(x+13)+' '+(y+12.5)+'H'+(x+1)+'Z"/>'},
   function(x,y){return '<path class="Ls" d="M'+(x+7)+' '+(y+2)+'V'+(y+12)+'M'+(x+2)+' '+(y+7)+'H'+(x+12)+'"/>'},
   function(x,y){return '<circle class="L" cx="'+(x+7)+'" cy="'+(y+7)+'" r="4.5"/>'},
   function(x,y){return '<rect class="Ls" x="'+(x+2)+'" y="'+(y+2)+'" width="10" height="10" rx="5"/>'}
  ];
  var s='<rect class="P" width="160" height="90"/>';
  for(var r=0;r<4;r++)for(var c=0;c<3;c++){var x=54+c*17,y=10+r*17,k=r*3+c;
   s+='<rect class="Ws" x="'+x+'" y="'+y+'" width="14" height="14" rx="2" style="opacity:.25"/><g class="a-pop tb" style="animation-delay:'+((k%5)*.3)+'s">'+sh[(k*5)%6](x,y)+'</g>';}
  return svg(s)},
 pattern:function(){var s='';for(var r=0;r<4;r++)for(var c=0;c<10;c++){var x=c*24-24,y=r*24;s+='<circle class="L" cx="'+(x+7)+'" cy="'+(y+7)+'" r="4.5"/><rect class="Ls" x="'+(x+13)+'" y="'+(y+13)+'" width="8" height="8" rx="1.5"/><circle class="W" cx="'+(x+18)+'" cy="'+(y+6)+'" r="1.5"/>'}return svg('<rect class="P" width="160" height="90"/><g class="a-strip">'+s+'</g>')},
 specimen:function(){return svg('<rect class="P" width="160" height="90"/><text x="30" y="62" class="Ls a-draw" style="font:800 54px Syne,sans-serif">Aa</text><rect class="L" x="30" y="68" width="52" height="2"/><text x="94" y="24" class="M" style="font:500 4.4px JetBrains Mono,monospace;letter-spacing:.6px">SYNE EXTRABOLD</text><rect class="W" x="94" y="30" width="38" height="4"/><rect class="M" x="94" y="39" width="46" height="2.4"/><rect class="M" x="94" y="45" width="40" height="2.4"/><rect class="M" x="94" y="51" width="44" height="2.4"/><rect class="M" x="94" y="57" width="26" height="2.4"/>')},
 sticker:function(){return svg('<rect class="P" width="160" height="90"/><g class="a-fl tb"><circle class="L" cx="56" cy="46" r="17"/><polygon fill="#0a0b09" points="56,37 58.4,42.8 64.6,43.2 59.8,47.2 61.3,53.3 56,50 50.7,53.3 52.2,47.2 47.4,43.2 53.6,42.8"/></g><g class="a-fl tb" style="animation-delay:1s"><circle class="W" cx="100" cy="38" r="13"/><circle class="Ls a-rot tb" cx="100" cy="38" r="17" stroke-dasharray="3 4"/></g><g class="a-fl tb" style="animation-delay:2s"><rect class="Ls" x="94" y="56" width="30" height="16" rx="8"/></g>')},
 sketch:function(){return svg('<rect class="P" width="160" height="90"/><circle class="Ls a-dash" cx="80" cy="45" r="30" style="opacity:.5"/><g class="Ws"><path d="M80 12V78M46 45H114"/></g><circle class="Ls" cx="80" cy="45" r="21"/><circle class="L a-grow tb" cx="72" cy="40" r="3.2"/><circle class="L a-grow tb" cx="88" cy="40" r="3.2"/><path d="M72 52q8 7 16 0" fill="none" stroke="#c6ff1a" stroke-width="2" stroke-linecap="round"/>')},
 swatch:function(){var C=['#c6ff1a','#f0f3e8','#8f9684','#1c2015','#9bd000'],H=[36,48,30,52,42],s='<rect class="P" width="160" height="90"/>';
  for(var i=0;i<5;i++){var x=31+i*20;s+='<rect class="a-grow" x="'+x+'" y="'+(68-H[i])+'" width="17" height="'+H[i]+'" rx="2" fill="'+C[i]+'"'+(i===3?' stroke="#c6ff1a" stroke-width="1"':'')+' style="transform-box:fill-box;transform-origin:50% 100%;animation-delay:'+(i*.25)+'s"/><text x="'+(x+8.5)+'" y="76" text-anchor="middle" class="M" style="font:500 3.4px JetBrains Mono,monospace">'+C[i].toUpperCase()+'</text>'}
  return svg(s)},
 mock:function(){return svg('<rect class="P" width="160" height="90"/><g class="a-fl tb"><rect class="W" x="36" y="30" width="46" height="28" rx="2" transform="rotate(5 59 44)"/><rect class="L" x="30" y="24" width="46" height="28" rx="2" transform="rotate(-6 53 38)"/><circle fill="#0a0b09" cx="44" cy="34" r="4" transform="rotate(-6 53 38)"/><rect fill="#0a0b09" x="40" y="43" width="26" height="2.4" transform="rotate(-6 53 38)"/></g><g class="a-fl tb" style="animation-delay:1.2s"><rect class="Ls" x="102" y="16" width="26" height="54" rx="5"/><rect class="L" x="107" y="24" width="16" height="16" rx="2"/><rect class="W" x="107" y="46" width="16" height="2.4" opacity=".6"/><rect class="W" x="107" y="52" width="10" height="2.4" opacity=".4"/></g>')}
};
var ARTGFX=[
 '<rect fill="#151810" width="80" height="100"/><circle class="L" cx="40" cy="42" r="26"/><rect fill="#0a0b09" x="14" y="76" width="52" height="5"/><rect class="W" x="14" y="86" width="30" height="3"/>',
 '<rect class="L" width="80" height="100"/><text x="8" y="44" style="font:800 40px Syne,sans-serif" fill="#0a0b09">DA</text><text x="8" y="82" style="font:800 40px Syne,sans-serif" fill="#0a0b09">KSH</text>',
 '<rect fill="#1c2015" width="80" height="100"/><rect class="Ls" x="18" y="22" width="44" height="60" rx="3"/><rect class="L" x="18" y="22" width="44" height="14"/><circle class="W" cx="40" cy="60" r="9"/>',
 '<rect fill="#0f110c" width="80" height="100"/><g class="L"><rect x="8" y="10" width="28" height="28"/><rect x="44" y="10" width="28" height="28" opacity=".4"/><rect x="8" y="46" width="28" height="28" opacity=".4"/><rect x="44" y="46" width="28" height="28"/></g><rect class="W" x="8" y="84" width="40" height="3"/>',
 '<rect fill="#151810" width="80" height="100"/><g class="Ws"><path d="M8 10H72M8 18H72M8 26H48"/></g><rect class="L" x="8" y="40" width="64" height="38"/><rect class="W" x="8" y="86" width="64" height="3"/>',
 '<rect fill="#1c2015" width="80" height="100"/><circle class="Ls" cx="40" cy="50" r="30"/><circle class="Ls" cx="40" cy="50" r="20"/><circle class="L" cx="40" cy="50" r="9"/>'
];
function artFor(p){
 if(p.g==='2d')return ART2D[p.art]();
 if(p.g==='sk')return ARTSK[p.art]();
 return svg(ARTGFX[+p.art.slice(1)],'0 0 80 100');
}

/* ============ cards ============ */
function liveEl(id,full){
  var m=media[id];if(!m)return '';
  if(m.type==='video')return '<video class="live" src="'+m.url+'#t=0.1" muted loop playsinline preload="metadata"'+(full?' controls autoplay':'')+'></video>';
  return '<img class="live" src="'+m.url+'" alt="">';
}
function cardHTML(p){
  var d=get(p),m=media[p.id],has=!!m;
  var cls='media'+(has?' has':'')+(has&&m.type==='image'?' is-img':'');
  var play=p.g==='2d'?'<span class="play">'+PLAY+'</span>':'';
  var badge='<span class="badge">Sample · upload yours</span>';
  var chips='<ul class="chips">'+d.sw.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ul>';
  var tools='<div class="tools"><button class="btn sm" data-act="up" data-id="'+p.id+'">Upload</button>'+(has?'<button class="btn sm" data-act="rm" data-id="'+p.id+'">Remove</button>':'')+'</div>';
  if(p.g==='sk'){
    return '<article class="card '+(p.span||'')+'" data-id="'+p.id+'">'+
      '<button class="'+cls+'" data-act="open" data-id="'+p.id+'" aria-label="Open '+esc(d.title)+'"><span class="ph">'+artFor(p)+'</span>'+liveEl(p.id)+badge+
      '<span class="capsk"><span><span class="mono" style="display:block">'+esc(d.cat)+'</span><h3>'+esc(d.title)+'</h3></span></span></button>'+
      '<div class="sktools"><button class="btn sm" data-act="up" data-id="'+p.id+'">Upload</button>'+(has?'<button class="btn sm" data-act="rm" data-id="'+p.id+'">Remove</button>':'')+'</div></article>';
  }
  return '<article class="card" data-id="'+p.id+'">'+
    '<button class="'+cls+'" data-act="open" data-id="'+p.id+'" aria-label="Open '+esc(d.title)+'"><span class="ph">'+artFor(p)+'</span>'+liveEl(p.id)+badge+play+'</button>'+
    '<div class="cmeta"><div><p class="mono cat">'+esc(d.cat)+'</p><h3>'+esc(d.title)+'</h3></div>'+tools+'</div>'+chips+'</article>';
}
function renderGroup(g){$(g.el).innerHTML=g.list.map(cardHTML).join('');bindCards($(g.el))}
function refreshCard(id){var p=byId(id),g=GROUPS.filter(function(x){return x.key===p.g})[0];var old=$(g.el+' [data-id="'+id+'"].card');var t=document.createElement('div');t.innerHTML=cardHTML(p);old.replaceWith(t.firstChild);bindCards($(g.el))}
function bindCards(root){
  $$('.media',root).forEach(function(m){
    if(m.__b)return;m.__b=1;
    var v=function(){return $('video',m)};
    m.addEventListener('pointerenter',function(e){if(e.pointerType==='touch'||reduce.matches)return;var x=v();if(x)x.play().catch(function(){})});
    m.addEventListener('pointerleave',function(){var x=v();if(x)x.pause()});
  });
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-act]');if(!b)return;
  var id=b.getAttribute('data-id'),a=b.getAttribute('data-act');
  if(a==='open')openModal(id);
  else if(a==='up')pick(id);
  else if(a==='rm'){clearMedia(id);refreshCard(id);toast('File removed')}
});

/* ============ modal ============ */
var cur=null,lastFocus=null;
function groupList(p){return GROUPS.filter(function(g){return g.key===p.g})[0].list}
function openModal(id){cur=byId(id);lastFocus=document.activeElement;$('#modal').hidden=false;document.body.style.overflow='hidden';renderModal();$('#mClose').focus()}
function closeModal(){setEdit(false);var v=$('#mStage video');if(v)v.pause();$('#modal').hidden=true;document.body.style.overflow='';if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){});if(lastFocus)lastFocus.focus()}
function renderModal(){
  var p=cur,d=get(p),m=media[p.id],stg=$('#mStage');
  stg.className='m-stage'+(p.g==='gfx'?' portrait':'');
  stg.innerHTML=m?liveEl(p.id,true):'<div class="ph">'+artFor(p)+'</div><span class="mono note">Placeholder. Upload an image, MP4 or GIF to replace it.</span>';
  $('#mCat').textContent=d.cat;$('#mTitle').textContent=d.title;$('#mDesc').textContent=d.desc;
  $('#mSw').innerHTML=d.sw.map(function(s){return '<li>'+esc(s)+'</li>'}).join('');
  $('#mRm').hidden=!m;
  var l=groupList(p);$('#mCount').textContent=(l.indexOf(p)+1)+' / '+l.length;
}
function step(n){var l=groupList(cur),i=(l.indexOf(cur)+n+l.length)%l.length;setEdit(false);var v=$('#mStage video');if(v)v.pause();cur=l[i];renderModal()}
$('#mClose').onclick=closeModal;$('#mPrev').onclick=function(){step(-1)};$('#mNext').onclick=function(){step(1)};
$('#mUp').onclick=function(){pick(cur.id)};
$('#mRm').onclick=function(){clearMedia(cur.id);refreshCard(cur.id);renderModal()};
$('#mFs').onclick=function(){var s=$('#mStage'),v=$('video',s);var t=v||s;if(t.requestFullscreen){t.requestFullscreen().catch(function(){toast('Full screen is not available here.')})}else if(v&&v.webkitEnterFullscreen){v.webkitEnterFullscreen()}else toast('Full screen is not available here.')};
var editing=false;
function setEdit(on){
  var was=editing;editing=on;
  ['mCat','mTitle','mDesc'].forEach(function(i){$('#'+i).contentEditable=on?'true':'false'});
  $('#mEdit').textContent=on?'Save details':'Edit details';
  if(on){$('#mSw').innerHTML='<li contenteditable="true" id="swEdit" style="outline:1px dashed var(--lime)">'+esc(get(cur).sw.join(', '))+'</li>';$('#mTitle').focus()}
  else if(was&&cur){
    var swe=$('#swEdit');var sw=swe?swe.textContent.split(',').map(function(s){return s.trim()}).filter(Boolean):get(cur).sw;
    edits[cur.id]={cat:$('#mCat').textContent.trim()||cur.cat,title:$('#mTitle').textContent.trim()||cur.title,desc:$('#mDesc').textContent.trim()||cur.desc,sw:sw.length?sw:cur.sw};
    saveEdits();refreshCard(cur.id);renderModal();toast('Details saved');
  }
}
$('#mEdit').onclick=function(){setEdit(!editing)};
document.addEventListener('keydown',function(e){
  if($('#modal').hidden)return;
  if(e.key==='Escape'&&!document.fullscreenElement)closeModal();
  if(editing)return;
  if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);
});
$('#modal').addEventListener('click',function(e){if(e.target===$('#modal'))closeModal()});

/* ============ carousel post (4 pages) ============ */
var PCAR=[
 {id:'c1',cat:'Page 1 · Cover',title:'Hook',desc:'A bold cover that states the idea in one line and makes people want to swipe.',art:0},
 {id:'c2',cat:'Page 2 · Brief',title:'Brief',desc:'The problem or prompt, kept to a sentence or two with one strong visual.',art:1},
 {id:'c3',cat:'Page 3 · Process',title:'Process',desc:'Sketches, grids and choices that show how the idea took shape.',art:2},
 {id:'c4',cat:'Page 4 · Result',title:'Result',desc:'The finished piece and a closing line that tells people where to find more.',art:3}
];
var ARTCAR=[
 '<rect class="L" width="80" height="100"/><text x="72" y="12" text-anchor="end" fill="#0a0b09" style="font:500 3.4px JetBrains Mono,monospace">01 / 04</text><text x="8" y="44" fill="#0a0b09" style="font:800 20px Syne,sans-serif">YOUR</text><text x="8" y="66" fill="#0a0b09" style="font:800 20px Syne,sans-serif">IDEA</text><rect fill="#0a0b09" x="8" y="72" width="24" height="2"/><g class="a-nudge"><path d="M52 84H68M62 78L68 84L62 90" fill="none" stroke="#0a0b09" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>',
 '<rect fill="#151810" width="80" height="100"/><text x="72" y="12" text-anchor="end" class="M" style="font:500 3.4px JetBrains Mono,monospace">02 / 04</text><text x="8" y="46" class="Ls a-draw" style="font:800 30px Syne,sans-serif">The</text><text x="8" y="74" class="Ls a-draw" style="font:800 30px Syne,sans-serif;animation-delay:.4s">brief</text><rect class="L" x="8" y="82" width="18" height="2"/>',
 '<rect fill="#1c2015" width="80" height="100"/><text x="72" y="12" text-anchor="end" class="M" style="font:500 3.4px JetBrains Mono,monospace">03 / 04</text><path class="Ls a-dash" d="M18 30V74"/><circle class="L" cx="18" cy="30" r="5"/><circle class="L a-pulse tb" cx="18" cy="52" r="5"/><circle class="Ls" cx="18" cy="74" r="5"/><rect class="W" x="30" y="27" width="34" height="3"/><rect class="M" x="30" y="33" width="24" height="2.4"/><rect class="W" x="30" y="49" width="30" height="3"/><rect class="M" x="30" y="55" width="36" height="2.4"/><rect class="W" x="30" y="71" width="26" height="3"/><rect class="M" x="30" y="77" width="30" height="2.4"/>',
 '<rect fill="#0f110c" width="80" height="100"/><text x="72" y="12" text-anchor="end" class="M" style="font:500 3.4px JetBrains Mono,monospace">04 / 04</text><circle class="Ls a-rot tb" cx="40" cy="48" r="30" stroke-dasharray="3 5" opacity=".6"/><circle class="L a-pulse tb" cx="40" cy="48" r="20"/><path class="a-draw" fill="none" stroke="#0a0b09" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="260" d="M30 48L37 55L51 40"/><rect class="W" x="22" y="84" width="36" height="2.4" opacity=".7"/>'
];
function byCar(id){for(var i=0;i<PCAR.length;i++)if(PCAR[i].id===id)return PCAR[i]}
var CDEF={name:'DAKSH',role:'Graphic design student',email:'hello@yourdomain.com',phone:'+91 00000 00000',ig:'@yourhandle',web:'behance.net/yourname',loc:'Surat, India'};
var CROWS=[['email','Email'],['phone','Phone'],['ig','Instagram'],['web','Behance'],['loc','Location']];
var cdata={};try{cdata=JSON.parse(localStorage.getItem('daksh-contact')||'{}')}catch(e){}
function saveContact(){try{localStorage.setItem('daksh-contact',JSON.stringify(cdata))}catch(e){}}
function cval(k){return typeof cdata[k]==='string'?cdata[k]:CDEF[k]}
function ce(k,tag,cls,label){return '<'+tag+(cls?' class="'+cls+'"':'')+' data-cf="'+k+'" contenteditable="true" spellcheck="false" role="textbox" aria-label="'+label+'">'+esc(cval(k))+'</'+tag+'>'}
function applyContact(){var el=$('#mailText');if(el)el.textContent=cval('email')}
function renderContact(){
  var rows=CROWS.map(function(r){return '<div><dt>'+r[1]+'</dt>'+ce(r[0],'dd','',r[1])+'</div>'}).join('');
  $('#contactCard').innerHTML='<div class="ci-left"><p class="mono" style="margin:0">Contact</p>'+ce('name','div','ci-name','Name')+ce('role','div','ci-role','Role')+'<div class="ci-actions"><button class="btn sm" type="button" data-creset="1">Reset details</button></div></div><dl class="ci-list">'+rows+'</dl>';
}
(function(){
  var cc=$('#contactCard');
  cc.addEventListener('input',function(e){var f=e.target.closest('[data-cf]');if(!f)return;var k=f.getAttribute('data-cf');cdata[k]=f.textContent;saveContact();if(k==='email')applyContact()});
  cc.addEventListener('focusout',function(e){var f=e.target.closest('[data-cf]');if(!f)return;var k=f.getAttribute('data-cf');if(!f.textContent.trim()){delete cdata[k];f.textContent=CDEF[k];saveContact();if(k==='email')applyContact()}});
  cc.addEventListener('paste',function(e){var f=e.target.closest('[data-cf]');if(!f)return;e.preventDefault();var t=((e.clipboardData||window.clipboardData).getData('text')||'').replace(/\s+/g,' ');document.execCommand('insertText',false,t)});
  cc.addEventListener('keydown',function(e){var f=e.target.closest('[data-cf]');if(f&&e.key==='Enter'){e.preventDefault();f.blur()}});
  cc.addEventListener('click',function(e){if(e.target.closest('[data-creset]')){cdata={};saveContact();renderContact();applyContact();toast('Contact details reset')}});
})();
function carPageHTML(p){
  var m=media[p.id],body;
  if(m)body=m.type==='video'?'<video class="live" src="'+m.url+'#t=0.1" muted loop playsinline controls preload="metadata"></video>':'<img class="live" src="'+m.url+'" alt="">';
  else body='<span class="ph">'+svg(ARTCAR[p.art],'0 0 80 100')+'</span><span class="badge">Sample · upload yours</span>';
  return '<article class="carpage" data-id="'+p.id+'"><div class="carbox'+(m?'':' empty')+'" data-drop="'+p.id+'"'+(m?'':' data-cup="'+p.id+'" role="button" tabindex="0" aria-label="Upload page '+(PCAR.indexOf(p)+1)+'"')+'>'+body+(m?'':'<span class="cardrop">+ Upload page '+(PCAR.indexOf(p)+1)+'</span>')+'</div>'+
    '<div><p class="mono cat">'+esc(p.cat)+'</p><h3>'+esc(p.title)+'</h3></div>'+
    '<div class="m-btns"><button class="btn sm" type="button" data-cup="'+p.id+'">Upload</button>'+(m?'<button class="btn sm" type="button" data-crm="'+p.id+'">Remove</button>':'')+'</div></article>';
}
(function(){
  var cr=$('#carRow');
  cr.addEventListener('dragover',function(e){var b=e.target.closest('[data-drop]');if(!b)return;e.preventDefault();b.classList.add('drag')});
  cr.addEventListener('dragleave',function(e){var b=e.target.closest('[data-drop]');if(b)b.classList.remove('drag')});
  cr.addEventListener('drop',function(e){
    var b=e.target.closest('[data-drop]');if(!b)return;e.preventDefault();b.classList.remove('drag');
    var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(!f)return;
    if(!/^(video|image)\//.test(f.type)){toast('Please choose an image, GIF or MP4 file.');return}
    var id=b.getAttribute('data-drop');setMedia(id,f,true);refreshSlide(id);toast('Added '+f.name);
  });
  cr.addEventListener('keydown',function(e){var b=e.target.closest('.carbox[data-cup]');if(b&&b===e.target&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(b.getAttribute('data-cup'))}});
})();
function renderCar(){$('#carRow').innerHTML=PCAR.map(carPageHTML).join('')}
function refreshSlide(id){var el=$('.carpage[data-id="'+id+'"]');if(!el)return;var t=document.createElement('div');t.innerHTML=carPageHTML(byCar(id));el.replaceWith(t.firstChild)}
$('#carRow').addEventListener('click',function(e){
  var u=e.target.closest('[data-cup]'),r=e.target.closest('[data-crm]');
  if(u)pick(u.getAttribute('data-cup'));
  else if(r){var id=r.getAttribute('data-crm');clearMedia(id);refreshSlide(id);toast('File removed')}
});

/* ============ hero photo ============ */
function applyPhoto(){
  var m=media.photo,has=!!(m&&m.type==='image'),img=$('#heroPhoto'),aa=$('#heroAa');
  if(has)img.src=m.url;
  img.hidden=!has;aa.hidden=has;
  $('#photoBtn').textContent=has?'Change photo':'Add your photo';
  $('#photoRm').hidden=!has;
}
$('#photoBtn').onclick=function(){pick('photo')};
$('#heroDisc').addEventListener('click',function(){pick('photo')});
$('#photoRm').onclick=function(){clearMedia('photo');applyPhoto();toast('Photo removed')};

/* ============ design tools (editable) ============ */
var TDEF=[
 {n:'Adobe Illustrator',g:'Ai',v:94,d:'Vector art, logos, type and illustration.'},
 {n:'Adobe Photoshop',g:'Ps',v:90,d:'Image compositing, retouching and texture work.'},
 {n:'Adobe InDesign',g:'Id',v:82,d:'Grids, spreads and multi-page layouts for print.'},
 {n:'Adobe After Effects',g:'Ae',v:92,d:'Motion graphics and animated typography.'},
 {n:'Adobe Premiere Pro',g:'Pr',v:85,d:'Editing, pacing and sound for reels and ads.'},
 {n:'Figma',g:'Fg',v:78,d:'Layout systems, social templates and screen designs.'}
];
function copyTools(a){return a.map(function(t){return {n:t.n,g:t.g,v:t.v,d:t.d}})}
var tools=null;try{tools=JSON.parse(localStorage.getItem('daksh-tools')||'null')}catch(e){}
tools=Array.isArray(tools)?tools.filter(function(t){return t&&typeof t.n==='string'&&typeof t.g==='string'&&typeof t.d==='string'&&typeof t.v==='number'}):null;
if(!tools)tools=copyTools(TDEF);
function saveTools(){try{localStorage.setItem('daksh-tools',JSON.stringify(tools))}catch(e){}}
var CIRC=276.46;
function offFor(v){return CIRC*(1-Math.max(0,Math.min(100,v))/100)}
function tfield(k,tag,cls,ph,label,val){return '<'+tag+(cls?' class="'+cls+'"':'')+' data-tf="'+k+'" data-ph="'+ph+'" contenteditable="true" spellcheck="false" role="textbox" aria-label="'+label+'">'+esc(val)+'</'+tag+'>'}
function renderTools(animate){
  var g=$('#swGrid');
  if(!tools.length){g.innerHTML='<p class="mono">No tools yet. Add your first one below.</p>';return}
  g.innerHTML=tools.map(function(t,i){
    return '<article class="sw-card" data-i="'+i+'"><button class="rm" type="button" data-trm="'+i+'" aria-label="Remove tool">✕</button>'+
     '<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="tr" cx="50" cy="50" r="44"/><circle class="pr" cx="50" cy="50" r="44" style="stroke-dashoffset:'+(animate?CIRC:offFor(t.v))+'"/></svg>'+tfield('g','span','glyph','Ab','Short label',t.g)+'</div>'+
     '<div>'+tfield('n','h3','','Tool name','Tool name',t.n)+tfield('d','p','','Add a note','Note',t.d)+'<span class="pct">'+tfield('v','span','','0','Percent',String(t.v))+'%</span></div></article>';
  }).join('');
  if(animate)requestAnimationFrame(function(){requestAnimationFrame(function(){$$('#swGrid .sw-card').forEach(function(c,i){if(tools[i])c.querySelector('.pr').style.strokeDashoffset=offFor(tools[i].v)})})});
}
(function(){
  var g=$('#swGrid');
  function ctx(e){var f=e.target.closest&&e.target.closest('[data-tf]');if(!f)return null;var c=f.closest('.sw-card');if(!c)return null;var i=+c.getAttribute('data-i');if(!tools[i])return null;return {f:f,k:f.getAttribute('data-tf'),i:i,c:c}}
  g.addEventListener('input',function(e){var x=ctx(e);if(!x)return;var t=tools[x.i],s=x.f.textContent;
    if(x.k==='v'){var n=parseInt(s,10);if(isNaN(n))return;n=Math.max(0,Math.min(100,n));t.v=n;x.c.querySelector('.pr').style.strokeDashoffset=offFor(n)}
    else t[x.k]=s;
    saveTools()});
  g.addEventListener('focusout',function(e){var x=ctx(e);if(!x)return;var t=tools[x.i];
    if(x.k==='v'){x.f.textContent=String(t.v)}
    else if(x.k==='g'){t.g=x.f.textContent.trim().slice(0,3);x.f.textContent=t.g;saveTools()}
    else{t[x.k]=x.f.textContent.trim();x.f.textContent=t[x.k];saveTools()}});
  g.addEventListener('paste',function(e){var x=ctx(e);if(!x)return;e.preventDefault();var t=((e.clipboardData||window.clipboardData).getData('text')||'').replace(/\s+/g,' ');document.execCommand('insertText',false,t)});
  g.addEventListener('keydown',function(e){var x=ctx(e);if(!x)return;
    if(e.key==='Enter'){e.preventDefault();x.f.blur();return}
    if(x.k==='v'&&e.key.length===1&&!/\d/.test(e.key)&&!e.ctrlKey&&!e.metaKey)e.preventDefault()});
  g.addEventListener('click',function(e){var b=e.target.closest('[data-trm]');if(!b)return;tools.splice(+b.getAttribute('data-trm'),1);saveTools();renderTools(false);toast('Tool removed')});
  $('#swAdd').onclick=function(){
    tools.push({n:'New tool',g:'Nt',v:70,d:'Add a short note about how you use it.'});saveTools();renderTools(false);
    var cs=$$('#swGrid .sw-card'),last=cs[cs.length-1];
    if(last){var nm=last.querySelector('[data-tf="n"]');nm.focus();var r=document.createRange();r.selectNodeContents(nm);var s=getSelection();s.removeAllRanges();s.addRange(r)}
  };
  $('#swReset').onclick=function(){tools=copyTools(TDEF);saveTools();renderTools(true);toast('Tools reset to defaults')};
})();
$('#marq').innerHTML=MARQ.concat(MARQ).map(function(t){return '<span>'+t+'</span>'}).join('');

/* ============ UI wiring ============ */
$('#menuBtn').onclick=function(){var n=$('#nav'),o=n.classList.toggle('open');this.setAttribute('aria-expanded',o)};
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){$('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false')})});
$('#copyMail').onclick=function(){var t=$('#mailText').textContent;try{navigator.clipboard.writeText(t).then(function(){toast('Email copied')}).catch(function(){sel()})}catch(e){sel()}function sel(){var r=document.createRange();r.selectNodeContents($('#mailText'));var s=getSelection();s.removeAllRanges();s.addRange(r);toast('Press copy to copy the email')}};
window.addEventListener('scroll',function(){var h=document.documentElement;var p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);$('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,p))+')'},{passive:true});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el){io.observe(el)});
/* pause offscreen videos */
var vio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting){var v=$('video',e.target);if(v&&e.target.id!=='player')v.pause()}})});
$$('.media').forEach(function(m){vio.observe(m)});

/* ============ 3D ring ============ */
var RING=[];for(var ri=0;ri<6;ri++){RING.push(PGFX[ri]);RING.push(ri%2?PSK[ri]:P2D[ri])}
function faceHTML(p){var m=media[p.id];return '<span class="ph">'+artFor(p)+'</span>'+(m?liveEl(p.id):'')+'<b>'+esc(get(p).title)+'</b>'}
function paintFace(id){var f=document.querySelector('.face[data-id="'+id+'"]'),p=byId(id);if(f&&p){f.innerHTML=faceHTML(p);f.setAttribute('aria-label','Open '+get(p).title)}}
var STEP=360/RING.length,angle=0,target=null,vel=0,tiltX=0,tiltY=0,drag=null,moved=false,paused=reduce.matches,onScreen=true,radius=400;
(function(){
  var st=$('#stage'),ring=$('#ring'),world=$('#world');
  ring.innerHTML=RING.map(function(p){return '<button type="button" class="face" data-id="'+p.id+'"></button>'}).join('');
  var faces=$$('.face',ring);RING.forEach(function(p){paintFace(p.id)});
  function layout(){
    var w=faces[0].offsetWidth||180;
    radius=Math.max(w*2.25,Math.min(st.offsetWidth*.42,w*2.9));
    faces.forEach(function(f,i){f.style.transform='rotateY('+(i*STEP)+'deg) translateZ('+radius+'px)'});
  }
  function draw(){
    world.style.transform='translateZ('+(-radius*.55)+'px) rotateX('+(-12+tiltX)+'deg) rotateY('+tiltY+'deg)';
    ring.style.transform='rotateY('+angle+'deg)';
    faces.forEach(function(f,i){var d=Math.cos((i*STEP+angle)*Math.PI/180);f.style.opacity=(.3+.7*(d+1)/2).toFixed(2);f.classList.toggle('back',d<0)});
  }
  var last=0;
  function tick(t){
    var dt=Math.min(50,t-last||16)/16;last=t;
    if(!drag){
      if(target!==null){angle+=(target-angle)*Math.min(1,.12*dt);if(Math.abs(target-angle)<.1){angle=target;target=null}}
      else if(Math.abs(vel)>.02){angle+=vel*dt;vel*=Math.pow(.94,dt)}
      else if(!paused&&onScreen&&$('#modal').hidden&&!st.contains(document.activeElement))angle-=.12*dt;
    }
    if(onScreen)draw();
    requestAnimationFrame(tick);
  }
  st.addEventListener('pointerdown',function(e){if(e.button)return;drag={x:e.clientX,a:angle,lx:e.clientX};moved=false;vel=0;target=null});
  window.addEventListener('pointermove',function(e){
    if(!drag)return;var dx=e.clientX-drag.x;
    if(Math.abs(dx)>6){moved=true;st.classList.add('dragging')}
    angle=drag.a+dx*.28;vel=(e.clientX-drag.lx)*.28;drag.lx=e.clientX;
  });
  function end(){if(!drag)return;drag=null;st.classList.remove('dragging');if(!moved||reduce.matches)vel=0}
  window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
  st.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||reduce.matches)return;var r=st.getBoundingClientRect();tiltY=((e.clientX-r.left)/r.width-.5)*7;tiltX=-((e.clientY-r.top)/r.height-.5)*7});
  st.addEventListener('pointerleave',function(){tiltX=tiltY=0});
  st.addEventListener('click',function(e){
    if(moved&&e.detail){e.preventDefault();e.stopPropagation();moved=false;return}
    var f=e.target.closest('.face');if(f)openModal(f.getAttribute('data-id'));
  },true);
  st.addEventListener('focusin',function(e){var i=faces.indexOf(e.target);if(i<0||!e.target.matches(':focus-visible'))return;var a=-i*STEP;target=a+360*Math.round((angle-a)/360);vel=0;st.scrollLeft=0});
  function turn(n){vel=0;target=(Math.round((target===null?angle:target)/STEP)+n)*STEP}
  $('#rPrev').onclick=function(){turn(1)};$('#rNext').onclick=function(){turn(-1)};
  function label(){$('#rPause').textContent=paused?'Play':'Pause'}
  $('#rPause').onclick=function(){paused=!paused;label()};label();
  new IntersectionObserver(function(es){onScreen=es[0].isIntersecting}).observe(st);
  window.addEventListener('resize',layout);
  layout();draw();requestAnimationFrame(tick);
})();
/* keep ring titles in step with edited details */
var baseRefresh=refreshCard;refreshCard=function(id){baseRefresh(id);paintFace(id)};

/* ============ pointer depth tilt on cards ============ */
(function(){
  if(reduce.matches)return;var on=null;
  function reset(){if(on){on.style.transform='';on=null}}
  document.addEventListener('pointermove',function(e){
    if(e.pointerType==='touch')return;
    var el=e.target.closest&&e.target.closest('.media,.carbox,.sw-card,.ci');
    if(el!==on)reset();if(!el||el.contains(document.activeElement)&&document.activeElement.isContentEditable)return;
    on=el;var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,k=Math.min(10,3600/r.width);
    el.style.transform='perspective(900px) rotateX('+(-y*k).toFixed(2)+'deg) rotateY('+(x*k).toFixed(2)+'deg) translateY(-4px)';
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',reset);
})();

/* ============ boot ============ */
GROUPS.forEach(renderGroup);
renderCar();
renderContact();
renderTools(true);
applyContact();
applyPhoto();
$$('.media').forEach(function(m){vio.observe(m)});
dbAll().then(function(rows){
  rows.forEach(function(r){var blob=r[1];if(!blob||!blob.type)return;setMedia(r[0],blob,false);if(byId(r[0]))refreshCard(r[0]);else if(byCar(r[0]))refreshSlide(r[0])});
  applyPhoto();
});
})();
