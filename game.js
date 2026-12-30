const root=document.querySelector('main'),names={金:'金币',技:'经营',民:'民心',权:'权力'}
let data={history:[],found:[]},notice=''
try{data=JSON.parse(localStorage.starport_v1)||data}catch{}
function save(){try{localStorage.starport_v1=JSON.stringify(data)}catch{notice='浏览器未允许存档，请勿关闭页面'}}
const current=()=>data.history[data.history.length-1]
function draw(html){clearInterval(timer);root.innerHTML=html+'<button id="sound" onclick="toggle()">♫ '+(muted?'关':'开')+'</button>';window.scrollTo(0,0)}
const button=(txt,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+txt+'</button>'
const count=()=>data.found.length+' / '+Object.keys(ends).length
function home(){
if(current()&&story[current().id])preload([story[current().id].art])
let cont=current()&&!current().id.startsWith('#')
draw('<div class="hero"></div><div class="home"><div><h1>铁头逆袭记</h1><div class="subtitle">从街头到王座</div></div><div class="controls">'+button(cont?'继续旅程':'陪铁头出发',cont?'play()':'fresh()','main')+'<nav>'+button('结局图鉴 '+count(),'book()')+'│'+button(cont?'重新开始':'玩法说明',cont?'restart()':'help()')+'│'+button('分享','share()')+'</nav></div></div>')
for(let i=0;i<19;i++){let f=document.createElement('div');f.className='flare';f.style.cssText='top:'+(32+Math.random()*46)+'%;left:'+(3+94*Math.random())+'%;animation-delay:-'+Math.random()*5+'s';root.append(f)}}
function help(){draw('<div class="book"><h2>从五枚金币起步</h2><p>替铁头选生意、用人、治理港城。每个选项下方是当次收支，特殊经历会在日后带来新机会。金币不够时不能透支。\n\n参加王选要民心 9、权力 9，以及经营 5 或金币 40。十城中获得六票就能加冕。选择账本可以回看每一步。\n\n打铁、解锁和演奏成功会增加能力并开启额外选项。进度保存在当前浏览器。</p>'+button('回到首页','home()','main')+'</div>')}
function share(){draw('<div class="book"><h2>邀请好友</h2><p>微信里点右上角「···」转发，或复制下方网址发给好友。每个人都有独立的故事进度。</p><input readonly onclick="this.select()"><p>'+button('复制链接','copyGame(this)','main')+'</p>'+button('返回','home()')+'</div>');root.querySelector('input').value=location.href}
async function copyGame(b){let a=root.querySelector('input');try{await navigator.clipboard.writeText(a.value)}catch{a.select();if(!document.execCommand('copy')){b.textContent='请长按网址复制';return}}b.textContent='已复制'}
function restart(){if(confirm('从头开始会覆盖本次进度，已收集的结局会保留。'))fresh()}
function fresh(){data.history=[{id:'market',flags:[],金:5,民:0,技:0,权:0,delta:''}];save();play()}
function back(){if(data.history.length>1)data.history.pop();save();play()}
function bar(){return '<div class="bar">'+button('首页','home()')+(data.history.length>1?button('回退一步','back()'):button('玩法','helpIn()'))+'</div>'}
function helpIn(){help();root.querySelector('button').textContent='继续故事';root.querySelector('button').onclick=play}
function has(s,key){return key.split('/').some(f=>s.flags.includes(f))}
function votes(s){
 let trade=+(s.技>=7||s.金>=55)+ +(s.技>=10||has(s,'工坊展/货仓/合同'))
 let people=+(s.民>=14)+ +(s.民>=20||has(s,'走访/集市/公平'))
 let guard=+(s.权>=15)+ +(s.权>=21||has(s,'联防/巡边'))
 let deal=has(s,'黑契')?2:0
 let loss=has(s,'清账')?0:['私吞','粮商','薄铁','金主'].filter(f=>has(s,f)).length
 let total=Math.max(0,2+trade+people+guard+deal-loss)
 return {total,reason:'基本票 2 · 商城 '+trade+' · 集市 '+people+' · 边城 '+guard+(deal?' · 对手转票 2':'')+(loss?' · 失信扣 '+loss:'')}
}
function missing(s,o){
 let need=[]
 for(let r of (o.need||'').split(' ').filter(Boolean)){
 if(r==='商会'){if(s.技<5&&s.金<40)need.push('经营5或金币40')}
 else if(r==='胜选'){if(votes(s).total<6)need.push('至少6票')}
 else if(r==='黑契'){if(!has(s,'黑契/兼并/独运/高租/金主'))need.push('权贵支持')}
 else if(names[r[0]]&&/^\d+$/.test(r.slice(1))){if(s[r[0]]<+r.slice(1))need.push(names[r[0]]+r.slice(1))}
 else if(!has(s,r))need.push(r.replaceAll('/','或'))
 }
 let cost=-(Number(o.delta?.match(/金(-\d+)/)?.[1]||0))
 if(cost>s.金)need.push('金币'+cost)
 return need
}
function details(d){return (d||'').split(' ').filter(Boolean).map(a=>names[a[0]]+(a[1]==='-'?'':'+')+a.slice(1)).join('　')}
function apply(s,d){for(let a of (d||'').split(' ').filter(Boolean))s[a[0]]+=Number(a.slice(1))}
function follow(s,prev){
 const events={
 shop:[['面包坊','面包师拿着新店的第一张订单来了。','金4'],['骑士团','骑士团续订了马具。','金6'],['旧料','旧料里挑出的铜片省下了一笔装修钱。','金3']],
 cart:[['鲁克合同','按合同，第一车货得让鲁克先挑。','金5'],['独资','独资店的利润全归铁头。','金7'],['合伙','阿澈替店里谈下了运费折扣。','金4'],['老客','老客带来了新订单。','金6']],
 invite:[['薄铁','薄锅烧穿了，铁头赔了钱，名声也受了损。','金-8 民-2'],['口碑','老顾客主动写了推荐信。','民2'],['账房','账房追回多收的仓租。','金8'],['互查','伙计们查清两笔差价。','金4'],['总账','阿澈追回旧账，店里多了周转钱。','金10'],['图纸','图纸分成到账。','金8'],['学徒','小满已经能独当一面了。','金6'],['新马镫','骑士团照着旧尺寸又订了一批货。','金7'],['发夹','舞娘们请铁头再做一批发夹。','金4'],['轻锅','商队的追加订单到账。','金6'],['剧团','剧团老板介绍了两位理事。','权2']],
 guild:[['人情债','鲁克敲了敲那张承诺书，等她表态。',''],['批发','鲁克拿出铁头当初签的第一份批发单，替她介绍了两位老客户。','权1']],
 vote:[['连锁','两家店都交来了分红。','金14'],['礼器','定制礼器的尾款也到了。','金18'],['工匠票','工坊的伙伴愿意借出人手。','民2'],['夜市','夜市摊主愿意捐出手推车。','民1'],['分工','大订单的管理费又结了一笔。','金8']],
 tax:[['平价粮','当年领过平价粮的人来为她联名。','民2'],['路款','新路让三座邻城加入了港城商路。','权2'],['粮商','当年粮价飞涨，街坊至今还记得。','民-2']],
 public:[['周转金','六家店都还了借款。','金15'],['夜市','夜市摊主为她拉来了新支持。','民2'],['龙盟','巨龙守住商路，守备队腾出了人手。','权2'],['深港','第一笔海外订单给铁铺带来了分红。','金20']]
 }
 let arr=events[s.id]||[]
 if(prev.id==='guild'&&has(s,'人情债')&&s.id==='rent')arr=[['人情债','铁头没有替鲁克投票，他撤回了两张订单。','金-6 权-1']]
 for(const [f,t,d] of arr)if(has(s,f)){
 let adjusted=d.replace(/金-(\d+)/,(_,a)=>'金-'+Math.min(s.金,+a))
 apply(s,adjusted);s.extra.push(t+' '+details(adjusted))
 }
}
function change(s,o){
 let n={...s,id:o.to,choice:o.label,after:o.after||'',delta:o.delta||'',result:null,bonus:'',extra:[],flags:[...s.flags]}
 apply(n,o.delta);if(o.flag)n.flags.push(o.flag);follow(n,s);return n
}
function choose(i){
 let s=current(),o=story[s.id]?.options[i]
 if(!o||missing(s,o).length||tasks[s.id]&&!s.result)return
 let n=change(s,o);data.history.push(n)
 if(n.id.startsWith('#')){reward();if(!data.found.includes(n.id.slice(1)))data.found.push(n.id.slice(1))}
 save();play()
}
function stats(){let s=current();return '<div class="stats">'+Object.keys(names).map(k=>'<span>'+names[k]+' <b>'+s[k]+'</b></span>').join('')+'</div>'}
function preload(ids){
 const batch=[...new Set(ids)]
 for(const id of batch){let im=new Image();im.fetchPriority='low';im.src='img/'+id+'.webp'}
}
function play(){
 let s=current();if(s.id.startsWith('#'))return ending(s.id.slice(1))
 let node=story[s.id],task=tasks[s.id],show=!task||s.result
 let tally=votes(s)
 let prompt=s.id==='market'?'目标 · 自租20金币，合伙10金币':s.id==='tax'?'下一步 · 取得三方提名':s.id==='backing'?'提名门槛 · 民心9、权力9，经营5或金币40':s.id==='crown'?'得票 '+tally.total+' / 10　·　6 票当选<br>'+tally.reason:s.id==='pledge'?'目前预计 '+tally.total+' 票 · 还可争取支持':goals[node.rank]
 let body=[s.after,...(s.extra||[]),node.body].filter(Boolean).join('\n')
 let choices=node.options.map((o,i)=>{
 let need=missing(s,o),label=need.length?'还需要 '+need.join('、'):details(o.delta)
 if(!need.length&&s.id==='pledge')label+='　预计 '+votes(change(s,o)).total+' 票'
 return '<button class="option" '+(need.length?'disabled':'onclick="choose('+i+')"')+'><em>✦</em><span>'+o.label+(label?'<small>'+label+'</small>':'')+'</span></button>'
 }).join('')
 draw('<div class="scene" style="'+tile(node.art)+'">'+bar()+'</div><div class="page">'+stats()+'<div class="strip"><b>'+ranks[node.rank]+' · '+data.history.length+'</b>'+button(badge(s),'closet()')+'</div><h2>'+node.title+'</h2><small class="target">'+prompt+'</small><p>'+body+'</p>'+(task?'<section id="puzzle"></section>':'')+(show?'<strong class="ask">铁头接下来该怎么做？</strong>'+choices:'')+'<nav>'+button('经营账本','marks()')+button('结局图鉴 '+count(),'book(true)')+'</nav><small>'+notice+'</small></div>')
 if(task)puzzle()
 setTimeout(()=>{if(s===current()&&root.querySelector('.scene'))preload(node.options.filter(o=>!missing(s,o).length).map(o=>story[o.to]?.art??ends[o.to.slice(1)][3]))},350)
}
function marks(){draw('<div class="book"><h2>经营账本</h2>'+stats()+'<p>开局本钱 · 5 金币</p>'+data.history.map((s,i)=>'<div class="entry"><b>'+(i+1)+' · '+story[s.id].title+'</b><small>'+(s.choice||'城门口摆摊')+'　'+details(s.delta)+'</small>'+s.extra?.join('<br>')+(s.bonus?'挑战奖励 '+details(s.bonus):'')+'<small>余额 '+s.金+' 金币</small></div>').join('')+'<p>'+button('继续故事','play()','main')+'</p></div>')}
function book(inGame=false){draw('<div class="book"><h2>结局图鉴　'+count()+'</h2>'+Object.keys(ends).map((k,i)=>{let got=data.found.includes(k);return button('<em>0'+(i+1)+'</em><span>'+(got?ends[k][0]:'未解锁')+'<small>'+ends[k][2]+'</small></span>',got?'ending(\''+k+'\',true,'+inGame+')':'','option')}).join('')+button('返回',inGame?'play()':'home()','main')+'</div>')}
function ending(k,review=false,inGame=false){
 let [title,text,hint,art]=ends[k]
 draw('<div class="end '+(typeof art==='string'?'royal':'')+'"><div class="scene" style="'+tile(art)+'">'+(review?'':bar())+'</div><div class="page"><em>✦　命运终章　'+count()+'　✦</em><h2>'+title+'</h2><p>'+text+'</p>'+(review?button('返回图鉴','book('+inGame+')','main'):stats()+'<p>'+button('重新出发','fresh()','main')+'</p><nav>'+button('结局图鉴','book(true)')+button('分享好友','share()')+'</nav>')+'</div></div>')}
home()
