const outfits=['琥珀工装','绯红斗篷','翠羽旅装','紫藤星袍','苍蓝礼甲']
const portraits=[32,6,9,41,18]
function tile(id){return 'background-image:url(img/'+id+'.webp);background-size:cover;background-position:center'}
function chapter(id){return story[id]?.rank??0}
function wear(i){current().wear=i;save();play()}
function badge(s){let i=s.wear??chapter(s.id);return '<span class="badge" style="'+tile(portraits[i])+'"></span>'+outfits[i]+' · 衣橱'}
function closet(){
let unlocked=new Set(data.history.map(x=>chapter(x.id)))
draw('<div class="book"><h2>铁头的衣橱</h2><p>每到新的旅程，铁头会自动换装。<br>点开服装可更换头像，场景保留剧情造型。</p>'+[0,1,2,3,4].map(i=>'<button class="look" '+(unlocked.has(i)?'onclick="portrait('+i+')"':'disabled')+' style="'+(unlocked.has(i)?tile(portraits[i]):'')+'"><b>'+outfits[i]+(unlocked.has(i)?'':' · 未解锁')+'</b></button>').join('')+button('回到故事','play()','main')+'</div>')
}
function portrait(i){let key=portraits[i];draw('<div class="book"><h2>'+outfits[i]+'</h2><div class="picture" style="'+tile(key)+'"></div><p>'+button('佩戴头像','wear('+i+')','main')+button('随剧情换装','wear(null)')+button('返回衣橱','closet()')+'</p></div>')}
const tasks={forge:'炉火纯青',box:'旋律复原',prison:'解锁者',festival:'琴师'}
let timer,pattern=[],step,turns,lamps,busy
function puzzle(){
clearInterval(timer)
let s=current(),id=s.id
let panel=document.querySelector('#puzzle')
if(!panel)return
if(s.result){panel.innerHTML=s.result==='pass'?'✦ '+tasks[id]+' · '+(id==='festival'?'民心':'经营')+' +1':'已跳过挑战';return}
let forge=id==='forge',lock=id==='prison'
let title=forge?'铁匠试炼':lock?'日轮锁':'回声试炼'
let tip=forge?'指针进入金色区域时落锤，命中三次。':lock?'点一枚锁会同时翻转左右相邻的锁，点亮全部五枚。':'先听一遍，再按相同顺序弹奏。'
panel.innerHTML='<b>✦ '+title+'</b><small>'+tip+'</small><div id="pad"></div><div id="msg"></div>'+button('跳过挑战','resolveTask(false)')
let pad=document.querySelector('#pad')
step=0;busy=false
if(forge){
pad.innerHTML='<div class="track"><i></i></div>'+button('落锤 · 0 / 3','strike(this)','chip')
let hand=pad.querySelector('i'),start=performance.now(),phase=0
timer=setInterval(()=>{let now=performance.now();phase+=(now-start)*(.0025+step*.00045);start=now;turns=50+48*Math.sin(phase);hand.style.left=turns+'%'},20)
}else if(lock){
lamps=[0,1,0,0,1];showLocks()
}else{
pattern=Array.from({length:id==='box'?4:6},()=>Math.floor(Math.random()*4))
pad.innerHTML='<div class="keys">'+['宫','商','角','徵'].map((n,i)=>button(n,'note('+i+')')).join('')+'</div>'+button('播放旋律','demo()','chip')
step=-1
}}
function say(m){document.querySelector('#msg').textContent=m}
function strike(b){if(b.disabled)return;b.disabled=true;setTimeout(()=>b.disabled=false,340);if(turns>=35&&turns<=65){step++;tone(390+step*100);b.textContent='落锤 · '+step+' / 3';say('正中！');if(step===3)resolveTask(true)}else{tone(95);say('差一点，再试一次！')}}
function showLocks(){document.querySelector('#pad').innerHTML='<div class="keys">'+lamps.map((l,i)=>button(l?'☀':'☾','flip('+i+')',l?'lit':'')).join('')+'</div>'}
function flip(i){for(let j=Math.max(0,i-1);j<=Math.min(i+1,4);j++)lamps[j]^=1;showLocks();tone(300+i*80);if(lamps.every(Boolean))resolveTask(true)}
function ring(i){
let b=document.querySelectorAll('.keys button')[i];b.classList.add('lit');setTimeout(()=>b.classList.remove('lit'),330);tone([392,440,494,587][i])
}
function demo(){
if(busy)return;busy=true;let j=0;step=0;say('看亮起的琴键…')
timer=setInterval(()=>{if(j===pattern.length){clearInterval(timer);busy=false;say('轮到你了');return}ring(pattern[j++])},590)}
function note(i){if(busy)return;ring(i);if(step<0){say('请先播放旋律');return}if(i!==pattern[step]){step=0;say('音符不同，从头弹或重听');return}
step++;say(step+' / '+pattern.length);if(step===pattern.length)resolveTask(true)}
function resolveTask(pass){let s=current();if(s.result)return;s.result=pass?'pass':'skip'
if(pass){s.flags.push(tasks[s.id]);let k=s.id==='festival'?'民':'技';s[k]++;s.bonus=k+'1';reward()}save();let top=scrollY;play();window.scrollTo(0,top)}
let ctx,muted=false
const music=new Audio(),fx=new Audio();music.preload=fx.preload='none';music.src='melody.mp3';fx.src='chime.mp3'
music.loop=true;music.volume=.3;fx.volume=.45
try{muted=localStorage.queenMuted==='true'}catch{}
function tone(f){
if(muted||!ctx)return
let o=ctx.createOscillator(),a=ctx.createGain(),n=ctx.currentTime;o.frequency.value=f;o.connect(a);a.connect(ctx.destination);a.gain.setValueAtTime(.09,n);a.gain.exponentialRampToValueAtTime(.0001,n+.45);o.start();o.stop(n+.5)}
function reward(){if(!muted){fx.currentTime=0;fx.play().catch(()=>{})}}
function audioStart(){if(muted)return;try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume()}catch{}if(music.paused)music.play().catch(()=>{})}
function toggle(){muted=!muted;try{localStorage.queenMuted=muted}catch{}if(muted){music.pause();fx.pause()}else audioStart();document.querySelector('#sound').textContent=muted?'♫ 关':'♫ 开'}
document.addEventListener('click',e=>{if(e.target.closest('#sound'))return;audioStart();if(e.target.closest('button')&&!e.target.closest('#puzzle'))tone(660)},true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)music.pause();else if(ctx&&!muted)audioStart()})
