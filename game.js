const root=document.querySelector('main'),names={民:'民心',勇:'勇气',谋:'智谋',暗:'暗影'}
let data={history:[],found:[]},notice=''
try{data=JSON.parse(localStorage.tietou2)||data}catch{}
// Keep unlocked endings and rebuild old decision labels from the current script.
data.found=[...new Set(data.found.map(k=>k==='family'?'red':k))]
const renamed={'王后':'史官','母音':'辨音','母亲们':'矿工们','家书':'王冠图纸'}
data.history.forEach((s,i)=>{
 if(s.id==='#family')s.id='#red'
 s.flags=s.flags.map(f=>renamed[f]||f)
 if(!i)return
 const prev=data.history[i-1],opts=story[prev.id][2]
 const found=opts.findIndex(o=>(o[1]===s.id||o[1]==='return')&&(!o[3]||s.flags.includes(o[3]))&&(s.result||!o[2]||o[2]===s.delta))
 s.pick=s.pick??(found<0?opts.findIndex(o=>o[1]===s.id):found)
 s.choice=opts[s.pick]?.[0]||story[s.id]?.[0]||'终章'
})
function save(){try{localStorage.tietou2=JSON.stringify(data)}catch{notice='浏览器未允许存档，请勿关闭页面'}}
const current=()=>data.history[data.history.length-1]
const line=(key,a,b)=>current().flags.includes(key)?a:b
function draw(html){clearInterval(timer);root.innerHTML=html+'<button id="sound" onclick="toggle()">♫ '+(muted?'关':'开')+'</button>';window.scrollTo(0,0)}
const button=(txt,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+txt+'</button>'
const count=()=>data.found.length+' / '+Object.keys(ends).length
function home(){
let cont=current()&&!current().id.startsWith('#')
draw('<div class="hero"></div><div class="home"><div><h1>铁头逆袭记</h1><div class="subtitle">第十三声钟响</div></div><div class="controls">'+button(cont?'继续旅程':'陪铁头出发',cont?'play()':'fresh()','main')+'<nav>'+button('结局图鉴 '+count(),'book()')+'│'+button(cont?'重新开始':'玩法说明',cont?'restart()':'help()')+'│'+button('分享','share()')+'</nav></div></div>')
for(let i=0;i<19;i++){let f=document.createElement('div');f.className='flare';f.style.cssText='top:'+(32+Math.random()*46)+'%;left:'+(3+94*Math.random())+'%;animation-delay:-'+Math.random()*5+'s';root.append(f)}}
function help(){draw('<div class="book"><h2>命运由你书写</h2><p>铁头是个修锅姑娘。她意外来到异世界，要查出是谁把八音盒送到了她的摊位上，打破王钟的循环。你来替她做决定，点选的行动会改变她的能力、人际关系和结局。\n\n民心能召集同伴，勇气能打破困局，智谋能识破机关，暗影能换来危险的力量。\n\n打铁时看准指针，弹琴时记住亮键，解锁时点亮所有太阳。跳过挑战会失去对应奖励。\n\n灰色选项会显示所需条件。进度保存在当前浏览器，回退不影响收集到的结局。</p>'+button('回到首页','home()','main')+'</div>')}
function share(){draw('<div class="book"><h2>邀请好友</h2><p>微信里点右上角「···」转发，或复制下方网址发给好友。每个人都有独立的故事进度。</p><input readonly onclick="this.select()"><p>'+button('复制链接','copyGame(this)','main')+'</p>'+button('返回','home()')+'</div>');root.querySelector('input').value=location.href}
async function copyGame(b){let a=root.querySelector('input');try{await navigator.clipboard.writeText(a.value)}catch{a.select();if(!document.execCommand('copy')){b.textContent='请长按网址复制';return}}b.textContent='已复制'}
function restart(){if(confirm('从头开始会覆盖本次进度，已收集的结局会保留。'))fresh()}
function fresh(){data.history=[{id:'wake',flags:[],民:0,勇:0,谋:0,暗:0,delta:''}];save();play()}
function allowed(req){if(!req)return true;let f=current().flags;if(req==='合奏')return f.includes('回声')&&(f.includes('错音')||f.includes('归乡曲'));if(checks[req])return checks[req].some(a=>f.includes(a));if(req==='星图且未断途')return line('星图',true,false)&&!current().flags.includes('断途');return req.split(' ').every(x=>current()[x[0]]>=Number(x.slice(1)))}
function change(o){let s=current(),n={...s,pick:story[s.id][2].indexOf(o),result:null,id:o[1]==='return'?line('医师','king',line('游行','street','bell')):o[1],choice:o[0],flags:s.flags.slice(),delta:o[2]||''};if(o[3])n.flags.push(o[3]);if(n.id==='stars'&&n.flags.includes('团聚'))n.flags.push('星图');if(o[2])for(let a of o[2].split(' '))n[a[0]]+=Number(a.slice(1));return n}
function choose(i){let o=story[current().id][2][i];if(!allowed(o[4]))return;data.history.push(change(o));let id=current().id;if(id.startsWith('#'))reward();if(id[0]==='#'&&!data.found.includes(id.slice(1)))data.found.push(id.slice(1));save();play()}
function back(){if(data.history.length>1)data.history.pop();save();play()}
function stats(){return '<div class="stats">'+Object.keys(names).map(k=>'<span>'+names[k]+' '+current()[k]+(current().delta.includes(k)?' ↑':'')+'</span>').join('')+'</div>'}
function bar(){return '<div class="bar">'+button('首页','home()')+(data.history.length>1?button('回退一步','back()'):button('玩法','helpIn()'))+'</div>'}
function helpIn(){help();root.querySelector('button').textContent='继续故事';root.querySelector('button').onclick=play}
function play(){
let s=current();if(s.id[0]==='#')return ending(s.id.slice(1))
let [title,body,options]=story[s.id]
let art=' style="'+tile(s.id)+'"'
let task=tasks[s.id]
draw('<div class="scene"'+art+'>'+bar()+'</div><div class="page">'+stats()+'<small>'+notice+'</small><div class="strip"><span>'+part(s.id)+' · '+data.history.length+'</span>'+button(badge(s),'closet()')+'</div><h2>'+title+'</h2><p>'+narrate(body)+'</p>'+(task?'<section id="puzzle"></section>':'')+((task&&!s.result)?'' :'<strong class="ask">铁头接下来该怎么做？</strong>'+options.map(([label,to,delta,mark,req],i)=>{
let ok=allowed(req),tip=!ok?'需要 '+(req==='星图且未断途'?'持有星图，且保留归途':req==='合奏'?'记住八音盒的旋律并弹好七弦琴':(checks[req]?req:req.replace(/[民勇谋暗]/g,k=>names[k]))):delta?delta.replace(/[民勇谋暗]/g,k=>names[k]+' +'):''
return '<button class="option" '+(ok?'onclick="choose('+i+')"':'disabled')+'><em>✦</em><span>'+label+(tip?'<small>'+tip+'</small>':'')+'</span></button>'}).join(''))+'<nav>'+button('旅途印记 · '+s.flags.length,'marks()')+button('结局图鉴 '+count(),'book(true)')+'</nav></div>');if(task)puzzle()}
function marks(){draw('<div class="book"><h2>旅途印记</h2>'+stats()+'<p>'+(current().flags.join(' · ')||'选择你的第一步，写下故事。')+'</p>'+data.history.slice(0,-1).map((s,i)=>'<small>'+story[s.id][0]+' · '+data.history[i+1].choice+'</small>').join('')+'<p>'+button('继续故事','play()','main')+'</p></div>')}
function book(inGame=false){draw('<div class="book"><h2>结局图鉴　'+count()+'</h2>'+Object.keys(ends).map((k,i)=>{let got=data.found.includes(k);return button('<em>0'+(i+1)+'</em><span>'+(got?ends[k][0]:'未解锁')+'<small>'+ends[k][2]+'</small></span>',got?'ending(\''+k+'\',true,'+inGame+')':'','option')}).join('')+button('返回',inGame?'play()':'home()','main')+'</div>')}
function ending(k,review=false,inGame=false){let special=['queen','villain'].includes(k),bonus=review?'':k==='ordinary'?line('驿站','\n老驿站仍然给每位逃亡者留着一碗热汤。',data.history.some(s=>s.id==='town')?'\n阿澈把镇上的第一把新钥匙挂在铁头腰间。':''):k==='queen'?line('弑君','',line('坠落','',line('遗忘','\n加冕礼上，阿澈再次问起她的名字。这次，铁头告诉了他真名。',line('银骑','\n银骑士成了第一位女将军。','')))):''
draw('<div class="end '+(['queen','villain'].includes(k)?'royal':'')+'"><div class="scene" style="'+(special?'background-image:url('+k+'.jpg);background-position:center 32%':tile(k))+'">' +(review?'':bar())+'</div><div class="page"><em>✦　命运终章　'+count()+'　✦</em><h2>'+ends[k][0]+'</h2><p>'+(review?'':finalChoice(k))+ends[k][1]+bonus+'</p>'+(review?button('返回图鉴','book('+inGame+')','main'):stats()+'<p>'+button('再活一次','fresh()','main')+'</p><nav>'+button('结局图鉴','book(true)')+button('分享好友','share()')+'</nav>')+'</div></div>')}
home()
