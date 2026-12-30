const atlas='wake river crypt duel rest1 plague town mill shade letter king street bell rest2 trial witness escape dark truth core council throne library tavern box garden ball forge docks ship sea light market cat cart camp eclipse maze dragon fire ward stars harp prison gate ordinary republic hero keeper home sacrifice red black white'.split(' ')
story.rest1[2]=training('forge')
story.rest2[2]=training('eclipse')
for(const o of story.letter[2]){o[1]='library'}
story.truth[2][1][1]='gate'
Object.assign(story,{
forge:['一把不肯冷的铁','开春第一单生意，是个瞎眼船长送来的船锚。他把半袋盐倒在案板上，算作定金。\n“我儿子在海上失踪了。昨晚有人拿他的嗓子在井底唱歌。”\n你把船锚烧红，铁里竟浮出一张小男孩的脸。他在拼命摇头。',[
['把铁打成音叉，听听他的声音','docks','谋1','听潮'],['锻出一柄能斩断咒术的短刀','docks','勇1','潮刃','炉火纯青'],['留下那袋盐，分给街坊','docks','民1','盐袋']]],
docks:['开往明天的船','码头贴着两份出航表。一份写着今天，一份写着明天沉船的死者名单。你在末尾找到了自己的外号，旁边还画了颗歪歪扭扭的星。\n阿澈一把扯下名单，塞进袖子。“我的字。我没写过这个。”',[
['和阿澈上船，亲眼看看明天','ship','勇1','乘风'],['沿着运盐的车辙去灯塔','light','谋1','陆路'],['潜入黑市，找写名单的人','market','暗1','暗访']]],
ship:['暴风眼里的童谣',()=>line('听潮','音叉在你口袋里轻震，唱出男孩没唱完的半首歌。','船长靠在桅杆旁，一遍遍哼着一首走调的童谣。')+'\n巨浪掀开甲板，下面没有船舱，只有一座沉入海底的教堂。铜钟内侧扒着一个孩子。\n“别叫我的名字！它会顺着声音爬上来！”',[
['咬住潜水管，跳进海里','sea','勇1'],['敲响音叉，引开钟里的东西','sea','谋1','引潮','听潮'],['先把船员送到灯塔','light','民1','救船']]],
sea:['鱼群替人保管秘密',()=>line('引潮','银鱼都追着音叉去了。男孩跌进你怀里，指了指脚边。','银鱼挤进潜水管，用你的声音向岸上求救。男孩捂住管口，指向脚边。')+'\n石板上有道熟悉的划痕。你学打铁那年，曾把这颗星刻在送给妈妈的饭盒底下。\n男孩怕得发抖。他说，上一个来找星星的人已经在这儿等了你二十年。',[
['带男孩上浮，再来寻找线索','light','民1','水手'],['用潮刃斩开石板，取出饭盒','light','勇1','饭盒','潮刃'],['留下一段童年，换男孩和饭盒','light','暗1','饭盒与水手']]],
light:['灯塔守夜人',()=>line('救船','幸存的船员挤在灯塔下，把最后一盏煤油灯传给你。',line('陆路','盐车每到一个岔口就少一只轮子，最后竟悬空滑进灯塔。','灯塔的光束从不往海上照。它直勾勾地照着王宫。'))+'\n守塔人递来一页值班簿。二十年前最后一行，是妈妈的笔迹。\n“女儿，若你也来了，找那只缺了左耳的猫。千万别让祭司学会你的歌。”',[
['把光转向大海，给夜航船引路','market','民1','灯火'],['摘下镜片，藏进衣领','market','谋1','棱镜']]],
market:['用昨天付账','夜市里，老兵用初吻换了半斤牛肉，小贩用一场葬礼买走了一对耳环。你翻遍口袋，只有一张今早吃剩的葱油饼。\n一只缺耳黑猫跳上摊子，叼起一只金色铃铛就跑。摊主尖叫：“抓住它！那是王储的心跳！”',[
['举着葱油饼追上屋顶','cat','勇1'],['钻进摊主藏货的马车','cart','谋1'],['用棱镜找出铃铛的主人','cat','谋1','识破','棱镜']]],
cat:['猫只说一次人话',()=>line('识破','棱镜里，铃铛连着王宫里一张空荡荡的婴儿床。','你把最后一口饼放到瓦片上。猫吃完，郑重地舔了舔爪子。')+'\n“你妈让我告诉你，王储每说一句真话就会少一年寿命。”\n你愣住了。阿澈上次说的那句真话是什么？好像是：等回了家，我还想吃你做的饭。',[
['收起铃铛，今后只问他是非题','camp','民1','心铃'],['请猫把铃铛送去王宫，做个假象','cart','谋1','猫使']]],
cart:['马车里有两个阿澈','一个阿澈蜷在地毯下，手指冻得发青。另一个坐在车辕上，挥着鞭子哼歌。两个人都朝你眨了眨左眼。\n你突然记起，桥洞里的那位从来不会唱歌。',[
['拉着地毯下的人跳车','camp','勇1','替身'],['跟唱一段，看车夫有什么反应','camp','暗1','学舌鸟']]],
camp:['把火吹灭前',()=>line('心铃','阿澈对着铃铛写下一张纸条：“以后想听什么，我写给你看。”',line('学舌鸟','唱歌的人散成一地黑羽。真的阿澈把一根别进了你的发间。','地毯下的阿澈醒了，在你掌心画了一只缺耳猫。'))+'\n篝火快灭时，你们约好，等这件事结束，一起开一家凌晨也能吃到热饭的小店。\n回城的路上，第一场银色的雨落进了井里。',[
['留一枚铜币，当开店的本钱','plague','民1','铜币'],['记下雨落下的方向','plague','谋1','雨迹']]],
library:['从书里掉出来的春天','离葬礼只剩六小时。进宫得穿过一间昼夜颠倒的图书馆。你翻开《王室谱系》，满屋子竟飘起三月的桃花。\n书里的小王子在窗边哭泣。有人拿针线把他的影子缝成了一只鸟。缝线的女人，戴着和你一样的星星发夹。',[
['去酒馆找当年的宫廷裁缝','tavern','民1'],['找出书脊里咔嗒作响的机关','box','谋1'],['把学舌鸟的羽毛放回书里','garden','暗1','鸟语','学舌鸟']]],
tavern:['一场输不起的赌局','老裁缝的左手缺了三根指头。他拿出两枚骰子，六面全是一个点。\n“你娘赢走了王储的影子，输掉了回家的路。赌不赌？猜我手里还有几颗？”\n桌上的酒杯映出他的掌心。空空如也。',[
['猜零。他把骰子藏进了袖口','box','谋1','裁缝的针'],['用开店的铜币赎回赌债','garden','民1','春契','铜币'],['掀了桌子，带他去见债主','box','勇1','欠条']]],
box:['八音盒里的求救声',()=>line('饭盒','你从海底捞起的饭盒，正好装得下眼前的小小八音盒。',line('饭盒与水手','男孩送回的饭盒里，一只八音盒自己响了起来。','发条转动，木偶小女孩提着裙摆，一圈一圈跳起舞。'))+'\n你听见妈妈在哼歌。小时候每逢停电，她就一边敲着锅沿，一边把这段旋律教给你。最后三个音，她永远唱错。',[
['把真正的旋律记在手心','garden','谋1','归乡曲','旋律复原'],['故意错三个音，和妈妈一样','garden','民1','错音']]],
garden:['没见过春天的公主',()=>line('春契','契约遇雪化成一场暖雨，冻了十年的花苞同时绽放。','玻璃花房里下着雪。玫瑰花心藏着一张张熟睡的脸。')+'\n赤脚的女孩坐在枝头。“我是第一位新娘，也是阿澈的姐姐。当年你妈妈把我们从钟里偷出来，自己却留在了里面。”\n她把一张面具扣在你脸上。远处乐队开始调音。',[
['许诺带她去看真正的春天','ball','民1','春约'],['向她讨一支能剪断影线的玫瑰','ball','暗1','剪影花']]],
ball:['与仇人跳完一支舞',()=>line('医师','你把药箱寄放在舞池门口。',line('游行','窗外传来抬棺队伍的脚步声。','通往钟楼的门就在乐队身后。'))+'\n祭司向你伸手。转到第三圈，他低声说：“你妈妈没死。把阿澈交给我，我让你们见面。”\n镜墙里，他根本没有嘴。声音来自你头顶的星星发夹。',[
['假装答应，偷走他袖中的钥匙','return','谋1','金钥匙'],['用舞步踩碎他的影子','return','勇1','舞痕'],['把花别在他的领口','return','暗1','断线','剪影花']]],
eclipse:['太阳少了一口','第七天，城里所有影子都朝一个方向倒去。天上的黑圆越长越大，一条龙的尾巴从太阳背后垂下来。\n你看见失踪的市民被锁在影子里。再过一炷香，最后一点光也要熄灭了。',[
['跟着影子进镜宫','maze','谋1'],['爬上城墙，顺着龙尾往上走','dragon','勇1'],['打开宫门，先救地牢里的人','prison','民1','开锁','金钥匙']]],
maze:['说谎的镜子','三面镜子同时亮起来。第一面里，你在夜市修锅。第二面里，你坐在王座上。第三面里，妈妈正把星星发夹从你头上取下来。\n她隔着玻璃说：“铁头，妈忘了回家的路。你还记得咱家门口有几级台阶吗？”',[
['说没有台阶，咱家是流动摊位','dragon','谋1','识镜'],['让她先唱完那首曲子','prison','民1','母音','归乡曲'],['砸穿她身后的镜面','prison','勇1']]],
dragon:['一头怕黑的龙','巨龙蜷在日轮边缘，紧紧抱住一枚开裂的蛋。它一松爪，蛋里就漏出黑烟。\n“祭司说，我每吃掉一个人的影子，宝宝就多活一天。”\n蛋里传出一个女孩的抽泣声。你认得她，她在玻璃花房里等春天。',[
['兑现承诺，抱着蛋跃下云层','fire','民1','龙友','春约'],['用自己的影子补上裂缝','fire','暗1','无影'],['请龙载我飞进地牢','prison','勇1','龙鳞']]],
prison:['锁在墙上的太阳',()=>line('开锁','金钥匙转动，牢门应声而开。','墙的另一侧有很多人在挠石头，指甲缝里全是金粉。')+'\n真正的太阳被铁链钉在墙上。你举起锤子，铁链里却传来熟悉的哭声。每一节锁链，都是一名拒绝献祭的母亲。',[
['从锁眼拆开，逐一唤醒她们','ward','民1','母亲们','解锁者'],['扛着整根铁链跑出去','fire','勇1','背日'],['留下影子，让太阳先走','ward','暗1','无影']]],
fire:['天上落下火种',()=>line('龙友','蛋壳裂开，公主骑着一头巴掌大的龙冲你挥手。',line('背日','背后的太阳越来越烫，你的脚印烧穿了石板。','一缕金光穿透日蚀。'))+'\n城里却着了火。救火车卡在桥上，一边是存放身份证明的档案馆，另一边是收容病人的旧教堂。',[
['推车去教堂，抢救伤员','ward','民1','救火'],['赶往档案馆，抢出户籍','ward','谋1','原册'],['请幼龙吞掉火焰','ward','勇1','双全','龙友']]],
ward:['今夜请喊我的名字',()=>line('母亲们','获救的母亲们摆开几十张长桌，自发做起了护士。',line('双全','幼龙打了个饱嗝。人和档案都保住了，教堂屋顶却被熏得漆黑。','临时病房里挤满了丢失影子的人。'))+'\n护士递来一张空白病历。“他忘了名字，只肯抓着这个。”\n是你亲手打的船锚碎片。那位瞎眼船长，直到此刻还在等儿子。',[
['让父子隔着帘子合唱童谣','stars','民1','团聚','找回水手'],['翻开户籍，念出他的全名','stars','谋1','团聚','持有原册'],['握住他的手，陪他等到天亮','stars','勇1','陪伴']]],
stars:['星光照不到的地方',()=>line('团聚','船长终于叫出了儿子的名字。他送你一张用盐画成的星图。','阿澈在屋顶上铺了一条旧毯子，给你留了一半位置。')+'\n你发现天上每少一颗星，城里就有一盏灯熄灭。阿澈指着最暗的那颗，在纸上写：“那是我。今晚过后，不管我做什么，都请你恨我。”\n你问为什么。他没写。',[
['把心铃系在他的手腕上','harp','民1','铃约','心铃'],['折好纸条，装在贴身口袋里','harp','谋1','纸条'],['把最后一瓶药塞给他','harp','勇1','留药','持有解药']]],
harp:['黎明前的独奏','钟楼上的七弦琴自己响了。琴弦每震动一次，阿澈就往审判庭走近一步。你认出了祭司控制影子的节奏。\n琴弦背后，藏着一行极小的字：“孩子，如果还记得我们停电的那些夜晚，就替妈妈弹完这首歌。”',[
['让琴声替我把话带给妈妈','trial','谋1','回声','琴师'],['割断最后一根弦，藏进袖子','trial','勇1','弦刃']]],
gate:['第零扇门',()=>line('回声','你弹出的最后一个音还在星空里回荡。一只温暖的手从门缝里握住了你。','星空中漂浮着无数扇门。最小的一扇贴着张油乎乎的菜单。')+'\n妈妈穿着二十年前的围裙站在门里，手里端着一碗早就凉透的面。她只说了一句：“我想再看你吃一口。”\n你低下头，看见碗底倒映着整座王都。',[
['用她教你的错音，打开两界的门','#family','','','重逢'],['拉着她去见那一千个自己','core','民1','相认'],['把加冕的邀请函留在桌上','council','谋1','家书']]]
})
ends.family=['两界小饭馆','妈妈把门安在两家店铺中间。白天，你们在王都卖葱油饼。夜里，夜市的客人也能吃到龙焰烤红薯。\n阿澈成了跑堂的。他第一次不用付出寿命就说出了真话：“你们家的面，真的有点咸。”','复原或记住妈妈的错音，弹好七弦琴，去寻找第零扇门。']
const checks={炉火纯青:['炉火纯青'],听潮:['听潮'],潮刃:['潮刃'],棱镜:['棱镜'],学舌鸟:['学舌鸟'],铜币:['铜币'],旋律复原:['旋律复原'],剪影花:['剪影花'],金钥匙:['金钥匙'],归乡曲:['归乡曲'],春约:['春约'],解锁者:['解锁者'],龙友:['龙友'],找回水手:['水手','饭盒与水手'],持有原册:['原册'],心铃:['心铃'],持有解药:['解药','双救'],琴师:['琴师']}
const outfits=['绯红斗篷','翠羽旅装','苍蓝礼甲','琥珀工装','紫藤星袍']
function tile(id){
let n=atlas.indexOf(id),i=n%3,j=Math.floor(n%9/3)
return 'background-image:url(art'+Math.floor(n/9)+'.jpg);background-size:312% 312%;background-position:'+[1.1,50,98.9][i]+'% '+[1.1,50,98.9][j]+'%'
}
function chapter(id){return Math.floor(atlas.indexOf(id)/9)}
function wear(i){current().wear=i;save();play()}
function badge(s){let i=s.wear??chapter(s.id);return '<span class="badge" style="'+tile(atlas[[0,9,26,27,41][i]])+'"></span>'+outfits[i]+' · 衣橱'}
function closet(){
let unlocked=new Set(data.history.map(x=>chapter(x.id)))
draw('<div class="book"><h2>铁头的衣橱</h2><p>每到新的旅程，铁头会自动换装。<br>点开服装可更换头像，场景保留剧情造型。</p>'+[0,3,1,2,4].map(i=>'<button class="look" '+(unlocked.has(i)?'onclick="portrait('+i+')"':'disabled')+' style="'+(unlocked.has(i)?tile(atlas[[0,9,26,27,41][i]]):'')+'"><b>'+outfits[i]+(unlocked.has(i)?'':' · 未解锁')+'</b></button>').join('')+button('回到故事','play()','main')+'</div>')
}
function portrait(i){let key=atlas[[0,9,26,27,41][i]];draw('<div class="book"><h2>'+outfits[i]+'</h2><div class="picture" style="'+tile(key)+'"></div><p>'+button('佩戴头像','wear('+i+')','main')+button('随剧情换装','wear(null)')+button('返回衣橱','closet()')+'</p></div>')}
const tasks={forge:'炉火纯青',box:'旋律复原',prison:'解锁者',harp:'琴师'}
let timer,pattern=[],step,turns,lamps,busy
function puzzle(){
clearInterval(timer)
let s=current(),id=s.id
let panel=document.querySelector('#puzzle')
if(!panel)return
if(s.result){panel.innerHTML=s.result==='pass'?'✦ '+tasks[id]+' · '+(id==='forge'?'勇气':id==='harp'?'民心':'智谋')+' +1':'已跳过挑战';return}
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
if(pass){s.flags.push(tasks[s.id]);let k=s.id==='forge'?'勇':s.id==='harp'?'民':'谋';s[k]++;s.delta=k+'1';reward()}save();let top=scrollY;play();window.scrollTo(0,top)}
let ctx,muted=false
const music=new Audio('theme.mp3'),fx=new Audio('chime.mp3')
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
