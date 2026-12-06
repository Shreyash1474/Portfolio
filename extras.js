let muted=true;const player=new Audio('soundtrack.mp3');player.loop=true;player.volume=.80;let localURL;async function sound(on){muted=!on;$('#music').textContent=on?'Music on':'Music off';$('#music').setAttribute('aria-pressed',String(on));if(on){try{await player.play()}catch(e){muted=true;$('#music').textContent='Play music'}}else player.pause()}
$('#volume').oninput=e=>player.volume=Number(e.target.value);$('#track').onchange=async e=>{let f=e.target.files[0];if(!f)return;player.pause();if(localURL)URL.revokeObjectURL(localURL);localURL=URL.createObjectURL(f);player.src=localURL;await sound(true)};
const startOld=$('#start').onclick,homeOld=$('#home').onclick;function enter(on){startOld();document.body.classList.add('exploring');$('#intro').hidden=true;$('#dogbox').hidden=false;$('#music').hidden=false;sound(on);$('#enter').focus()};$('#start').onclick=()=>enter(true);$('#silent').onclick=()=>enter(false);$('#music').onclick=()=>sound(muted);$('#home').onclick=e=>{homeOld(e);document.body.classList.remove('exploring');$('#intro').hidden=false;$('#dogbox').hidden=true;$('#music').hidden=true;sound(false);$('#start').focus()};
const tips={sde:'Engineering HQ — all technical skills, from software engineering to analytics.',ai:'AI Research Lab — the planned ERP Incident Copilot.',security:'Security Citadel — AEGIS-AI, including its live application.',analytics:'Analytics Centre — the Pronto review intelligence project.',experience:'Experience Tower — work at EduCore and Khanna Motors.',archive:'The Archive — education, leadership and contact links.'};
let prev='',until=0, next=0, mode='walk', lateral=.4, depth=4.2, goalX=.4, goalZ=4.2, vx=0,vz=0, gait=0, hop=0, facing=1, heading=0, orbitPhase=0;
window.pixelAction=()=>{until=performance.now()+2200;$('#dogtext').textContent='Pixel loves the head scratches!';};
$('#dogtext').textContent='Hi! I’m Pixel. Walk with me to explore the district.';
window.drawDog=(t,dt)=>{if(!started||active)return;
const pet=t<until, moving=!!(keys.forward||keys.back||target);
if(t>next){const r=Math.random();mode=r<.22?'sprint':r<.43?'sniff':r<.63?'wander':r<.78?'hop':r<.91?'circle':'walk';goalX=(Math.random()-.5)*2.8;goalZ=mode==='sprint'?6.8:mode==='sniff'?3.1:3.4+Math.random()*2.1;next=t+1400+Math.random()*2300;if(mode==='hop')hop=1;}
orbitPhase+=dt*1.8;
let tx=pet?.65:goalX,tz=pet?2.8:goalZ;
if(mode==='circle'&&!pet){tx=Math.sin(orbitPhase)*1.5;tz=4.7+Math.cos(orbitPhase)*1.3;}let speed=mode==='sprint'?4:mode==='sniff'?1.2:2.4;
if(reduced){tx=.5;tz=4.2;hop=0;}
let k=1-Math.exp(-dt*5);vx+=(Math.max(-speed,Math.min(speed,(tx-lateral)*2))-vx)*k;vz+=(Math.max(-speed,Math.min(speed,(tz-depth)*2))-vz)*k;lateral+=vx*dt;depth+=vz*dt;depth=Math.max(2.7,Math.min(7.1,depth));let motion=Math.hypot(vx,vz)+(moving?1.1:0);gait+=dt*(4+motion*4);let desired=pet?Math.PI/2:Math.hypot(vx,vz)>.12?Math.atan2(-vz,vx):heading;
if(pet&&!reduced&&until-t>900)desired=heading+dt*5;
heading+=Math.atan2(Math.sin(desired-heading),Math.cos(desired-heading))*(pet?1:1-Math.exp(-dt*7));
if(reduced)heading=0;
let side=Math.cos(heading),front=Math.sin(heading);facing=side>=0?1:-1;
let jump=hop>0?Math.sin(Math.PI*hop)*.65:0;hop=Math.max(0,hop-dt*1.65);let [x,y]=proj([lateral,-cam.y+jump,depth]);let s=F/depth*.85;let bob=reduced?0:Math.sin(gait*2)*Math.min(.025,motion*.009);let step=reduced?0:Math.sin(gait)*Math.min(.19,motion*.075),wag=reduced?0:Math.sin(t*.009)*.15;
ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#0006';ctx.beginPath();ctx.ellipse(0,jump/.85,.46,.075,0,0,Math.PI*2);ctx.fill();ctx.scale(facing,1);ctx.translate(0,bob);
if(Math.abs(side)<.72){drawEndView();ctx.restore();if(pet){ctx.font="24px sans-serif";ctx.fillStyle="#f7a7ba";ctx.fillText("♥",x,y-s*.95)}updateTip();return;}
ctx.scale(.65+.35*Math.abs(side),1);
function ell(x,y,rx,ry,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
function drawEndView(){
let f=front>0, w=Math.abs(side), shift=w*.12;
for(let i=0;i<4;i++){let xx=(i%2?1:-1)*(.13+(i>1?.09:0));ell(xx,-.16+(i%2?step:-step)*.24,.065,.16,'#c58c58');ell(xx,-.035,.075,.045,'#efd5ad')}
ell(0,-.37,.25,.23,'#c58c58');
if(!f){ell(shift,-.53,.22,.22,'#d6a16c');ell(-.19,-.52,.08,.17,'#855336');ell(.19,-.52,.08,.17,'#855336');ctx.strokeStyle='#ad7950';ctx.lineWidth=.09;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-.36);ctx.quadraticCurveTo(wag,-.55,wag*2,-.69);ctx.stroke();return;}
ell(0,-.36,.16,.16,'#efd5ad');ell(-.20,-.56,.085,.18,'#855336');ell(.20,-.56,.085,.18,'#855336');ell(shift,-.57,.23,.23,'#e3b47d');ell(shift,-.48,.15,.11,'#f0d1a2');ell(shift,-.51,.06,.045,'#201a1a');for(let a of [-1,1]){ell(shift+a*.095,-.61,.045,Math.sin(t*.0017)>.985?.008:.045,'#17151a');ell(shift+a*.095-.01,-.625,.012,.012,'#fff')}ell(shift,-.42,.05,.025,'#e99b9c');ctx.fillStyle='#82baff';ctx.fillRect(-.16,-.39,.32,.045);
}
ctx.strokeStyle='#ad7950';ctx.lineWidth=.09;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-.34,-.39);ctx.quadraticCurveTo(-.65,-.45,-.61+wag,-.76);ctx.stroke();
for(let i=0;i<4;i++){let lx=-.28+i*.17,st=(i%2?step:-step);ctx.strokeStyle=i%2?'#9a6846':'#d6a16c';ctx.lineWidth=.11;ctx.beginPath();ctx.moveTo(lx,-.32);ctx.lineTo(lx+st*.45,-.19);ctx.lineTo(lx+st,-.04-Math.max(0,st)*.22);ctx.stroke()}
ell(-.08,-.39,.37,.22,'#c58c58');let head=mode==='sniff'&&!pet?.12:Math.sin(t*.004)*.025;ell(.23,-.54+head,.19,.23,'#e3b47d');ell(.39,-.47+head,.17,.11,'#f0d1a2');ell(.45,-.49+head,.055,.045,'#201a1a');ctx.save();ctx.translate(.12,-.65+head);ctx.rotate(Math.sin(gait)*.15+(pet?.2:0));ell(0,0,.09,.19,'#855336');ctx.restore();ell(.30,-.60+head,.045,Math.sin(t*.0017)>.985?.008:.045,'#17151a');ell(.315,-.615+head,.012,.012,'#fff');if(pet||mode==='sprint'){ell(.40,-.415+head,.055,.035,'#e99b9c');}ell(-.12,-.34,.18,.12,'#efd5ad');ctx.fillStyle='#82baff';ctx.fillRect(.09,-.40,.25,.045);ctx.restore();if(pet){ctx.font='24px sans-serif';ctx.fillStyle='#f7a7ba';ctx.fillText('♥',x,y-s*.95)}updateTip();function updateTip(){let q=nearest();if(!pet&&q.id!==prev){prev=q.id;$('#dogtext').textContent=tips[q.id]}else if(!pet&&$('#dogtext').textContent==='Pixel loves the head scratches!')$('#dogtext').textContent=tips[q.id];}};
