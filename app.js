
const questions = [
 {q:"比分 8:8。对方回了一个不到位的半场高球，但你的击球位置并不是特别舒服。你最自然的选择是：",
  o:[["A","点杀/压落点，先保持下压","P"],["B","拉到底线，重新组织下一拍","R"],["C","直接进攻，机会已经够好了","F"],["D","看她此时的站位和启动方向，再决定线路","A"]]},
 {q:"你在网前抢到一个比较舒服的高点，对方正在向前移动。",
  o:[["A","推她后场，攻击移动反方向","P"],["B","再放一个，我有把握继续控制网前","R"],["C","做出放网准备，看她启动以后再改变线路","A"],["D","能扑就扑，尽量直接解决","F"]]},
 {q:"你连续杀了两拍，对方都防回来了，而且第二拍防守质量已经明显下降。",
  o:[["A","根据她前两拍的防守线路，准备抓下一拍","A"],["B","继续进攻，已经压住了就不给她喘息机会","F"],["C","突然吊一拍，把她重新拉开","R"],["D","不追求一拍打死，继续点杀/压落点","P"]]},
 {q:"对手进攻很强，现在正在连续压你。",
  o:[["A","先把每一拍防回去，我不介意多打一会儿","R"],["B","一边防，一边观察她连续进攻最习惯的线路","A"],["C","找到机会直接反抽，把主动权抢回来","F"],["D","先顶住，但她质量一掉马上反攻","P"]]},
 {q:"比赛打了一会儿，你发现对方反手后场明显比较弱。",
  o:[["A","主要压这个区域，不断给她压力","P"],["B","先拉开其他位置，等合适的时候突然压过去","R"],["C","不仅打这个区域，还观察她被压以后习惯回什么","A"],["D","弱点这么明显，那就狠狠干这里","F"]]},
 {q:"19:19。你拿到一个主动高点，可以进攻，但不是绝对机会。",
  o:[["A","看她之前在类似情况下的防守习惯再决定","A"],["B","杀。关键分出现机会就应该抓","F"],["C","点杀/压落点，进攻但不给自己太大风险","P"],["D","再组织一拍，争取更确定的机会","R"]]},
 {q:"下面哪一种得分，会让你觉得最爽？",
  o:[["A","把对方前后左右调动很多拍，最后她自己出错","R"],["B","我提前知道她会回哪里，她一出球我已经在那里","A"],["C","连续压迫几拍，最后抓到机会扑死","P"],["D","一个漂亮的进攻直接结束","F"]]},
 {q:"你推了一个非常高质量的后场球，对方已经明显被动。",
  o:[["A","根据她的身体状态，提前一点准备最可能出现的回球","A"],["B","等她处理回来，我再继续调动","R"],["C","准备直接攻击她接下来的弱回球","F"],["D","马上衔接下一拍，继续保持压迫","P"]]},
 {q:"一个回合已经打了二十多拍，双方都开始有些累。",
  o:[["A","很好，我不介意继续磨","R"],["B","找机会主动结束这一分","F"],["C","继续保持压力，但只在合适的时候突然提速","P"],["D","注意她长回合以后有没有开始出现固定习惯","A"]]},
 {q:"你发现对方移动速度明显比你快。",
  o:[["A","用重复落点、节奏变化破坏她的启动","A"],["B","拉开四方，我想看看她能不能一直保持这个速度","R"],["C","压缩她处理球的空间，不让她充分发挥速度","P"],["D","提高自己的进攻速度，不让她舒服移动","F"]]},
 {q:"对方连续三次在类似局面下，都回了同一条线路。",
  o:[["A","我还是按自己的稳定球路打，不急着赌第四次","R"],["B","我会提前准备，但保持其他方向的启动能力","P"],["C","第四次我直接去抓这个线路","F"],["D","我甚至会主动制造一次类似局面，看她是不是还这么回","A"]]},
 {q:"如果现在可以瞬间给你增加一种能力，你最想要：",
  o:[["A","总能比对手早半拍判断下一球","A"],["B","更强的一拍终结能力","F"],["C","怎么都打不死的稳定性","R"],["D","更强的连续进攻和压迫能力","P"]]}
];

const types = {
 "AF": {name:"猎手",icon:"🎯",tag:"终结 × 预判",quote:"我不是在等机会。我在等我设计出来的机会。",
 path:"制造局面 → 预测回球 → 提前到位 → 终结",
 advantage:"你习惯观察对手的站位与回球规律，并把信息转化成进攻窗口。你真正危险的地方，是机会出现时通常敢于兑现。",
 blind:"过度相信自己的判断。预判不是知道答案，而是缩小答案的范围。"},
 "AP": {name:"棋手",icon:"♟️",tag:"压迫 × 预判",quote:"这一拍不是目的，是布局。",
 path:"建立主动 → 限制线路 → 预测回球 → 连续施压",
 advantage:"你倾向把一个回合看成连续事件。你会用上一拍压缩对方下一拍的选择空间，并通过连续压力让局面越来越可预测。",
 blind:"设计成功以后，可能忘记兑现。机会已经来了，你有时还在制造机会。"},
 "AR": {name:"操盘手",icon:"🎛️",tag:"耐受 × 预判",quote:"我不急。每多打一拍，我就多知道你一点。",
 path:"交换 → 观察 → 建模 → 调动 → 制造优势",
 advantage:"你愿意通过回合收集信息。比赛越往后，你越可能找到对手的线路、节奏和处理习惯。",
 blind:"过度组织。你有时需要的不是更聪明的下一拍，而是把已经出现的机会打下去。"},
 "FP": {name:"轰炸机",icon:"💥",tag:"终结 × 压迫",quote:"主动权拿到了，就别还回去。",
 path:"抢主动 → 提速 → 连续进攻 → 终结",
 advantage:"你对主动权非常敏感。一旦取得优势，你倾向持续施压，不喜欢让比赛重新回到五五开。",
 blind:"过早兑现。你可能把“我现在占优”误判成“这一拍必须打死”。"},
 "PR": {name:"绞杀者",icon:"🐍",tag:"压迫 × 耐受",quote:"第一拍回来了？没关系。继续。",
 path:"保持压力 → 接受交换 → 等待质量下降 → 收网",
 advantage:"你不一定追求最漂亮的一拍，但很擅长让对手持续处于不舒服的处理状态。",
 blind:"维持优势很强，但有时缺少突然把优势放大的那一下。你需要的是变速。"},
 "FR": {name:"反击者",icon:"⚔️",tag:"终结 × 耐受",quote:"我可以等。但机会来了，就是我的。",
 path:"稳定 → 防守 → 等待质量下降 → 突然反击",
 advantage:"你不害怕被动和长回合，同时保留了机会出现后的终结欲。攻守切换是你的天然武器。",
 blind:"太依赖别人给机会。下一阶段要从等待机会，升级到主动制造机会。"}
};

const dimNames={F:"终结倾向",P:"压迫倾向",R:"回合耐受",A:"预判控制"};
const dimEmoji={F:"🔥",P:"⚡",R:"🛡️",A:"🧠"};
let current=0, answers=Array(12).fill(null), lastResult=null;

function show(id){
 document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));
 document.getElementById(id).classList.add("active");
 window.scrollTo({top:0,behavior:"smooth"});
}
document.getElementById("startBtn").onclick=()=>show("intro");
document.getElementById("goBtn").onclick=()=>{show("quiz");renderQuestion()};
document.getElementById("backBtn").onclick=()=>{if(current>0){current--;renderQuestion()}};

function renderQuestion(){
 const x=questions[current];
 document.getElementById("progressText").textContent=String(current+1).padStart(2,"0")+" / 12";
 document.getElementById("progressBar").style.width=((current+1)/12*100)+"%";
 const box=document.getElementById("questionBox");
 box.innerHTML=`<div class="question">${x.q}</div>`+x.o.map((o,i)=>
 `<button class="option ${answers[current]===i?"selected":""}" data-i="${i}">
   <span class="letter">${o[0]}</span>${o[1]}
 </button>`).join("");
 box.querySelectorAll(".option").forEach(btn=>btn.onclick=()=>{
   answers[current]=+btn.dataset.i;
   if(current<11){current++;setTimeout(renderQuestion,120)}
   else setTimeout(calculate,120);
 });
}

function calculate(){
 const raw={F:0,P:0,R:0,A:0};
 answers.forEach((idx,qi)=> raw[questions[qi].o[idx][2]]+=2);
 // Convert 0..24 to a friendly 30..95 display range. Relative ranking remains unchanged.
 const scores={};
 Object.keys(raw).forEach(k=>scores[k]=Math.round(30+(raw[k]/24)*65));
 const sorted=Object.entries(raw).sort((a,b)=>b[1]-a[1] || ["A","P","R","F"].indexOf(a[0])-["A","P","R","F"].indexOf(b[0]));
 const pair=[sorted[0][0],sorted[1][0]].sort().join("");
 const type=types[pair] || types["AP"];
 lastResult={raw,scores,sorted,type,answers:[...answers]};
 localStorage.setItem("matchmindResult",JSON.stringify(lastResult));
 renderResult();
 show("result");
}

function renderResult(){
 const {scores,type}=lastResult;
 document.getElementById("resultHeader").innerHTML=`
   <div class="result-name">${type.icon} ${type.name}</div>
   <div class="result-tag">${type.tag}</div>
   <div class="result-quote">“${type.quote}”</div>`;
 document.getElementById("scoreBars").innerHTML=["F","P","R","A"].map(k=>`
   <div class="score-row"><span>${dimEmoji[k]} ${dimNames[k]}</span>
   <div class="bar"><i style="width:${scores[k]}%"></i></div><b>${scores[k]}</b></div>`).join("");
 document.getElementById("freeReport").innerHTML=`
   <div class="report-card"><h3>你的默认赢球路径</h3><p class="path">${type.path}</p></div>
   <div class="report-card"><h3>你的核心优势</h3><p>${type.advantage}</p></div>
   <div class="report-card"><h3>你的决策盲区</h3><p>${type.blind}</p></div>`;
 drawRadar(document.getElementById("radar"),scores);
 document.getElementById("premium").classList.add("hidden");
}

function drawRadar(canvas,scores){
 const ctx=canvas.getContext("2d"), W=canvas.width,H=canvas.height,cx=W/2,cy=H/2,R=210;
 ctx.clearRect(0,0,W,H);
 const keys=["F","P","R","A"], labels=["终结","压迫","耐受","预判"];
 const pts=(radius)=>keys.map((_,i)=>{
   const a=-Math.PI/2+i*Math.PI/2; return [cx+Math.cos(a)*radius,cy+Math.sin(a)*radius];
 });
 ctx.strokeStyle="#494550";ctx.lineWidth=2;
 [0.25,.5,.75,1].forEach(t=>{
   const p=pts(R*t);ctx.beginPath();p.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();ctx.stroke();
 });
 const outer=pts(R);
 outer.forEach(p=>{ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(...p);ctx.stroke()});
 const data=keys.map((k,i)=>{
   const a=-Math.PI/2+i*Math.PI/2, rr=R*scores[k]/100;
   return [cx+Math.cos(a)*rr,cy+Math.sin(a)*rr];
 });
 const grad=ctx.createLinearGradient(cx-R,cy-R,cx+R,cy+R);
 grad.addColorStop(0,"#ff5c93");grad.addColorStop(1,"#c98cff");
 ctx.beginPath();data.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();
 ctx.fillStyle="rgba(255,92,147,.22)";ctx.fill();ctx.strokeStyle=grad;ctx.lineWidth=7;ctx.stroke();
 data.forEach(p=>{ctx.beginPath();ctx.arc(...p,8,0,Math.PI*2);ctx.fillStyle="#fff";ctx.fill()});
 ctx.fillStyle="#f7f4f8";ctx.font='700 28px -apple-system,"PingFang SC"';ctx.textAlign="center";
 labels.forEach((l,i)=>{const a=-Math.PI/2+i*Math.PI/2;ctx.fillText(l,cx+Math.cos(a)*(R+48),cy+Math.sin(a)*(R+48)+10)});
}

function getPremium(){
 const {scores,sorted,type,answers:a}=lastResult;
 const high=sorted[0][0], low=sorted[3][0];
 const highText={
  F:"你对进攻窗口非常敏感。优势是果断，但如果把“主动”过早理解为“必须终结”，容易把本来占优的回合变成一次豪赌。",
  P:"你天然重视主动权和连续压力。真正要警惕的是：压迫不是越快越好，而是让对手持续只能处理低收益球。",
  R:"你对长回合的耐受度高，这让你的比赛下限很好。风险是已经出现足够好的机会时，仍然习惯继续交换。",
  A:"你高度依赖比赛信息做判断。优势是能提前半拍；风险是把概率判断做成确定答案，最终从预判滑向猜球。"
 }[high];
 const lowText={
  F:"你的终结触发偏晚：已经制造出优势时，你仍可能继续组织。重点不是“更暴力”，而是更早识别可以兑现的窗口。",
  P:"你不一定擅长把一次优势延长成连续优势。第一拍做对以后，下一拍的跟进和保持主动是重点。",
  R:"你对无结果的交换耐受偏低。局面没有立刻按计划发展时，更容易主动提速甚至过早冒险。",
  A:"你更依赖眼前来球而不是上一拍的信息。需要练的是：击球之后就开始缩小对手下一拍的可能集合。"
 }[low];

 const trainings={
  F:["优势识别训练","设置四个进攻触发信号：对方失衡、回球不到位、自己提前到位、击球点明显高。出现任意两项，下一拍必须进入进攻处理。"],
  P:["三拍连续进攻","第一拍杀/点杀，第二拍必须继续下压，第三拍根据回球选择继续杀、封网或快推。目标不是第一拍打死，而是三拍不丢主动。"],
  R:["限制终结训练","前 6 拍禁止重杀，只能通过落点、速度和调动建立优势；第 7 拍后开放终结。训练你在没有绝对机会时继续构建回合。"],
  A:["预判 + 二次启动","根据上一拍提前调整准备方向，但禁止提前完全移动；如果判断错误，仍必须完成反方向二次启动。训练“提前，但不猜死”。"]
 };
 const combo={
  猎手:["诱导—兑现两拍训练","第一拍主动制造一种高概率回球，第二拍必须根据实际来球在终结与修正之间选择，避免把预判当剧本。"],
  棋手:["限制线路—终结训练","先用两拍限制对手线路；一旦出现明显弱回球，第三拍必须转入进攻，不允许继续纯组织。"],
  操盘手:["信息收集—提速训练","前半段允许观察和重复线路，一旦识别出稳定回球习惯，下一次相同局面必须主动提速利用它。"],
  轰炸机:["进攻节奏三档训练","同一主动球随机使用重杀、点杀、快吊，要求下一拍继续跟进。把“进攻”从单一重杀扩展成连续压迫。"],
  绞杀者:["长回合突然变速","连续稳定交换后，由搭档随机口令触发提速；训练从持续压迫瞬间切换到终结。"],
  反击者:["主动制造机会","不允许只靠防守等失误。每个回合至少主动设计一次推后场、抢网或落点压迫，再寻找反击窗口。"]
 }[type.name];

 // answer-specific note: Q8 and Q11 are especially diagnostic
 let scene1 = a[7]===1 ? "你在已经把对手推入明显被动后，仍倾向继续调动。这类球最容易把已经获得的主动重新打回均势。" :
              a[7]===0 ? "你在对手被动时会提前准备可能回球，这是优势；但如果准备方向过于确定，容易被突然的变化线路反制。" :
              "你在制造对手被动后有继续扩大优势的意识，真正要检查的是下一拍是否跟得足够快、击球选择是否与来球质量匹配。";
 let scene2 = a[5]===1 ? "关键分的非绝对机会，你倾向直接终结。比分压力下尤其要区分“能攻”和“该一拍打死”。" :
              a[5]===3 ? "关键分你更倾向等待更确定的机会。稳定性不错，但有时所谓“更确定”不会自己出现，需要你主动扩大优势。" :
              "关键分你仍会保留一定决策空间。下一步是让这种选择不依赖犹豫，而依赖对手位置和自己击球点。";
 let scene3 = a[10]===2 ? "看到连续三次相同线路后，你会直接抓第四次。这能制造抢先，但也最容易把高概率判断做成赌博。" :
              a[10]===3 ? "你会主动复现局面验证对手习惯，这是很强的模式识别倾向；需要同时保留对方主动变线后的修正能力。" :
              "面对重复线路，你仍保留一定容错。下一步是把“我注意到了规律”真正转化成站位和准备上的微小提前。";

 return `
  <div class="brand">UNLOCKED · 完整比赛报告</div>
  <h2 class="premium-title">${type.icon} ${type.name}的深度分析</h2>
  <div class="report-card"><h3>你的比赛底色</h3><p>${type.advantage} ${highText}</p></div>
  <div class="report-card"><h3>你最值得补的一块：${dimEmoji[low]} ${dimNames[low]}</h3><p>${lowText}</p></div>
  <h3>你最容易丢分的 3 类场景</h3>
  <div class="report-card"><h3>01 · 优势出现以后</h3><p>${scene1}</p></div>
  <div class="report-card"><h3>02 · 关键分的主动球</h3><p>${scene2}</p></div>
  <div class="report-card"><h3>03 · 预判与重复线路</h3><p>${scene3}</p></div>
  <h3>最适合你的 3 条训练建议</h3>
  <div class="training">
    <div class="report-card"><h3>${trainings[low][0]}</h3><p>${trainings[low][1]}</p></div>
    <div class="report-card"><h3>${trainings[high][0]}</h3><p>${trainings[high][1]}</p></div>
    <div class="report-card"><h3>${combo[0]}</h3><p>${combo[1]}</p></div>
  </div>
  <div class="report-card"><h3>你的升级方向</h3><p>你不需要把自己练成另一种人格。真正的升级，是保留 <b>${dimNames[high]}</b> 这件最自然的武器，同时让 <b>${dimNames[low]}</b> 不再成为别人可以稳定利用的缺口。人格决定你的默认答案；水平决定你能不能在需要时，选择一个和本能不同但收益更高的答案。</p></div>`;
}

function unlockReport(){
 const p=document.getElementById("premium");
 p.innerHTML=getPremium();p.classList.remove("hidden");
 p.scrollIntoView({behavior:"smooth"});
}
document.getElementById("unlockBtn").onclick=unlockReport;
document.getElementById("restartBtn").onclick=()=>{answers=Array(12).fill(null);current=0;show("home")};
document.getElementById("shareBtn").onclick=()=>{makeShareCard();show("share")};
document.getElementById("returnBtn").onclick=()=>show("result");

function wrap(ctx,text,x,y,maxWidth,lineHeight){
 const chars=[...text];let line="",lines=[];
 for(const c of chars){const test=line+c;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=c}else line=test}
 if(line)lines.push(line);
 lines.forEach((l,i)=>ctx.fillText(l,x,y+i*lineHeight));
 return y+lines.length*lineHeight;
}
function makeShareCard(){
 const c=document.getElementById("shareCanvas"),ctx=c.getContext("2d");
 const {scores,type}=lastResult;
 const g=ctx.createLinearGradient(0,0,900,1200);g.addColorStop(0,"#17161b");g.addColorStop(1,"#302332");
 ctx.fillStyle=g;ctx.fillRect(0,0,900,1200);
 ctx.fillStyle="#ff5c93";ctx.font="700 24px sans-serif";ctx.fillText("MATCHMIND · BADMINTON",65,80);
 ctx.fillStyle="#fff";ctx.font='800 42px "PingFang SC",sans-serif';ctx.fillText("我的羽毛球比赛人格",65,150);
 ctx.font='900 92px "PingFang SC",sans-serif';ctx.fillText(`${type.icon} ${type.name}`,65,270);
 ctx.fillStyle="#ff8bb2";ctx.font='700 28px "PingFang SC",sans-serif';ctx.fillText(type.tag,68,320);
 ctx.fillStyle="#fff";ctx.font='700 34px "PingFang SC",sans-serif';
 let y=wrap(ctx,"“"+type.quote+"”",65,400,770,50)+30;
 ["A","P","R","F"].forEach(k=>{
   ctx.fillStyle="#bbb5c0";ctx.font='600 26px "PingFang SC",sans-serif';ctx.fillText(`${dimEmoji[k]} ${dimNames[k]}`,70,y);
   ctx.fillStyle="#fff";ctx.font="800 30px sans-serif";ctx.fillText(scores[k],760,y);
   ctx.fillStyle="#403a45";ctx.fillRect(70,y+18,700,10);
   const gg=ctx.createLinearGradient(70,0,770,0);gg.addColorStop(0,"#ff5c93");gg.addColorStop(1,"#c98cff");
   ctx.fillStyle=gg;ctx.fillRect(70,y+18,700*scores[k]/100,10);y+=82;
 });
 ctx.fillStyle="#ff8bb2";ctx.font='700 25px "PingFang SC",sans-serif';ctx.fillText("我的默认赢球路径",70,y+15);
 ctx.fillStyle="#fff";ctx.font='700 28px "PingFang SC",sans-serif';y=wrap(ctx,type.path,70,y+65,760,42)+35;
 ctx.fillStyle="#ff8bb2";ctx.font='700 25px "PingFang SC",sans-serif';ctx.fillText("我的决策盲区",70,y);
 ctx.fillStyle="#fff";ctx.font='600 26px "PingFang SC",sans-serif';wrap(ctx,type.blind,70,y+50,760,42);
 ctx.fillStyle="#aaa5b0";ctx.font='500 21px "PingFang SC",sans-serif';ctx.fillText("测测你为什么总打这一拍 · MatchMind",70,1140);
}
document.getElementById("saveCardBtn").onclick=()=>{
 const a=document.createElement("a");a.download="matchmind-result.png";
 a.href=document.getElementById("shareCanvas").toDataURL("image/png");a.click();
};
