const W=1080,H=1920,c=document.getElementById('c'),g=c.getContext('2d');
const RED='#E3202F',GOLD='#FFD23F',CREAM='#FFF6DF',INK='#1A0F2E',ORG='#FF7817',PINK='#FF7FA5',JADE='#19B99A';
const PAL=[['#FFD23F','#FFF6DF'],['#FF4D5E','#FFC2B0'],['#FF7FA5','#FFE3EC'],['#38E0C2','#E0FFF8'],['#FF9A2E','#FFF0C0'],['#7FB6FF','#FFFFFF']];
let D,S={},Q={},fox,logo,HZ={};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,ease=x=>1-(1-cl(x))**3,sm=x=>{x=cl(x);return x*x*(3-2*x)};
const back=x=>{x=cl(x);const s=1.9;return 1+(s+1)*(x-1)**3+s*(x-1)**2};
const rnd=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const LAT="'Baloo 2'",DSP="Bungee",HAN="'Noto Sans SC'";
const CAP={ // on-screen caption for Chinese lines: [hanzi,pinyin] pairs + Vietnamese
 bye:[['再','zài'],['见','jiàn'],['，',''],['2026',''],['！',''],['你','nǐ'],['好','hǎo'],['，',''],['2027',''],['！','']]};
const HERO={ydkl:1};
const PY=/[āēīōūǎěǐǒǔǚ]/;function txt(s,x,y,size,o={}){const f=o.font===HAN?HAN:PY.test(s)||o.py?"'Nunito'":(o.font||LAT);g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.sc!=null)g.scale(Math.max(.001,o.sc),Math.max(.001,o.sc));g.globalAlpha*=o.a??1;
 g.font=`${f===DSP?400:f===HAN||f==="'Nunito'"?900:800} ${size}px ${f}, ${HAN}, ${LAT}`;g.textAlign=o.al||'center';g.textBaseline='middle';g.lineJoin='round';
 if(o.max){const w=g.measureText(s).width;if(w>o.max)g.scale(o.max/w,o.max/w)}
 if(o.st){g.strokeStyle=o.st;g.lineWidth=o.lw||size*.2;g.strokeText(s,0,o.sh||0);if(o.sh)g.strokeText(s,0,0)}
 g.fillStyle=o.fill||CREAM;g.fillText(s,0,0);g.restore()}
function rr(x,y,w,h,r,fill,st,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
function circ(x,y,r,f){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fillStyle=f;g.fill()}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lerpC=(a,b,k)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(mix(v,b[i],k)))})`};
// ---------- backdrop
const HZN=1500;
function dawn(t){return Math.max(sm((t-S.danvi-.2)/1.1)*(1-sm((t-S.trap+.5)/.9))*.85, sm((t-S.wish)/(S.end-S.wish)))}
function sky(t){const k=dawn(t),b=g.createLinearGradient(0,0,0,HZN);
 b.addColorStop(0,lerpC('#0B0B2B','#3B2A7A',k));b.addColorStop(.45,lerpC('#2A1150','#C4487A',k));b.addColorStop(.8,lerpC('#7A1840','#FF8A4C',k));b.addColorStop(1,lerpC('#C42F34','#FFD67A',k));
 g.fillStyle=b;g.fillRect(0,0,W,H);const r=rnd(5);for(let i=0;i<90;i++){const x=r()*W,y=r()*900,p=r()*6;g.globalAlpha=(1-k)*(.25+.5*Math.abs(Math.sin(t*1.5+p)));circ(x,y,1+r()*1.8,'#fff')}g.globalAlpha=1;
 if(k>.01){const y=mix(HZN+170,HZN-330,k);let q=g.createRadialGradient(540,y,60,540,y,620);q.addColorStop(0,'rgba(255,240,170,.85)');q.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=q;g.fillRect(0,0,W,H);circ(540,y,170,'#FFE27A')}}
let CITY;
function city(){const k=document.createElement('canvas');k.width=W;k.height=620;const p=k.getContext('2d'),r=rnd(11),win=[];
 const box=(x,w,h,col)=>{p.fillStyle=col;p.fillRect(x,620-h,w,h);for(let a=x+9;a<x+w-9;a+=17)for(let b=620-h+14;b<600;b+=24)if(r()<.42)win.push([a,b,r()])};
 for(let x=-10;x<W;){const w=50+r()*70;box(x,w,150+r()*150,'#2B1038');x+=w+3}
 // stepped tower
 [[790,150,300],[806,118,390],[822,86,470],[838,54,540]].forEach(q=>box(q[0],q[1],q[2],'#1D0A2C'));p.fillStyle='#1D0A2C';p.fillRect(861,10,8,90);
 // lotus-bud tower with sky deck
 p.beginPath();p.moveTo(170,620);p.quadraticCurveTo(140,340,225,120);p.quadraticCurveTo(300,340,275,620);p.fill();p.beginPath();p.ellipse(280,300,52,11,0,0,7);p.fill();p.fillRect(222,70,5,60);for(let b=200;b<600;b+=22)for(let a=185;a<262;a+=17)if(r()<.5&&b>150+Math.abs(a-223)*4)win.push([a,b,r()]);
 // cable bridge
 p.strokeStyle='#1D0A2C';p.lineWidth=12;p.beginPath();p.moveTo(330,560);p.lineTo(780,560);p.stroke();p.lineWidth=3;for(const m of[440,670]){p.fillRect(m-7,330,14,240);for(let i=1;i<7;i++){p.beginPath();p.moveTo(m,345);p.lineTo(m-i*18,555);p.moveTo(m,345);p.lineTo(m+i*18,555);p.stroke()}}
 return[k,win]}
function town(t){const y=HZN-440;g.drawImage(CITY[0],0,y);const k=1-dawn(t)*.6;for(const[a,b,p]of CITY[1]){g.globalAlpha=k*(.35+.6*(Math.sin(t*(.6+p)+p*40)*.5+.5));g.fillStyle=p>.8?'#FF9AAE':p>.35?'#FFD98A':'#FFF1C9';g.fillRect(a,y+b,7,10)}g.globalAlpha=1;
 // square with paving
 const q=g.createLinearGradient(0,HZN+150,0,H);q.addColorStop(0,'#3A0F3A');q.addColorStop(1,'#17082A');g.fillStyle=q;g.fillRect(0,HZN+150,W,H);g.fillStyle='rgba(255,210,63,.9)';g.fillRect(0,HZN+150,W,7);
 g.strokeStyle='rgba(255,210,63,.13)';g.lineWidth=4;for(let i=-7;i<=7;i++){g.beginPath();g.moveTo(540+i*70,HZN+157);g.lineTo(540+i*260,H);g.stroke()}}
function flower(x,y,r,col,rot,mid='#E3202F'){g.save();g.translate(x,y);g.rotate(rot);for(let i=0;i<5;i++){g.rotate(1.2566);g.beginPath();g.ellipse(0,-r*.62,r*.46,r*.56,0,0,7);g.fillStyle=col;g.fill()}circ(0,0,r*.26,mid);g.restore()}
function branch(side,t){const mai=side<0,r=rnd(mai?3:8);g.save();if(side>0){g.translate(W,0);g.scale(-1,1)}g.rotate(Math.sin(t*1.1+side)*.012);g.strokeStyle='#4A2430';g.lineCap='round';
 const B=[[[-20,40],[150,120],[330,95],[430,170]],[[120,105],[190,220],[180,320],[240,400]],[[-20,190],[60,290],[70,420],[40,520]]];
 B.forEach((b,i)=>{g.lineWidth=[17,11,10][i];g.beginPath();g.moveTo(...b[0]);g.bezierCurveTo(...b[1],...b[2],...b[3]);g.stroke();
 for(let j=1;j<=8;j++){const u=j/8,v=1-u,P=[0,1].map(d=>v**3*b[0][d]+3*v*v*u*b[1][d]+3*v*u*u*b[2][d]+u**3*b[3][d]),ox=(r()-.5)*56,oy=(r()-.5)*56;flower(P[0]+ox,P[1]+oy,19+r()*17,mai?(r()<.5?'#FFD23F':'#FFE680'):(r()<.5?'#FF7FA5':'#FFB3C9'),r()*6+Math.sin(t+j)*.08,mai?'#D9600F':'#C2183F')}});g.restore()}
function lantern(x,l,s,t,i){g.save();g.translate(x,0);g.rotate(Math.sin(t*1.7+i)*.06);g.strokeStyle='#FFD23F';g.lineWidth=3;g.beginPath();g.moveTo(0,-10);g.lineTo(0,l);g.stroke();g.translate(0,l+46*s);g.scale(s,s);const q=g.createRadialGradient(0,0,10,0,0,140);q.addColorStop(0,'rgba(255,120,60,.5)');q.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=q;g.fillRect(-140,-140,280,280);
 g.beginPath();g.ellipse(0,0,56,46,0,0,7);g.fillStyle=RED;g.fill();g.strokeStyle='#FF7B5A';g.lineWidth=3;for(const w of[18,40]){g.beginPath();g.ellipse(0,0,w,46,0,0,7);g.stroke()}rr(-22,-54,44,12,4,GOLD);rr(-22,42,44,12,4,GOLD);for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(k*7,54);g.lineTo(k*8+Math.sin(t*3+i)*5,96);g.strokeStyle=GOLD;g.stroke()}g.restore()}
function petals(t){const r=rnd(21);for(let i=0;i<34;i++){const sp=60+r()*90,x0=r()*W,ph=r()*6,y=((r()*H+t*sp)%(H+80))-40,x=x0+Math.sin(t*.9+ph)*60;g.save();g.translate(x,y);g.rotate(t*(r()-.5)*4+ph);g.scale(1,.55+.4*Math.sin(t*2+ph));g.globalAlpha=.85;g.beginPath();g.ellipse(0,0,8+r()*7,6,0,0,7);g.fillStyle=i%2?'#FFD23F':'#FF9DB9';g.fill();g.restore()}}
function works(t){g.save();g.globalCompositeOperation='lighter';for(const f of D.fw){const a=t-f.t;if(a<-.55||a>2)continue;const[C1,C2]=PAL[f.c];
 if(a<0){const u=1+a/.55;for(let i=0;i<9;i++){const v=u-i*.035;if(v<0)continue;g.globalAlpha=(1-i/9)*.9;circ(f.x+Math.sin(v*9+f.seed)*7,mix(1500,f.y,ease(v)),5-i*.4,C2)}continue}
 const r=rnd(f.seed),n=f.v>.5?84:52,R=f.r*(f.v>.9?1.75:1.25);if(a<.22){const q=g.createRadialGradient(f.x,f.y,0,f.x,f.y,R*1.5);q.addColorStop(0,C2);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=(1-a/.22)*.55;g.fillStyle=q;g.fillRect(f.x-R*1.5,f.y-R*1.5,R*3,R*3)}
 for(let i=0;i<n;i++){const an=i/n*6.283*(f.kind===1?2:1)+r()*.12;let d=f.kind===1?(i<n/2?1:.55):f.kind===2?.62+.38*Math.abs(Math.sin(an*2.5)):.35+.65*Math.sqrt(r());const life=1.25+r()*.7,k=a/life;if(k>1)continue;
 const pos=q=>{const e=1-Math.exp(-q*3.6);return[f.x+Math.cos(an)*R*d*e,f.y+Math.sin(an)*R*d*e+75*q*q]};const p=pos(a),o=pos(Math.max(0,a-.11));g.globalAlpha=(1-k)**.8*(k>.55?.45+.55*Math.abs(Math.sin(a*38+i)):1);g.strokeStyle=i%3?C1:C2;g.lineWidth=9*(1-k*.6);g.lineCap='round';g.beginPath();g.moveTo(...o);g.lineTo(...p);g.stroke();if(i%2==0)circ(p[0],p[1],6*(1-k*.4),'#fff')}}
 g.restore()}
function confetti(t,t0){const a=t-t0;if(a<0||a>5)return;const r=rnd(77);for(let i=0;i<130;i++){const s=i%2?1:-1,x0=s>0?-20:W+20,vx=s*(260+r()*760),vy=-(900+r()*1150),dl=r()*.5,u=a-dl;if(u<0)continue;const dr=1-Math.exp(-u*1.5),x=x0+vx*dr/1.1,y=1450+vy*dr/1.2+190*u*u;if(y>H)continue;g.save();g.translate(x,y);g.rotate(u*(r()*12-6));g.scale(1,Math.cos(u*9+i));g.fillStyle=[RED,GOLD,PINK,JADE,CREAM,ORG][i%6];g.fillRect(-9,-14,18,28);g.restore()}}
// ---------- MC fox
const beat=t=>{const p=(t/D.B)%1;return Math.exp(-p*4)};
function foxMC(t,x,y,s,dance,raise,o={}){const amp=mix(D.amp[Math.floor(t*30)]||0,D.amp[Math.floor(t*30)+1]||0,.5),b=beat(t),sw=Math.sin(t/D.B*Math.PI)*(dance?1:.35);
 g.save();g.translate(x+sw*20*(dance?1.4:.6),y);g.scale(s,s);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(0,392,190,22,0,0,7);g.fill();const sq=1-b*(dance?.055:.025);g.translate(0,390);g.scale(2-sq,sq);g.translate(0,-390-(dance?Math.abs(sw)*26:0));g.lineJoin='round';g.lineCap='round';
 const O='#120714';
 // tail
 g.save();g.translate(95,270);g.rotate(.25+Math.sin(t*5)*.16);g.beginPath();g.moveTo(0,40);g.bezierCurveTo(130,60,190,-40,150,-150);g.bezierCurveTo(110,-80,50,-60,0,-20);g.closePath();g.lineWidth=16;g.strokeStyle=O;g.stroke();g.fillStyle=ORG;g.fill();g.beginPath();g.moveTo(150,-150);g.bezierCurveTo(175,-90,165,-55,150,-30);g.bezierCurveTo(135,-55,118,-70,102,-86);g.closePath();g.fillStyle='#fff';g.fill();g.restore();
 // trousers + shoes
 for(const q of[-1,1]){rr(q*52-34,300,68,78,12,CREAM,O,12);rr(q*56-46,362,92,32,16,INK,O,10)}
 const arm=(side,an,mic)=>{g.save();g.translate(side*88,62);g.rotate(an);for(const[w,cc]of[[70,O],[50,'#C9182A']]){g.strokeStyle=cc;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(0,118);g.stroke()}rr(-29,104,58,20,8,GOLD,O,7);circ(0,148,37,O);circ(0,148,28,ORG);if(mic){g.rotate(-an+side*-.35);g.translate(0,0)}g.restore()};
 arm(-1,raise?2.1+Math.sin(t*9)*.2:.5+sw*.16);
 // ao dai
 const body=()=>{g.beginPath();g.moveTo(-78,20);g.quadraticCurveTo(-122,40,-116,130);g.lineTo(-136,322);g.quadraticCurveTo(0,350,136,322);g.lineTo(116,130);g.quadraticCurveTo(122,40,78,20);g.closePath()};
 body();g.lineWidth=18;g.strokeStyle=O;g.stroke();g.fillStyle=RED;g.fill();g.save();body();g.clip();for(const[a,d]of[[-74,120],[62,96],[-40,240],[84,226],[8,318]]){g.strokeStyle='rgba(255,210,63,.95)';g.lineWidth=5;g.beginPath();g.arc(a,d,31,0,7);g.stroke();flower(a,d,21,GOLD,.3,'#C9182A')}g.fillStyle=GOLD;g.beginPath();g.moveTo(-140,306);g.quadraticCurveTo(0,334,140,306);g.lineTo(140,322);g.quadraticCurveTo(0,350,-140,322);g.fill();g.strokeStyle='#8E0F1D';g.lineWidth=6;g.beginPath();g.moveTo(4,30);g.quadraticCurveTo(64,60,80,130);g.stroke();g.restore();for(const[a,d]of[[24,38],[52,66],[72,104]])circ(a,d,8,GOLD);
 arm(1,raise?-2.1-Math.sin(t*9)*.2:-.62-(o.point?1.5:0)+sw*.12);
 // head
 g.translate(0,-10);g.rotate(sw*.06+(o.tilt||0));g.translate(0,-amp*7);const hs=.74;g.drawImage(fox,-276*hs,-470*hs,552*hs,549*hs);
 if(amp>.12){const m=amp*34;g.beginPath();g.ellipse(0,(455-470)*hs+m*.35,23+amp*7,m*.62+3,0,0,7);g.fillStyle='#4B0713';g.fill();g.lineWidth=7;g.strokeStyle='#000';g.stroke();g.beginPath();g.ellipse(0,(455-470)*hs+m*.72,14,m*.24,0,0,7);g.fillStyle='#FF6B7A';g.fill()}
 // blink
 if((t%3.1)<.11){for(const q of[-1,1]){g.beginPath();g.ellipse(q*88*hs,-172*hs+2,42*hs,24*hs,q*.25,0,7);g.fillStyle=q<0?'#FF8F35':'#FF6200';g.fill();g.beginPath();g.moveTo(q*125*hs,-170*hs);g.lineTo(q*52*hs,-158*hs);g.lineWidth=7;g.strokeStyle='#000';g.stroke()}}
 g.restore()}
function lion(t,x,y,s,flip,col){g.save();g.translate(x,y-Math.abs(Math.sin(t/D.B*Math.PI))*46);g.scale(s*flip,s);g.rotate(Math.sin(t/D.B*Math.PI)*.13);const O='#120714';g.lineJoin='round';const mo=Math.abs(Math.sin(t/D.B*Math.PI*1))*46;
 // body cloth
 g.beginPath();g.moveTo(-90,-30);for(let i=0;i<=5;i++)g.quadraticCurveTo(-130-i*46,-110+Math.sin(t*6+i)*16,-150-i*46,-40+i*12);g.lineTo(-380,150);for(let i=0;i<7;i++)g.quadraticCurveTo(-355+i*46,190,-335+i*46,150);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=11;g.strokeStyle=O;g.stroke();for(let i=0;i<3;i++){flower(-190-i*62,40+Math.sin(t*6+i)*8,26,GOLD,i,RED)}
 // jaw
 rr(-92,48+mo,184,58,28,CREAM,O,11);rr(-66,40+mo,132,34,14,'#7A0A18');rr(-28,48+mo,56,40,18,'#FF6B7A');
 // mane, head
 for(let i=0;i<13;i++){const a=Math.PI+i/12*Math.PI;circ(Math.cos(a)*142,-30+Math.sin(a)*138,33,O)}for(let i=0;i<13;i++){const a=Math.PI+i/12*Math.PI;circ(Math.cos(a)*142,-30+Math.sin(a)*138,24,i%2?CREAM:GOLD)}
 g.beginPath();g.moveTo(-142,20);g.bezierCurveTo(-160,-190,160,-190,142,20);g.quadraticCurveTo(120,84,0,70);g.quadraticCurveTo(-120,84,-142,20);g.fillStyle=col;g.fill();g.lineWidth=12;g.strokeStyle=O;g.stroke();
 g.beginPath();g.moveTo(-15,-130);g.lineTo(0,-205);g.lineTo(15,-130);g.closePath();g.fillStyle=GOLD;g.fill();g.stroke();circ(0,-100,25,O);circ(0,-100,17,JADE);
 const bl=(t%1.9)<.13?.12:1;for(const q of[-1,1]){g.save();g.translate(q*62,-38);g.beginPath();g.ellipse(0,0,43,41,0,0,7);g.fillStyle='#fff';g.fill();g.stroke();g.scale(1,bl);circ(0,4,22,O);circ(7,-4,7,'#fff');g.restore();g.beginPath();g.moveTo(q*18,-90);g.quadraticCurveTo(q*68,-124,q*114,-82);g.lineWidth=17;g.strokeStyle=CREAM;g.stroke();g.lineWidth=12;g.strokeStyle=O;circ(q*104,28,17,PINK)}
 g.beginPath();g.ellipse(0,20,42,28,0,0,7);g.fillStyle=GOLD;g.fill();g.stroke();circ(-14,24,6,O);circ(14,24,6,O);for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*30-9,62);g.lineTo(i*30,84);g.lineTo(i*30+9,62);g.fillStyle='#fff';g.fill()}
 g.restore()}
// ---------- caption
function capt(t){const q=D.lines.find((l,i)=>t>=l.s-.03&&t<Math.min(l.s+l.d+.28,(D.lines[i+1]||{s:1e9}).s-.03));if(!q)return;const y0=1075;
 if(q.l==='zh'){const P=CAP[q.k];if(!P)return;const sz=70,u=cl((t-q.s)/q.d);g.font=`900 ${sz}px ${HAN}`;const ws=P.map(p=>Math.max(g.measureText(p[0]).width,p[1]?p[1].length*23:0)+2),tot=ws.reduce((a,b)=>a+b);const z=Math.min(1,960/tot);g.save();g.translate(540,y0);g.scale(z,z);g.translate(-540,-y0);let x=540-tot/2;P.forEach((p,i)=>{const on=u>(i)/P.length;txt(p[0],x+ws[i]/2,y0+10,sz,{font:HAN,fill:on?GOLD:CREAM,st:INK,lw:18});if(p[1])txt(p[1],x+ws[i]/2,y0-58,42,{py:1,fill:CREAM,st:INK,lw:12});x+=ws[i]});g.restore();txt('Tạm biệt 2026! Chào 2027!',540,y0+78,46,{st:INK,lw:14});return}
 const w=q.t.split(' ');if(!q.ch){q.ch=[];let p=[];w.forEach((z,i)=>{p.push(i);if(/[.!?:]$/.test(z)||/,$/.test(z)&&p.length>2||i===w.length-1){const n=Math.ceil(p.length/7),m=Math.ceil(p.length/n);for(let j=0;j<p.length;j+=m)q.ch.push(p.slice(j,j+m));p=[]}})}
 const T=i=>q.s+q.w[i][0];let k=q.ch.findIndex((a,i)=>i===q.ch.length-1||t<T(q.ch[i+1][0])-.04);const a=q.ch[k],sz=70;g.font=`800 ${sz}px ${LAT}`;const sp=18,ws=a.map(i=>g.measureText(w[i]).width),tot=ws.reduce((x,y)=>x+y)+sp*(a.length-1),sc=Math.min(1,960/tot),pop=mix(.85,1,back((t-(k?T(a[0])-.04:q.s))/.18));
 g.save();g.translate(540,y0);g.scale(sc*pop,sc*pop);let x=-tot/2;const xs=ws.map(v=>{const r=x+v/2;x+=v+sp;return r});a.forEach((i,j)=>txt(w[i],xs[j],0,sz,{st:INK,lw:22,sh:6}));a.forEach((i,j)=>{const on=t>=T(i)-.03&&t<(i+1<w.length?T(i+1):q.s+q.d)-.03;txt(w[i],xs[j],on?-4:0,sz,{fill:on?GOLD:CREAM})});g.restore()}
// ---------- scene pieces
const seg=(t,a,b)=>t>=a&&t<b;
function hz4(chars,pys,vi,t,t0,y,size,o={}){const n=chars.length,gap=size*1.04;for(let i=0;i<n;i++){const u=(t-t0-i*(o.st||.07))/.28;if(u<=0)continue;const x=540+(i-(n-1)/2)*gap,j=o.jump?Math.max(0,Math.sin((t-t0)*6.6-i*.7))*16:0;
 txt(chars[i],x,y-j,size,{font:HAN,fill:o.fill||GOLD,st:o.edge||RED,lw:size*.16,sh:size*.05,sc:back(u),rot:(1-cl(u))*.4});if(pys)txt(pys[i],x,y-size*.78-j,size*.33,{py:1,fill:CREAM,st:INK,lw:size*.09,sc:back(u)})}
 if(vi)txt(vi,540,y+size*.86,o.vs||62,{fill:CREAM,st:INK,lw:18,a:cl((t-t0-.25)/.2),max:920})}
const YD=['元','旦','快','乐'],YP=['Yuán','dàn','kuài','lè'];
function card(x,y,w,h,s,rot,fill,st){g.save();g.translate(x+w/2,y+h/2);g.rotate(rot||0);g.scale(Math.max(.001,s),Math.max(.001,s));g.translate(-w/2,-h/2);rr(8,14,w,h,40,'rgba(10,4,25,.45)');rr(0,0,w,h,40,fill||CREAM,st||GOLD,9)}
function strokes(ch,x,y,size,p,cols){const d=HZ[ch];g.save();g.translate(x-size/2,y+size/2);g.scale(size/1024,-size/1024);g.translate(0,124);d.strokes.forEach((s,i)=>{const P=new Path2D(s);g.fillStyle='rgba(26,15,46,.12)';g.fill(P)});const n=d.strokes.length;d.strokes.forEach((s,i)=>{const u=cl(p*n-i);if(u<=0)return;const P=new Path2D(s);g.save();g.clip(P);const M=d.medians[i];let L=0;const ls=M.slice(1).map((m,j)=>{const l=Math.hypot(m[0]-M[j][0],m[1]-M[j][1]);L+=l;return l});g.beginPath();g.moveTo(...M[0]);M.slice(1).forEach(m=>g.lineTo(...m));g.lineWidth=230;g.lineCap='round';g.lineJoin='round';g.strokeStyle=cols(i);if(u<1)g.setLineDash([L*u+1,9999]);g.stroke();g.restore()});g.restore()}
function icon(k,x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 if(k===0){circ(0,0,62,RED);circ(0,0,50,CREAM);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(0,-36);g.stroke();g.save();g.rotate(-.5+.5*cl(Math.sin(t*4)+.6));g.beginPath();g.moveTo(0,0);g.lineTo(0,-28);g.strokeStyle=RED;g.stroke();g.restore();circ(0,0,7,INK)}
 if(k===1){rr(-60,-60,120,120,26,INK);txt(String(3-Math.floor((t/D.B)%3)),0,8,92,{font:DSP,fill:GOLD})}
 if(k===2){const b=.6+.4*((t*1.2)%1);for(let i=0;i<12;i++){g.save();g.rotate(i*.5236);g.strokeStyle=[RED,ORG,PINK][i%3];g.lineWidth=9;g.beginPath();g.moveTo(0,-20*b);g.lineTo(0,-(i%2?46:62)*b);g.stroke();g.restore()}circ(0,0,10,GOLD)}
 if(k===3){const q=Math.max(0,Math.sin(t*6.6))*.16;for(const z of[-1,1]){g.save();g.translate(z*30,10);g.rotate(z*(-.3+q)*-1*-1);g.beginPath();g.moveTo(-26,-56);g.lineTo(26,-56);g.quadraticCurveTo(24,6,0,8);g.quadraticCurveTo(-24,6,-26,-56);g.fillStyle=GOLD;g.fill();g.strokeStyle=INK;g.lineWidth=7;g.stroke();g.beginPath();g.moveTo(0,8);g.lineTo(0,46);g.moveTo(-18,48);g.lineTo(18,48);g.stroke();circ(-6,-30,5,'#fff');circ(8,-16,4,'#fff');g.restore()}}
 g.restore()}
const flash=(t,t0,a=.75,d=.3)=>{const u=(t-t0)/d;if(u>=0&&u<1){g.globalAlpha=(1-u)*a;g.fillStyle='#FFF6DF';g.fillRect(0,0,W,H);g.globalAlpha=1}};
function rays(t,x,y,a){g.save();g.translate(x,y);g.rotate(t*.25);g.globalAlpha=a;for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.beginPath();g.moveTo(0,0);g.lineTo(-95,-1300);g.lineTo(95,-1300);g.closePath();g.fillStyle=i%2?'#FFD23F':'#FF7817';g.fill()}g.restore()}
function render(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 let sx=0,sy=0;for(const f of D.fw)if(f.v>.9&&t>f.t&&t<f.t+.35){const k=(1-(t-f.t)/.35)*13;sx=Math.sin(t*90)*k;sy=Math.cos(t*77)*k}
 g.translate(540+sx,960+sy);g.scale(1.02,1.02);g.translate(-540,-960);sky(t);works(t);const fin=t>=S.boom,cd=seg(t,S.c5-.1,S.boom);if(fin&&t<S.bye-.3)rays(t,540,600,.13);
 town(t);branch(-1,t);branch(1,t);lantern(330,150,.8,t,0);lantern(750,150,.8,t,2);lantern(75,560,.75,t,4);lantern(1005,560,.75,t,5);
 const big=seg(t,S.ydkl,S.repeat-.2)||seg(t,S.boom,S.wish-.1)||t>S.end;
 // finale lions
 if(fin){const u=back((t-S.boom)/.6);lion(t,mix(-300,190,u),1610,.94,1,RED);lion(t+D.B*.5,mix(W+300,890,u),1610,.94,-1,'#19A88C')}
 foxMC(t,540,1455,.9,big||cd||seg(t,S.vocab,S.go),big||cd,{point:seg(t,S.yuan-.3,S.trap)||seg(t,S.vocab,S.go),tilt:seg(t,S.trap,S.cjvi)?-.09:0});petals(t);
 // S1 hook
 if(t<S.ydkl){const b=t<S.xnkl?1:0;const u=back(t/.35+.35);
  if(t<S.better){card(110,300,860,250,u,-.025,RED,GOLD);txt('MÙNG 1/1',430,75,92,{font:DSP,fill:GOLD,max:790});txt('chúc người Trung câu nào?',430,175,64,{max:790});g.restore()}
  if(t>=S.xnkl-.05){const m=t>=S.better-.1,k=back((t-S.xnkl)/.3),o=m?sm((t-S.better)/.35):0;card(150,mix(610,330,o),780,330,k,.02);['新','年','快','乐'].forEach((z,i)=>{txt(z,150+i*160,190,145,{font:HAN,fill:INK});txt(['Xīn','nián','kuài','lè'][i],150+i*160,75,54,{py:1,fill:RED})});txt('Chúc mừng năm mới',390,292,42,{fill:INK});g.restore();
   if(m){const v=back((t-S.better-.35)/.22);if(v>0){g.save();g.translate(540,770);g.rotate(-.07);g.scale(v,v);rr(-335,-58,670,116,26,JADE,CREAM,8);txt('KHÔNG SAI!',0,6,72,{font:DSP,max:600});g.restore()}const v2=back((t-S.better-1.35)/.22);if(v2>0){g.save();g.translate(540,900);g.rotate(.03);g.scale(v2,v2);rr(-400,-52,800,104,26,INK,GOLD,7);txt('nhưng có câu CHUẨN BÀI hơn…',0,5,54,{fill:GOLD,max:740});g.restore()}}}
 }
 // S2 reveal + repeat
 if(seg(t,S.ydkl,S.why-.12)){const slow=t>=S.slow-.1;if(!slow||t<S.slow){}rays(t,540,560,.1);hz4(YD,YP,'Chúc mừng Tết Dương lịch!',t,S.ydkl,570,205,{jump:!slow&&t<S.repeat});
  if(t>=S.repeat){const q=Q.slow,on=t<q.s?-1:t<q.s+q.w[0][1]*.5?0:t<q.s+q.w[1][0]?1:t<q.s+q.w[1][0]+q.w[1][1]*.5?2:t<q.s+q.d+.1?3:4;if(on>=0&&on<4){const x=540+(on-1.5)*205*1.04;g.save();g.globalAlpha=.95;rr(x-112,350,224,345,34,null,CREAM,10);g.restore();}
   const v=back((t-S.repeat)/.25);g.save();g.translate(540,905);g.scale(v,v);rr(-250,-44,500,88,44,RED,CREAM,6);txt('ĐỌC THEO NÀO!',0,5,48,{font:DSP,max:440});g.restore()}}
 // S3 characters
 if(seg(t,S.why-.12,S.trap-.2)){const A=S.why,xs=[295,785];[0,1].forEach(i=>{const a0=i?S.dan:S.yuan,u=back((t-A-i*.12)/.3);if(u<=0)return;const act=t>=a0-.05&&(i||t<S.dan-.1),dim=t>=S.yuan&&!act;card(xs[i]-225,290,450,640,u*(act?1.03:.97),0,CREAM,act?GOLD:'#C9A06A');g.globalAlpha*=dim?.55:1;txt(i?'dàn':'yuán',225,68,74,{py:1,fill:RED});
  const p=cl((t-a0)/1.0),m=i?sm((t-S.danvi-.25)/.8):0;
  if(i){if(m<1){g.save();g.globalAlpha*=1-m;strokes('旦',225,275,330,p,k=>k===4?RED:INK);g.restore()}if(m>0){g.save();g.globalAlpha*=m;const y=mix(330,235,m);for(let j=0;j<12;j++){g.save();g.translate(225,y);g.rotate(j*.5236+t*.5);rr(-6,-128,12,34,6,ORG);g.restore()}circ(225,y,82,ORG);circ(225,y,68,GOLD);rr(70,378,310,22,11,RED);g.restore()}}
  else strokes('元',225,275,330,p,()=>INK);
  const vt=i?S.danvi:S.yuanvi;if(t>=vt){const z=back((t-vt)/.25);txt(i?'ĐÁN':'NGUYÊN',225,488,62,{font:DSP,fill:RED,sc:z});txt(i?'mặt trời mọc':'khởi đầu',225,568,58,{fill:INK,sc:z,max:400})}g.globalAlpha=1;g.restore()});}
 // S4 false friend
 if(seg(t,S.trap-.2,S.vocab-.15)){const q=Q.trap,wt=i=>q.s+q.w[i][0];const u=back((t-q.s)/.25);g.save();g.translate(540,290);g.rotate(-.02);g.scale(u,u);rr(-345,-58,690,116,28,GOLD,INK,8);txt('COI CHỪNG BẪY!',0,6,66,{font:DSP,fill:INK,max:620});g.restore();
  const cj=t>=S.cjvi-.1,r1=back((t-wt(4))/.3),r2=back((t-wt(14))/.3);
  if(r1>0){card(90,390,900,250,r1,0,CREAM,RED);rr(28,28,150,194,26,RED);g.save();const st=(x,y,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?r*.4:r;g.lineTo(x+Math.cos(a)*z,y+Math.sin(a)*z)}g.fillStyle=GOLD;g.fill()};st(103,125,52);g.restore();
   txt('Tết Nguyên Đán',525,62,60,{fill:RED,max:640});if(cj&&t>=S.cj-.05){const z=back((t-S.cj)/.25);txt('= 春节',430,162,112,{font:HAN,fill:INK,sc:z});txt('Chūnjié',735,165,66,{fill:RED,sc:z,max:240})}else if(t>=wt(10))txt('= Tết Âm lịch',525,162,78,{fill:INK,sc:back((t-wt(10))/.2)});g.restore()}
  if(r2>0){g.save();if(cj)g.globalAlpha=.6;card(90,680,900,250,r2,0,CREAM,GOLD);rr(28,28,150,194,26,GOLD);txt('1/1',103,130,70,{font:DSP,fill:RED,max:130});txt('元旦',380,130,140,{font:HAN,fill:INK});if(t>=wt(20))txt('= Tết',705,85,68,{fill:INK,sc:back((t-wt(20))/.2)}),txt('Dương lịch',705,165,68,{fill:RED,sc:back((t-wt(20))/.2),max:330});g.restore();g.restore()}}
 // S5 vocab
 if(seg(t,S.vocab-.15,S.go-.05)){const u=back((t-S.vocab)/.25);g.save();g.translate(540,265);g.scale(u,u);rr(-385,-54,770,108,28,RED,GOLD,8);txt('4 TỪ QUẨY ĐÊM NAY',0,6,58,{font:DSP,fill:GOLD,max:700});g.restore();
  [['跨年','kuànián','đón giao thừa'],['倒计时','dàojìshí','đếm ngược'],['放烟花','fàng yānhuā','bắn pháo hoa'],['干杯','gānbēi','cạn ly']].forEach((v,i)=>{const a=S['v'+(i+1)],z=back((t-a+.05)/.28);if(z<=0)return;const nx=S['v'+(i+2)]??S.go,act=t<nx-.05;card(90,340+i*162,900,148,z*(act?1.035:1),0,act?'#FFF1B8':CREAM,act?RED:'#D9B36A');icon(i,88,74,.86,t);txt(v[0],300,76,v[0].length>2?84:96,{font:HAN,fill:INK});txt(v[1],660,46,54,{py:1,fill:RED,max:430});txt(v[2],660,106,50,{fill:INK,max:430,a:t>=S['v'+(i+1)+'v']-.05?1:0});g.restore()})}
 // S6 countdown
 if(seg(t,S.go-.05,S.boom)){if(t<S.c5-.05){const u=back((t-S.go)/.3);txt('SẴN SÀNG?',540,560,150,{font:DSP,fill:GOLD,st:RED,lw:34,sc:u*(1+beat(t)*.06),max:900})}
  ['c5','c4','c3','c2','c1'].forEach((k,i)=>{const a=S[k]-.04,b=i<4?S['c'+(4-i)]-.04:S.boom;if(!seg(t,a,b))return;const u=(t-a)/(b-a),z=mix(1.9,1,ease(u*3.4));g.globalAlpha=cl(u*8);g.strokeStyle='rgba(255,246,223,.25)';g.lineWidth=30;g.beginPath();g.arc(540,600,330,0,7);g.stroke();g.strokeStyle=GOLD;g.lineCap='round';g.beginPath();g.arc(540,600,330,-Math.PI/2,-Math.PI/2+6.283*(1-u));g.stroke();
   txt(String(5-i),540,560,360,{font:DSP,fill:CREAM,st:RED,lw:46,sc:z});txt(['五','四','三','二','一'][i],455,800,112,{font:HAN,fill:GOLD,st:INK,lw:26,sc:z});txt(['wǔ','sì','sān','èr','yī'][i],625,800,96,{py:1,fill:GOLD,st:INK,lw:26,sc:z});g.globalAlpha=1})}
 // S7 boom
 if(fin&&t<S.wish-.15){const bye=t>=S.bye-.1;if(!bye){hz4(YD,YP,'2027 vui hết nấc!',t,S.boom,610,215,{jump:1,vs:76})}
  else{const s2=S.bye+Q.bye.d*.5,u=sm((t-s2)/.35);['2','0','2'].forEach((d,i)=>txt(d,195+i*225,600-Math.max(0,Math.sin(t*6.6-i*.6))*18,290,{font:DSP,fill:GOLD,st:RED,lw:44}));g.save();g.beginPath();g.rect(750,380,290,440);g.clip();txt('6',870,600-u*430-Math.max(0,Math.sin(t*6.6-1.8))*18,290,{font:DSP,fill:CREAM,st:INK,lw:44});txt('7',870,1030-u*430-Math.max(0,Math.sin(t*6.6-1.8))*18,290,{font:DSP,fill:GOLD,st:RED,lw:44});g.restore()}}
 // S8 wish
 if(seg(t,S.wish-.15,S.cta-.1)){const q=Q.wish,vq=Q.wishvi;txt('祝大家',540,255,96,{font:HAN,fill:GOLD,st:RED,lw:24,sc:back((t-q.s+.1)/.3)});txt('Zhù dàjiā',540,335,48,{py:1,st:INK,lw:14,a:cl((t-q.s)/.3)});
  const n=q.w.length;[['事业顺利','shìyè shùnlì','sự nghiệp hanh thông',.2],['身体健康','shēntǐ jiànkāng','sức khỏe dồi dào',.48],['天天开心','tiāntiān kāixīn','ngày nào cũng vui',.74]].forEach((v,i)=>{const a=q.s+q.d*v[3],z=back((t-a)/.28);if(z<=0)return;const vs=vq.s+[.27,.62,1.72][i]*0+vq.d*[.2,.48,.74][i],act=t<q.s+q.d+.1?t<a+q.d*.27:t>=vs&&t<vs+vq.d*.28;card(100,395+i*195,880,178,z*(act?1.03:1),(i-1)*.008,act?'#FFF1B8':CREAM,act?RED:GOLD);txt(v[0],245,92,94,{font:HAN,fill:RED,max:400});txt(v[1],665,55,48,{py:1,fill:INK,max:400});txt(v[2],665,120,50,{fill:'#A3131F',max:400});g.restore()})}
 // S9 cta
 if(t>=S.cta-.1){const e=t>=S.end-.05,q=Q.cta,wt=i=>q.s+q.w[i][0];
  if(!e){const u=back((t-q.s)/.3);txt('NĂM MỚI',540,300,130,{font:DSP,fill:GOLD,st:RED,lw:32,sc:u,max:900});txt('BẮT ĐẦU TỪ BÂY GIỜ',540,425,82,{font:DSP,fill:CREAM,st:RED,lw:26,sc:back((t-wt(6))/.3),max:940});const z=back((t-wt(12))/.3);if(z>0){card(100,560,880,300,z,-.01);circ(105,105,58,INK);g.drawImage(logo,50,50,110,110);txt('Bạn',190,75,44,{al:'left',fill:'#7A6A80'});const nn=Math.floor(cl((t-wt(14))/1)*4+.001);txt(YD.slice(0,nn).join('')+(((t*2.4)%1)<.5?'|':' '),190,160,104,{al:'left',font:HAN,fill:RED});txt('Bình luận lấy vía 2027',440,255,46,{fill:INK});g.restore()}}
  else{hz4(YD,YP,null,t,S.end,560,215,{jump:1});const z=back((t-S.end-.45)/.35);if(z>0){g.save();g.translate(540,850);g.scale(z,z);rr(-400,-95,800,190,50,INK,GOLD,8);g.drawImage(logo,-375,-80,160,160);txt('Ada Chinese U30+',80,-28,64,{fill:GOLD,max:520});txt('Học ít, dùng nhiều!',80,42,48,{max:520});g.restore()}}}
 if(fin){confetti(t,S.boom);confetti(t,S.end)}if(seg(t,S.ydkl,S.ydkl+5))confetti(t,S.ydkl);
 capt(t);
 const ck=t<S.end;if(ck){g.save();g.globalAlpha=.95;rr(396,72,288,62,31,'rgba(26,15,46,.8)');g.drawImage(logo,402,75,56,56);txt('Ada Chinese',568,105,36,{});g.restore()}
 flash(t,S.ydkl);flash(t,S.boom,.95,.45);flash(t,S.end,.6);const f=cl((D.end-t)/.7);if(f<1){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1-f;g.fillStyle='#17082A';g.fillRect(0,0,W,H)}}
async function init(){D=await(await fetch('timeline.json')).json();for(const q of D.lines){S[q.k]=q.s;Q[q.k]=q}for(const z of'元旦')HZ[z]=await(await fetch('node_modules/hanzi-writer-data/'+z+'.json')).json();
 const im=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s});fox=await im('fox.png');logo=await im('logo.png');CITY=city();const src=await(await fetch('main.js')).text();const u=[...new Set(src+JSON.stringify(D))].join('');
 await Promise.all([document.fonts.load("800 40px 'Baloo 2'",u),document.fonts.load("900 40px 'Nunito'",u),document.fonts.load('40px Bungee',u),document.fonts.load("900 40px 'Noto Sans SC'",u)]);window.ready=1}
window.shot=(t,q=.93)=>{render(t);return c.toDataURL('image/jpeg',q).slice(23)};
window.onerror=(m,_,l)=>{window.err=m+':'+l};init().catch(e=>window.err=String(e.stack));
