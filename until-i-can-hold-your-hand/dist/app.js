const reasons=["You make ordinary days feel special.","Your messages make me smile unexpectedly.","I love listening to you talk about the things you enjoy.","Even from far away, you make me feel close to you.","You are someone I genuinely want to know more deeply.","You make me look forward to the day we finally meet."];
const letters=[["When you miss me","I miss you too. I wish I could be beside you right now. Until then, I hope the little things we share remind you that you're never far from my thoughts."],["When you're sad","You don't have to pretend you're okay with me. Take your time, breathe, and remember that your feelings matter. I'm here to listen whenever you feel ready."],["When you can't sleep","I wish I could be sitting beside you, telling you about my day until you drift off. Rest your heart tonight. Tomorrow is another chance for something beautiful."],["When you need reassurance","We haven't met in person yet, but that doesn't make my feelings any less real. I'm grateful for you, and I want to keep choosing to know and care for you, one day at a time."]];
const wishes=["Meet you for the first time","Give you a long, warm hug","Hold your hand while walking","Watch your favorite Thai series together","Take our first real picture together","Celebrate your birthday beside you","Tell you how much you mean to me in person"];
const finalText="I may not be able to give you flowers personally, hold your hand, or hug you whenever you need me. But I hope this little thing I created makes you feel how special you are to me.\n\nI can write thousands of lines of code and create countless things, but no amount of code could ever fully express how much you mean to me. So I made this little website, hoping that every detail reminds you how special you are to me, even from miles away. ♡\n\nWe haven't met in person yet, but the happiness you bring me is real. I'm looking forward to the day when I can finally tell you all these things without a screen between us.\n\nUntil then, I'll keep finding little ways to make you smile.";
const $=id=>document.getElementById(id);
const pages=[...document.querySelectorAll('.chapter')];
let chapter=0,maxVisited=0,typingTimer;
const opened=new Set(),readLetters=new Set(),checked=new Set();
function renderProgress(){ $('progress').replaceChildren(); pages.slice(1).forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.className=(i+1===chapter?'current':i+1<chapter?'done':'');b.setAttribute('aria-label','Chapter '+(i+1));b.disabled=i+1>maxVisited;if(i+1===chapter)b.setAttribute('aria-current','step');b.addEventListener('click',()=>go(i+1));$('progress').append(b)});$('counter').textContent=chapter+' of '+(pages.length-1); }
function finishTyping(){clearInterval(typingTimer);$('finalLetter').textContent=finalText;$('skipTyping').hidden=true;$('ending').hidden=false}
function typeLetter(){clearInterval(typingTimer);$('ending').hidden=true;$('skipTyping').hidden=false;$('finalLetter').textContent='';if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finishTyping();return}let n=0;typingTimer=setInterval(()=>{n+=5;$('finalLetter').textContent=finalText.slice(0,n);if(n>=finalText.length)finishTyping()},25)}
function go(n){if(n<0||n>=pages.length)return;clearInterval(typingTimer);chapter=n;maxVisited=Math.max(maxVisited,n);pages.forEach((p,i)=>{p.hidden=i!==n;p.classList.toggle('active',i===n)});$('journey').hidden=n===0;$('nav').hidden=n===0;$('next').hidden=n===pages.length-1;$('next').textContent=n===pages.length-2?'Read my letter ♡':'Next chapter ♡';renderProgress();if(n===pages.length-1)typeLetter();window.scrollTo({top:0,behavior:'instant'});const head=pages[n].querySelector('h1,h2');head.tabIndex=-1;head.focus({preventScroll:true})}
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>go(chapter+1)));
$('home').addEventListener('click',e=>{e.preventDefault();go(0)});$('prev').addEventListener('click',()=>go(chapter-1));$('next').addEventListener('click',()=>go(chapter+1));$('restart').addEventListener('click',()=>go(0));$('skipTyping').addEventListener('click',finishTyping);
$('closeBtn').addEventListener('click',()=>{const yes=$('distance').classList.toggle('closer');$('closeBtn').setAttribute('aria-pressed',String(yes));$('closeBtn').textContent=yes?'Back across the miles':'Bring us closer ♡';$('distanceCaption').textContent=yes?'Someday, no more distance.':'Miles apart, hearts together.';$('distanceMessage').hidden=!yes;if(yes)burst(8)});
reasons.forEach((r,i)=>{const b=document.createElement('button');b.className='heart-card';b.type='button';b.setAttribute('aria-label','Open heart '+(i+1));b.innerHTML='<span class="heart" aria-hidden="true">♥</span><span class="hint">Tap me</span>';b.addEventListener('click',()=>{if(opened.has(i))return;opened.add(i);b.classList.add('open');b.textContent=r;b.setAttribute('aria-label',r);$('heartCount').textContent=opened.size+' of 6 hearts opened'+(opened.size===6?' — all yours. ♡':'');if(opened.size===6)burst(13)});$('heartGrid').append(b)});
letters.forEach(([title,body],i)=>{const b=document.createElement('button');b.className='letter-card';b.type='button';b.innerHTML='<span class="mini-envelope" aria-hidden="true"><span>♥</span></span>';const heading=document.createElement('strong');heading.textContent=title;const tag=document.createElement('small');tag.textContent='Tap to open';b.append(heading,tag);b.addEventListener('click',()=>{$('letterTitle').textContent=title;$('letterBody').textContent=body;readLetters.add(i);tag.textContent='Read again';$('letterDialog').showModal()});$('letterGrid').append(b)});
['closeLetter','foldLetter'].forEach(id=>$(id).addEventListener('click',()=>$('letterDialog').close()));$('letterDialog').addEventListener('click',e=>{if(e.target===$('letterDialog'))$('letterDialog').close()});
wishes.forEach((wish,i)=>{const l=document.createElement('label');l.className='wish-row';const c=document.createElement('input');c.type='checkbox';const s=document.createElement('span');s.textContent=wish;l.append(c,s);c.addEventListener('change',()=>{c.checked?checked.add(i):checked.delete(i);$('wishMessage').hidden=checked.size!==wishes.length;if(checked.size===wishes.length)burst(16)});$('wishList').append(l)});
function burst(n){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(let i=0;i<n;i++){const item=document.createElement('span');item.className='burst';item.textContent=i%2?'♡':'♥';item.style.left=(15+Math.random()*70)+'%';item.style.fontSize=(15+Math.random()*22)+'px';item.style.setProperty('--drift',(Math.random()*140-70)+'px');item.style.animationDelay=(Math.random()*.5)+'s';$('confetti').append(item);setTimeout(()=>item.remove(),3500)}}
$('hugBtn').addEventListener('click',()=>{$('hugMessage').hidden=false;burst(24)});
const song=$('soundtrack');song.volume=.27;
$('music').addEventListener('click',async()=>{if(song.paused){try{await song.play();$('musicLabel').textContent='Music on';$('music').setAttribute('aria-pressed','true')}catch{$('musicLabel').textContent='Unavailable'}}else{song.pause();$('musicLabel').textContent='Music off';$('music').setAttribute('aria-pressed','false')}});

// Replace the symbolic portraits automatically when personal photos are added.
[['mePhoto','images/me.webp','My picture'],['youPhoto','images/her.webp','Her picture']].forEach(([id,path,alt])=>{
  const image=new Image();
  image.alt=alt;
  image.onload=()=>document.getElementById(id).replaceChildren(image);
  image.src=path;
});

// Close the Distance: her portrait moves while his portrait waits at the destination.
const mazeCols=13,mazeRows=7,mazeStart=[0,1],mazeDestination=[12,5];
const mazeBarriers=[
 {x:2,y:0,length:4,label:'Distance'},
 {x:4,y:3,length:4,label:'Weak Wi-Fi'},
 {x:6,y:0,length:4,label:'Busy days'},
 {x:8,y:3,length:4,label:'Missing you'},
 {x:10,y:0,length:4,label:'Waiting'}
];
const mazeHeartCells=[[1,5],[3,1],[5,5],[7,1],[11,5]];
const mazeKey=(x,y)=>x+','+y;
const mazeBlocked=new Set(mazeBarriers.flatMap(w=>Array.from({length:w.length},(_,i)=>mazeKey(w.x,w.y+i))));
const mazeDirections={up:[0,-1],left:[-1,0],down:[0,1],right:[1,0]};
let mazePosition=[...mazeStart],mazeCollected=new Set(),mazeFinished=false;
const mazeBoard=$('mazeBoard');
const mazeSetCell=(el,x,y)=>{
 el.style.setProperty('--cell-x',x);
 el.style.setProperty('--cell-y',y);
};
mazeBarriers.forEach(w=>{
 const wall=document.createElement('div');
 wall.className='maze-wall';
 wall.style.setProperty('--wall-x',w.x);
 wall.style.setProperty('--wall-y',w.y);
 wall.style.setProperty('--wall-length',w.length);
 const label=document.createElement('span');
 label.textContent=w.label;
 wall.append(label);
 $('mazeWalls').append(wall);
});
const mazeHeartElements=mazeHeartCells.map(([x,y])=>{
 const heart=document.createElement('div');
 heart.className='maze-heart';
 heart.textContent='♥';
 mazeSetCell(heart,x,y);
 $('mazeHearts').append(heart);
 return heart;
});
mazeSetCell($('mazeGoal'),...mazeDestination);
function drawMaze(){
 mazeSetCell($('mazePlayer'),...mazePosition);
 mazeHeartElements.forEach((heart,i)=>heart.classList.toggle('collected',mazeCollected.has(i)));
 $('mazeCount').textContent=mazeCollected.size+' / '+mazeHeartCells.length;
 $('mazeGoal').classList.toggle('ready',mazeCollected.size===mazeHeartCells.length);
 $('mazeWin').hidden=!mazeFinished;
 $('mazeLoveNote').hidden=!mazeFinished;
 document.querySelectorAll('[data-move]').forEach(b=>b.disabled=mazeFinished);
}
function moveMaze(direction){
 if(mazeFinished || chapter!==2 || !mazeDirections[direction])return;
 const [dx,dy]=mazeDirections[direction];
 const nx=mazePosition[0]+dx,ny=mazePosition[1]+dy;
 if(nx<0||ny<0||nx>=mazeCols||ny>=mazeRows||mazeBlocked.has(mazeKey(nx,ny))){
  $('mazeStatus').textContent="A little obstacle. Try another way, love.";
  return;
 }
 const reaching=nx===mazeDestination[0]&&ny===mazeDestination[1];
 if(reaching&&mazeCollected.size<mazeHeartCells.length){
  $('mazeStatus').textContent="I'm right here. Find the remaining hearts first!";
  return;
 }
 mazePosition=[nx,ny];
 const heartIndex=mazeHeartCells.findIndex(([x,y])=>x===nx&&y===ny);
 if(heartIndex>=0&&!mazeCollected.has(heartIndex)){
  mazeCollected.add(heartIndex);
  $('mazeStatus').textContent=mazeCollected.size===mazeHeartCells.length?"All five hearts! Now come find me.":"A little piece of my heart, just for you.";
 }else{
  $('mazeStatus').textContent=mazeCollected.size===mazeHeartCells.length?"I'm waiting for you at the end.":"One step closer to each other.";
 }
 if(reaching){
  mazeFinished=true;
  $('mazeStatus').textContent="Distance closed. Hearts together. ♡";
  burst(24);
 }
 drawMaze();
}
document.querySelectorAll('[data-move]').forEach(button=>button.addEventListener('click',()=>moveMaze(button.dataset.move)));
const mazeKeyMap={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',a:'left',s:'down',d:'right'};
document.addEventListener('keydown',event=>{
 if(chapter!==2||mazeFinished||event.altKey||event.ctrlKey||event.metaKey||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;
 const direction=mazeKeyMap[event.key]||mazeKeyMap[event.key.toLowerCase()];
 if(direction){event.preventDefault();moveMaze(direction)}
});
let mazePointer=null;
mazeBoard.addEventListener('pointerdown',event=>{
 if(mazeFinished||event.button>0)return;
 mazePointer={x:event.clientX,y:event.clientY,id:event.pointerId};
 mazeBoard.setPointerCapture?.(event.pointerId);
});
mazeBoard.addEventListener('pointerup',event=>{
 if(!mazePointer||mazePointer.id!==event.pointerId)return;
 const dx=event.clientX-mazePointer.x,dy=event.clientY-mazePointer.y;
 mazePointer=null;
 if(Math.max(Math.abs(dx),Math.abs(dy))>14){
  moveMaze(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));
  return;
 }
 const r=mazeBoard.getBoundingClientRect(),x=Math.floor((event.clientX-r.left)/r.width*mazeCols),y=Math.floor((event.clientY-r.top)/r.height*mazeRows);
 const direction=Object.keys(mazeDirections).find(k=>mazePosition[0]+mazeDirections[k][0]===x&&mazePosition[1]+mazeDirections[k][1]===y);
 if(direction)moveMaze(direction);
});
mazeBoard.addEventListener('pointercancel',()=>{mazePointer=null});
$('mazeReset').addEventListener('click',()=>{
 mazePosition=[...mazeStart];mazeCollected.clear();mazeFinished=false;
 $('mazeStatus').textContent='Your first little step.';
 drawMaze();
});
drawMaze();

// Load and start the sunflower only when Jen opens the final surprise.
const sunflowerDialog=$('sunflowerDialog'), sunflowerFrame=$('sunflowerFrame');
$('openSunflower').addEventListener('click',()=>{
 if(sunflowerDialog.open)return;
 document.body.classList.add('sunflower-active');
 sunflowerDialog.showModal();
 sunflowerFrame.src='sunflower.html';
});
$('closeSunflower').addEventListener('click',()=>sunflowerDialog.close());
sunflowerDialog.addEventListener('close',()=>{
 sunflowerFrame.removeAttribute('src');
 document.body.classList.remove('sunflower-active');
 $('openSunflower').focus({preventScroll:true});
});
window.addEventListener('message',event=>{
 if(event.source===sunflowerFrame.contentWindow && event.data==='sunflower:back' && sunflowerDialog.open){sunflowerDialog.close();}
});
