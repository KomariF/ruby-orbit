'use strict';
const $ = name => document.getElementById(name);
const stage = $('stage');
const pad = n => String(n).padStart(2,'0');
const coordinates = [[110,552,-4],[87,367,11],[279,173,7],[599,103,14],[846,202,9],[929,418,31],[760,650,24]];
const chapters = [
 ['初雪回廊',18,'回廊尽头的钟停在六点。雪落在钟面上，分针上多了一道白线。','我摘下手套，把钥匙放进掌心。钥匙里封着的那片雪，忽然向上飘去。'],
 ['渡船来信',32,'渡船停在结冰的岸边。船舷上挂着一排信封，每一封都盖了同一天的邮戳。','我认出最后一封上的笔迹。那是我七岁时，写给这条河的信。'],
 ['星图背面',46,'我把星图翻了个面，背后是一张用铅笔描出的街道图。','每一盏路灯都对应着一颗星。只有老车站旁边，那颗小小的红星还亮着。']
];
const slides = ['绯晶星轨封面','界面布局对照表','初雪回廊存档示例'];
const paper = ['绯晶星轨封面','界面设计内页'];
const slotButtons=[];
let selected=0, current=0, locked=false, menuOrigin=null, returnPage='menu', leaf=0, kind='slides';
const mode=()=>stage.dataset.page;
let seed=104;
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647;}
function createDust(){
  for(let i=0;i<160;i++){
    const x=rand()*100,y=rand()*100;
    if(x>39 && x<94 && y>10 && y<87)continue;
    const el=document.createElement('i');
    const size=1+rand()*4.7;
    const shade=['#212129','#6A2432','#B19E6E','#C9B9BC'][Math.floor(rand()*4)];
    el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'px;height:'+(size*.84)+'px;background:'+shade+';opacity:'+(rand()*.87+.12)+';rotate:'+(rand()*65)+'deg;animation-duration:'+(16+rand()*14)+'s;animation-delay:-'+rand()*31+'s';
    $('particles').append(el);
  }
}
function setChoice(id,on){$(id).setAttribute('aria-pressed',String(on));}
function adjust(){
  for(const id of ['rings','amount','sway']){
    $(id).nextElementSibling.value=$(id).value+'%';
  }
  const root=document.documentElement.style;
  root.setProperty('--orbit-alpha',$('rings').value/100);
  root.setProperty('--travel',Number($('sway').value)*.066+'px');
  const dots=$('particles').children;
  Array.from(dots).forEach((dot,i)=>dot.hidden=i>=Math.round(dots.length*Number($('amount').value)/100));
}
function motion(off){
  document.body.classList.toggle('still',off);
  setChoice('quiet',off);setChoice('allow',!off);
  $('brand').title=off?'恢复系统动态设置':'停止环境动态';
  $('brand').setAttribute('aria-label',$('brand').title);
  $('brand').querySelector('b').style.opacity=off?'.4':'1';
}
function size(big){document.body.classList.toggle('large',big);setChoice('large',big);setChoice('typical',!big);}
function tab(keys){$('settingsContent').hidden=keys;$('keys').hidden=!keys;setChoice('tab1',!keys);setChoice('tab2',keys);}
$('tab1').onclick=()=>tab(false);$('tab2').onclick=()=>tab(true);
$('allow').onclick=()=>motion(false);$('quiet').onclick=()=>motion(true);
$('large').onclick=()=>size(true);$('typical').onclick=()=>size(false);
$('brand').onclick=()=>motion(!document.body.classList.contains('still'));
for(const id of ['rings','amount','sway'])$(id).oninput=adjust;
$('reset').onclick=()=>{
  for(const id of ['rings','amount','sway'])$(id).value=$(id).defaultValue;
  adjust();motion(false);size(false);
};
function hint(){
  const map={
    menu:'↑↓ 选择　　Enter 确认　　Esc 取消选择',
    archive:locked?'已锁定　　Enter 阅读　　Esc 解锁':'方向键 预览　　Enter 锁定　　Esc 返回',
    settings:'Tab 选择　　← → 调整　　Esc 返回',
    reading:'← → 翻章　　Esc 返回',viewer:''
  };
  $('hints').textContent=map[mode()];
}
let sweepHandle;
function stopSweep(){
  cancelAnimationFrame(sweepHandle);
  stage.classList.remove('sweeping');
  $('entry').style.clipPath=$('archive').style.clipPath='';
  $('entry').inert=false;
  $('menu').hidden=mode()!=='menu';
}
function revealArchive(){
  const edge=$('edge').querySelector('polyline');
  stage.classList.add('sweeping');
  $('entry').inert=true;$('menu').hidden=false;
  const start=performance.now();
  function frame(now){
    const t=Math.max(0,(now-start)/650);
    if(t>=1||document.body.classList.contains('still')){stopSweep();return;}
    const xy=[],poly=[];
    for(let j=0;j<=84;j++){
      const v=j/84;
      const x=-9+118*t+2.7*(.5-v)+1.22*Math.sin(v*33-t*5)+.68*Math.sin(v*49+t*8)+.34*Math.cos(v*91);
      xy.push((10*x).toFixed(2)+','+(v*1000).toFixed(2));
      poly.push(x.toFixed(3)+'% '+(100*v).toFixed(3)+'%');
    }
    edge.setAttribute('points',xy.join(' '));
    $('archive').style.clipPath='polygon(-10% 0,'+poly.join(',')+',-10% 100%)';
    $('entry').style.clipPath='polygon(110% 0,'+poly.join(',')+',110% 100%)';
    sweepHandle=requestAnimationFrame(frame);
  }
  frame(start);
}
function show(page){
  const sweep=mode()==='menu'&&page==='archive'&&!document.body.classList.contains('still')&&
    matchMedia('(min-width:821px) and (min-height:511px) and (prefers-reduced-motion:no-preference)').matches;
  stopSweep();
  stage.dataset.page=page;
  for(const sec of stage.querySelectorAll('section'))sec.hidden=sec.id!==page;
  if(sweep)revealArchive();
  window.scrollTo(0,0);hint();
  if(page==='menu'&&menuOrigin)menuOrigin.focus({preventScroll:true});
  if(page==='archive')slotButtons[selected].focus({preventScroll:true});
  if(page==='settings')$('tab1').focus({preventScroll:true});
  if(page==='reading')$('up').focus({preventScroll:true});
  if(page==='viewer')$('viewer').querySelector('button').focus({preventScroll:true});
}
function slot(i,lock){
  selected=i;
  const row=chapters[i];
  locked=Boolean(lock&&row);
  slotButtons.forEach((button,j)=>{
    button.setAttribute('aria-pressed',String(i===j));
    button.tabIndex=i===j?0:-1;
  });
  const [x,y]=coordinates[i];
  let line='M'+x+' '+y;
  const a=453-x,b=436-y,len=Math.hypot(a,b);
  if(locked)for(let k=1;k<33;k++){
    const offset=([0,-7,7,0][k%4])*Math.sin(k/34*Math.PI);
    line+='L'+(x+a*k/33+b*offset/len)+' '+(y+b*k/33-a*offset/len);
  }
  $('connection').setAttribute('d',line+'L453 436');
  $('connection').style.stroke=row?'#9B5262':'#9E9D9B';
  $('serial').textContent=pad(i+1);
  $('state').textContent=locked?'◆ 已锁定':row?'◆ 已记录':'◇ 空位';
  $('itemTitle').textContent=row?row[0]:'空白档案';
  $('memo').textContent=row?'第 '+pad(i+1)+' 章　 /　已阅读 '+row[1]+' 分钟\n'+(locked?'再确认一次即可阅读':'选择晶体可锁定章节'):'此处尚未记录章节';
  $('read').disabled=$('lock').disabled=!row;
  $('lock').textContent=locked?'UNLOCK　//　解除锁定':'LOCK　//　锁定位置';
  setChoice('lock',locked);hint();
  if(!row)$('hints').textContent='方向键 预览　　Esc 返回';
}
function select(i){
  if(locked&&selected===i){read(i,'archive');return;}
  slot(i,true);
}
coordinates.forEach(([x,y,angle],i)=>{
  const b=document.createElement('button');
  b.style.cssText='--x:'+x/10+'%;--y:'+y/8+'%;--rot:'+angle+'deg';
  b.setAttribute('aria-label',pad(i+1)+' '+(chapters[i]?.[0]||'空白档案'));
  b.dataset.empty=String(!chapters[i]);
  b.innerHTML='<img src="shard.svg" alt=""><span>'+pad(i+1)+'</span>';
  b.onpointerenter=e=>{
    if(!locked&&e.pointerType==='mouse'&&mode()==='archive'){
      slot(i,false);
      if(slotButtons.includes(document.activeElement))b.focus({preventScroll:true});
    }
  };
  b.onclick=()=>select(i);slotButtons.push(b);$('slots').append(b);
});
$('lock').onclick=()=>slot(selected,!locked);
$('read').onclick=()=>read(selected,'archive');
function read(index,from){
  const ch=chapters[index];if(!ch)return;
  returnPage=from;current=index;
  $('chapter').textContent='Chapter '+pad(index+1);
  $('storyTitle').textContent=ch[0];
  $('story').replaceChildren(...ch.slice(2).map(t=>{const p=document.createElement('p');p.textContent=t;return p;}));
  $('latest').textContent=pad(index+1)+'　'+ch[0];
  $('duration').textContent='已阅读 '+ch[1]+' 分钟';
  $('nextStory').textContent=index<chapters.length-1?'下一章　→':'查看档案　→';
  show('reading');
}
function goBack(){
  if(mode()==='menu'){document.activeElement.blur();return;}
  if(mode()==='archive'&&locked){slot(selected,false);slotButtons[selected].focus();return;}
  if(mode()==='reading'&&returnPage==='archive'){slot(current,false);show('archive');return;}
  if(mode()==='viewer'&&document.querySelector('.mat.zoomed')){zoom(false);return;}
  show('menu');
}
$('up').onclick=goBack;
$('nextStory').onclick=()=>{if(current+1<chapters.length)read(current+1,returnPage);else{slot(current,false);show('archive');}};
function zoom(large){
  const mat=document.querySelector('.mat');mat.classList.toggle('zoomed',large);
  mat.scrollTo(0,0);setChoice('zoom',large);
  $('zoom').textContent=large?'－　适应':'＋　放大';
}
$('zoom').onclick=()=>zoom(!document.querySelector('.mat.zoomed'));
function page(i){
  const names=kind==='slides'?slides:paper;
  leaf=(i+names.length)%names.length;
  $('sample').src='preview/'+kind+'-'+(leaf+1)+'.png';
  $('sample').alt=names[leaf];
  $('counter').textContent=pad(leaf+1)+' / '+pad(names.length);
  document.querySelector('.mat').classList.toggle('portrait',kind==='print');
  zoom(false);
}
$('prev').onclick=()=>page(leaf-1);$('next').onclick=()=>page(leaf+1);
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{
  if(mode()==='menu')menuOrigin=b;
  const target=b.dataset.go;
  if(target==='slides'||target==='print'){kind=target;page(0);show('viewer');return;}
  if(target==='reading'){read(current,'menu');return;}
  if(target==='archive')slot(current,false);
  if(target==='settings')tab(false);
  show(target);
});
document.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='Escape'){e.preventDefault();goBack();return;}
  if(e.key==='Enter'&&e.repeat){e.preventDefault();return;}
  if(e.key==='Enter'&&mode()==='archive'&&slotButtons.includes(document.activeElement)){
    e.preventDefault();select(selected);return;
  }
  const step=({ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1})[e.key];
  if(!step||mode()==='settings'||(mode()==='viewer'&&document.querySelector('.mat.zoomed')))return;
  e.preventDefault();
  if(mode()==='menu'){
    const bs=Array.from($('menu').querySelectorAll('button'));
    const i=bs.indexOf(document.activeElement);
    bs[i<0?(step>0?0:bs.length-1):(i+step+bs.length)%bs.length].focus();
  }else if(mode()==='archive'){
    if(!locked){slot((selected+step+7)%7,false);slotButtons[selected].focus();}
  }else if(mode()==='viewer')page(leaf+step);
  else if(mode()==='reading')read(current+step,returnPage);
});
createDust();adjust();size(false);motion(false);hint();
