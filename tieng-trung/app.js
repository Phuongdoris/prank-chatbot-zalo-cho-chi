'use strict';
{
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)], app=$('#app'), hop=$('#hop'), C=CAU_HINH;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'), tron=a=>{a=[...a];for(let i=a.length;i--;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cho=ms=>new Promise(r=>setTimeout(r,ms)), tien=n=>n.toLocaleString('vi-VN')+'đ', ngay=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const LUA={mam:{t:'Mầm',tuoi:'3–5 tuổi'},nhi:{t:'Nhí',tuoi:'6–10 tuổi'},teen:{t:'Teen',tuoi:'11–18 tuổi'}};

// ---- lưu trên máy ----
const KEY='tieng-trung-nhi'; let S={sao:{},sai:[],ngay:[],ma:''};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const luu=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};

// ---- hình và tiếng ----
const img=(n,a='')=>`<img src="${anh(n)}" alt="${a}" draggable="false">`;
const pic=w=>`<div class="pic ${w.n>4?'m':w.n>1?'m2':''}">${img(w.i,w.v).repeat(w.n)}</div>`;
const LOA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zm13-1.5v9a5 5 0 0 0 0-9zm0-4.4v2.2a7 7 0 0 1 0 13.4v2.2a9.200 9.200 0 0 0 0-17.800z"/></svg>';
const loa=(id,c='')=>`<button class="loa ${c}" data-nghe="${id}" aria-label="Nghe">${LOA}</button>`;
const may=new Audio(); let dut=()=>{};
const nghe=(id,nhanh=1)=>new Promise(r=>{dut();dut=r;may.onended=may.onerror=r;may.src=self.TIENG?.[id]?`data:audio/mpeg;base64,${TIENG[id]}`:`audio/${id}.mp3`;may.playbackRate=nhanh;may.play().catch(r)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-nghe]');if(b)nghe(b.dataset.nghe)});

// ---- âm hiệu, nhạc nền, pháo giấy ----
let ac=null,tieng=null;
const mo=()=>{if(!ac){const A=self.AudioContext||self.webkitAudioContext;if(A){ac=new A();tieng=ac.createGain();tieng.gain.value=.05;tieng.connect(ac.destination)}}ac?.resume?.()};
function not(f,t=0,d=.18,v=.16,k='sine',ra=ac?.destination){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=k;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ra);o.start(n);o.stop(n+d+.02);return o}
const keu={dung(){[659,784,1047].forEach((f,i)=>not(f,i*.08,.3,.14,'triangle'))},sai(){not(240,0,.16,.12,'triangle');not(180,.13,.22,.12,'triangle')},no(){const o=not(700,0,.14,.25,'square');o?.frequency.exponentialRampToValueAtTime(90,ac.currentTime+.12)},nhay(){const o=not(300,0,.3,.14,'triangle');o?.frequency.exponentialRampToValueAtTime(900,ac.currentTime+.25)},vo(){for(const f of [1100,1700,2300])not(f,0,.05,.09,'square')},cham(){not(880,0,.07,.05)},tach(){not(1300,0,.04,.05,'square')},thang(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>not(f,i*.13,.4,.15,'triangle'))}};
const GD=[0,4,2,4,5,4,2,1,0,2,4,5,4,2,1,2,3,5,4,3,2,1,2,0],TH=[523,587,659,784,880,1047];let nv=0;
setInterval(()=>{if(ac&&S.nhac!==0&&!document.hidden&&/mam|nhi/.test(document.body.className)){not(TH[GD[nv%GD.length]],0,.7,1,'sine',tieng);if(nv%4===0)not(TH[GD[nv%GD.length]]/4,0,1.1,.8,'triangle',tieng);nv++}},380);
const MAUP=['#ff5d6c','#ffc93c','#4fc3ff','#7ed481','#b48cff','#ff9ac0'];
function phao(n=36,x=innerWidth/2,y=innerHeight*.45,xa=1){const f=document.createElement('div');f.className='phao';f.innerHTML=Array.from({length:n},(_,i)=>{const g=Math.random()*6.28,r=(60+Math.random()*260)*xa;return `<i style="left:${x}px;top:${y}px;background:${MAUP[i%6]};--x:${Math.cos(g)*r}px;--y:${Math.sin(g)*r-60*xa}px;--q:${Math.random()*720}deg;border-radius:${i%3?3:50}px"></i>`}).join('');document.body.append(f);setTimeout(()=>f.remove(),1300)}
document.addEventListener('pointerdown',e=>{mo();if(/mam|nhi|nha/.test(document.body.className)){keu.cham();phao(7,e.clientX,e.clientY,.25)}});

// ---- mã kích hoạt: chữ ký ECDSA, app chỉ giữ khóa công khai ----
let goi=null; const tho=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt());
async function xemMa(ma){
  if(!C.khoaCongKhai) throw Error('App chưa mở bán nên chưa nhận mã.');
  const [d,k]=ma.replace(/\s/g,'').split('.'); let ok=false,o;
  try{const key=await crypto.subtle.importKey('raw',tho(C.khoaCongKhai),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    ok=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,tho(k),new TextEncoder().encode(d)); o=JSON.parse(new TextDecoder().decode(tho(d)))}catch{}
  if(!ok) throw Error('Mã chưa đúng. Bố mẹ chép lại đủ cả dòng mã nhé.');
  if(o.han<ngay()) throw Error('Mã này đã hết hạn ngày '+o.han.split('-').reverse().join('/')+'.');
  return o;
}
const khoa=i=>i>=C.hocThu&&!goi;

// ---- khung ----
let phien=0;
// họa tiết bay: mây, bướm, diều, cánh hoa
const BAY={nha:['cloud','butterfly','kite','cloud','red-paper-lantern','honeybee'],mam:['butterfly','cloud','honeybee','cherry-blossom','cloud','balloon'],nhi:['cherry-blossom','cloud','kite','red-paper-lantern','cherry-blossom','cloud']};
const bay=l=>BAY[l]?BAY[l].map((n,i)=>`<span class="bay k${i%3}" style="top:${[8,20,34,13,46,27][i]}%;--t:${[34,19,26,44,23,31][i]}s;--d:-${[4,11,19,30,8,21][i]}s;--s:${[74,42,58,96,40,64][i]}px">${n==='cloud'?manh(may1(5,70,1.250),220,170):`<img src="${anh(n)}" alt="">`}</span>`).join(''):'';
function ve(lop,html,nen=''){phien++;dut();may.pause();document.body.className=lop;$('#nen').innerHTML=nen+bay(lop.split(' ')[0]);app.innerHTML=html;scrollTo(0,0);
  const n=Object.values(S.sao).reduce((a,b)=>a+b,0),be=/mam|nhi/.test(lop);$('#sao').hidden=!lop||/nha/.test(lop);$('#sao').innerHTML=img('star')+n;$('#nhac').hidden=!be}
const nutNhac=()=>{$('#nhac').setAttribute('aria-pressed',S.nhac!==0);$('#nhac').innerHTML=img('musical-notes')+(S.nhac!==0?'Nhạc bật':'Nhạc tắt')};$('#nhac').onclick=()=>{S.nhac=S.nhac===0?1:0;luu();nutNhac()};
$('#logo').innerHTML=img('panda')+esc(C.ten);
nutNhac();
const sao=n=>`<span class="ss" role="img" aria-label="${n} trên 3 sao">${[1,2,3].map(i=>img('star').replace('<img',`<img class="${i>n?'k':''}"`)).join('')}</span>`;

const khinh=(a,b)=>`<svg class="kk" viewBox="0 0 220 300" aria-hidden="true"><path d="M110 6c62 0 102 42 102 98 0 50-44 82-66 112H74C52 186 8 154 8 104 8 48 48 6 110 6z" fill="${a}"/><path d="M110 6c24 0 40 44 40 98 0 46-14 82-20 112H90c-6-30-20-66-20-112 0-54 16-98 40-98z" fill="${b}"/><path d="M164 22c30 18 48 46 48 82 0 50-44 82-66 112h-14c40-44 68-110 32-194z" fill="#0001"/><ellipse cx="52" cy="70" rx="13" ry="28" transform="rotate(24 52 70)" fill="#fff8"/><path d="M76 216l8 34M144 216l-8 34" stroke="#8d5a35" stroke-width="4"/><path d="M74 212h72v9H74z" fill="#fff"/><path d="M76 248h68l-8 44q-26 8-52 0z" fill="#d08f52"/><path d="M72 244h76v12H72z" fill="#a9683a"/></svg>`;
function trangDau(){
  const cua=(k,ten,a,b,hinh,p)=>`<a href="#${k}" class="kc ${k}">${khinh(a,b)}<span class="ch"><b>${LUA[k].tuoi}</b><strong>${ten}</strong></span><span class="hk">${hinh}</span><em>${p}</em></a>`;
  ve('nha',`<section class="cua"><h1 aria-label="Vui học tiếng Trung">${['Vui','học','tiếng','Trung'].map((w,i)=>`<span aria-hidden="true" style="--c:${['#ff4d5e','#ff9d1e','#1fa7e8','#8a5be0'][i]};--d:${i*.15}s">${w}</span>`).join(' ')}</h1>
  <div class="kcs">${cua('mam','Mầm','#ff6f7f','#ffb3bd',gauBong(),'Nghe, nhìn, chơi')}${cua('nhi','Nhí','#ffc02e','#ffe48a',nguoi('gai'),'Săn kho báu')}${cua('teen','Teen','#2ba6e6','#9adcff',nguoi('trai'),'Nói chuyện thật')}</div>
  <div class="chao">${gauBong('vay')}</div></section>
  <section class="band"><div class="in"><h2>Lộ trình lớn dần cùng con</h2><div class="cap">
  <div style="--c:#a87400"><b>3–5 tuổi</b><span><b>Con học gì</b>48 từ quanh bé: gia đình, con vật, trái cây, màu sắc, số đếm, bữa ăn, cơ thể, xe cộ.</span><span><b>Con học thế nào</b>Mỗi bài khoảng 5 phút: tìm bạn trốn sau bụi cây, nhảy đập gạch, bắn bóng bay, lật hình, vỗ tay theo nhịp. Gấu Bông dẫn chuyện bằng tiếng Việt.</span></div>
  <div style="--c:#0a7c80"><b>6–10 tuổi</b><span><b>Con học gì</b>48 từ, 8 hoạt cảnh và 16 câu về trường lớp, thời gian, thời tiết, mua đồ, sở thích. Tập viết 16 chữ Hán.</span><span><b>Con học thế nào</b>Mỗi bài khoảng 12 phút: xem hoạt cảnh và đóng vai, đào vàng, bắn bóng, đoàn tàu ghép câu, vòng quay nhiệm vụ, tập viết.</span></div>
  <div style="--c:#b51f2e"><b>11–18 tuổi</b><span><b>Con học gì</b>64 từ, 8 hội thoại, 8 điểm ngữ pháp: trà sữa, hỏi đường, thi cử, ước mơ du học.</span><span><b>Con học thế nào</b>Mỗi bài khoảng 15 phút: đóng vai, sắp xếp câu, gõ pinyin, trả lời nhanh 60 giây, ôn lại từ hay sai.</span></div></div></div></section>${gia()}`,PHONG.dongco());
  noiGia();
}
let chon='nam';
const gia=()=>{const tk=C.giaThang*12-C.giaNam;return `<section class="band kem" id="gia"><div class="in"><h2>Một gói, học cả ba lứa tuổi</h2><p style="margin-top:10px">${C.hocThu} bài đầu ở mỗi lứa tuổi luôn miễn phí. Bài mới thêm trong thời gian gói còn hạn là con được học luôn.</p>
<div class="gia"><button data-goi="thang" aria-pressed="false">Theo tháng<strong>${tien(C.giaThang)}</strong>mỗi tháng, muốn dừng thì không đóng tiếp</button><button data-goi="nam" aria-pressed="true"><em>Tiết kiệm ${tien(tk)}</em><strong>${tien(C.giaNam)}</strong>cho 12 tháng, tính ra ${tien(C.giaNam/12)} mỗi tháng</button></div><div class="tra" id="tra"></div>
<form id="kich" style="margin-top:28px"><label>Đã có mã kích hoạt<input id="ma" autocomplete="off" placeholder="Dán mã vào đây"></label><button class="b">Mở khóa cho con</button><p class="tin" id="tin" role="status" style="margin-top:12px">${goi?tinGoi():''}</p></form></div></section>`};
const tinGoi=()=>`Đang mở khóa cho ${esc(goi.ten)}, đến hết ngày ${goi.han.split('-').reverse().join('/')}.`;
function vietQR(so,nd){ // chuẩn EMVCo của NAPAS
  const f=(i,v)=>i+String(v.length).padStart(2,'0')+v, N=C.nganHang;
  let s=f('00','01')+f('01','12')+f('38',f('00','A000000727')+f('01',f('00',N.bin)+f('01',N.soTaiKhoan))+f('02','QRIBFTTA'))+f('53','704')+f('54',String(so))+f('58','VN')+f('62',f('08',nd))+'6304';
  let c=0xffff;for(const x of s){c^=x.charCodeAt()<<8;for(let i=8;i--;)c=(c&0x8000?c<<1^0x1021:c<<1)&0xffff}
  return s+c.toString(16).toUpperCase().padStart(4,'0');
}
function noiGia(){
  const tra=()=>{const N=C.nganHang,so=chon==='nam'?C.giaNam:C.giaThang,co=N.bin&&N.soTaiKhoan,nd=('HOC '+(chon==='nam'?'NAM ':'THANG ')+(S.dt||'').replace(/\D/g,'')).trim();let qr='<div class="no">Mã QR hiện ở đây khi app mở bán</div>';
    if(co){const q=qrcode(0,'M');q.addData(vietQR(so,nd));q.make();qr=q.createSvgTag({scalable:true})}
    $$('[data-goi]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.goi===chon));$('#qr').innerHTML=qr;
    $('#ck').innerHTML=co?`Chuyển <b>${tien(so)}</b> tới <b>${esc(N.soTaiKhoan)}</b>, ${esc(N.tenNganHang)}, ${esc(N.chuTaiKhoan)}.<br>Nội dung: <b>${esc(nd)}</b><br>Rồi gửi biên lai qua Zalo <b>${esc(C.zalo)}</b> để nhận mã kích hoạt.`:'App chưa mở bán. Bố mẹ cho con học thử các bài miễn phí trước nhé.'};
  $('#tra').innerHTML=`<div id="qr"></div><div><label>Số điện thoại của bố mẹ<input id="dt" inputmode="tel" autocomplete="tel" value="${esc(S.dt||'')}"></label><p id="ck"></p></div>`;
  $('#dt').oninput=e=>{S.dt=e.target.value;luu();tra()};$$('[data-goi]').forEach(b=>b.onclick=()=>{chon=b.dataset.goi;tra()});tra();
  $('#kich').onsubmit=async e=>{e.preventDefault();const v=$('#ma').value;try{goi=await xemMa(v);S.ma=v;luu();$('#ma').value='';$('#tin').textContent='';$('#tin').innerHTML=tinGoi()}catch(x){$('#tin').textContent=x.message}};
}
function boMe(){
  const bai=Object.keys(S.sao), tu=bai.reduce((n,k)=>{const [,l,i]=k.match(/^([a-z]+)(\d+)$/);return n+(BAI[l]?.[i]?.w.length||0)},0);
  ve('',`<section class="band"><div class="in"><h1>Góc bố mẹ</h1><div class="tk"><div><b>${bai.length}</b>bài đã xong</div><div><b>${tu}</b>từ đã học</div><div><b>${S.ngay.length}</b>ngày có học</div><div><b>${S.sai.length}</b>từ cần ôn</div></div>
  <p>${S.sai.length?'Từ con hay nhầm: '+S.sai.slice(-12).map(x=>esc(x.h)+' ('+esc(x.v)+')').join(', ')+'.':'Từ con trả lời sai sẽ hiện ở đây để bố mẹ ôn cùng.'}</p><p>Tiến độ được lưu trên chính máy này. Đổi điện thoại thì con học lại từ đầu, mã kích hoạt vẫn dùng được.</p><button class="b w" id="xoa">Xóa tiến độ học</button><details style="margin-top:24px"><summary>Nguồn giọng đọc, hình và nét chữ</summary><p style="margin-top:10px">Giọng đọc từ: Audio-CMN (CC BY-SA 4.0, 2015), Yue Tan, Chen Wang, Nicolas Vion, Hugo Pierre Lopez, đã cắt khoảng lặng, chỉnh âm lượng và nâng thành giọng trẻ em. Câu và một số từ: MeloTTS (MIT) và Kokoro (Apache-2.0). Lời tiếng Việt: Piper, bộ giọng VAIS-1000 (CC BY 4.0). Hình: Fluent Emoji của Microsoft (MIT). Nét chữ: Hanzi Writer và Make Me a Hanzi (Arphic Public License).</p></details></div></section>${gia()}`);
  noiGia(); let lan=0;$('#xoa').onclick=e=>{if(!lan++)return e.target.textContent='Bấm lần nữa để xóa hẳn';S.sao={};S.sai=[];S.ngay=[];luu();boMe()};
}
// chặng trên bản đồ: [ngang, dọc] theo %, màn rộng và màn hẹp
const CHANG={r:[[12,25],[33,17],[55,25],[77,18],[86,51],[64,60],[42,54],[17,64]],h:[[27,7],[71,16],[30,28],[72,39],[29,51],[70,62],[28,74],[66,85]]};
function duongDi(P){let d=`M${P[0]}`;for(let i=1;i<P.length;i++){const [a,b]=P[i-1],[c,e]=P[i];d+=` C${a+(c-a)*.5} ${b+3} ${c-(c-a)*.5} ${e-3} ${c} ${e}`}return d}
function banDo(l){
  const L=BAI[l], sai=S.sai.filter(x=>x.l===l), on=sai.length&&l!=='mam'?`<button class="b w" id="on">Ôn ${sai.length} từ hay sai</button>`:'';
  if(l==='teen')ve(l,`<div class="dau"><h1>Bài học</h1>${on}</div><div class="ds">${L.map((b,i)=>`<button data-b="${i}"><b>${b.t}</b><span class="z">${b.w.slice(0,5).map(w=>w.h).join('  ')}</span><span class="r">${khoa(i)?img('locked','Đang khóa'):S.sao[l+i]?sao(S.sao[l+i]):'Học'}</span></button>`).join('')}</div>`);
  else{
    const toi=Math.max(0,L.findIndex((b,i)=>!S.sao[l+i]&&!khoa(i))), k=matchMedia('(max-width:760px)').matches?'h':'r', P=CHANG[k];
    const nut=(b,i)=>`<button data-b="${i}" class="chang ${khoa(i)?'kh':''} ${i===toi?'toi':''}" style="left:${P[i][0]}%;top:${P[i][1]}%;--d:${i*.23}s"><span class="nut">${img(b.i)}<i>${i+1}</i>${khoa(i)?`<img class="khoa" src="${anh('locked')}" alt="Đang khóa">`:''}</span><b>${b.t}</b>${S.sao[l+i]?sao(S.sao[l+i]):''}${i===toi?`<span class="gt">${gauBong('vay')}</span>`:''}</button>`;
    const kho=l==='nhi'?`<div class="kb la">${laBan}</div><div class="kb th">${manh(thap(75,190,1.1),150,200)}</div><div class="kb da">${manh(dao(90,190,1.5),190,200)}</div><div class="kb ru">${ruong}</div>`:`<div class="kb ru">${manh(vat('wrapped-gift',10,10,180))}</div>`;
    ve(l+' bando',`<div class="dau"><h1>${l==='mam'?'Đi chơi với gấu Bông':'Hành trình tìm kho báu'}</h1>${on}</div><div class="bd ${l}">${l==='nhi'?banDoKho():''}<svg class="di" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${duongDi(P)}" vector-effect="non-scaling-stroke"/></svg>${kho}${L.map(nut).join('')}</div>`,l==='mam'?PHONG.dongco():PHONG.ho());
    if(l==='mam'&&!daChao&&ac){daChao=1;nghe(LOI.chao)}
  }
  $$('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b;khoa(i)?cong():location.hash=l+'-'+(i+1)});
  if($('#on'))$('#on').onclick=()=>chay(l,'Ôn lại',[{t:'Ôn từ',i:'memo',f:(e,x)=>traLoi(e,x,tron(sai).slice(0,10),0)}],null);
}
let daChao=0, veHep=matchMedia('(max-width:760px)');veHep.onchange=()=>/bando/.test(document.body.className)&&banDo(document.body.className.split(' ')[0]);
function cong(){ // cổng phụ huynh
  const a=6+(Math.random()*4|0),b=6+(Math.random()*4|0);
  hop.innerHTML=`${img('locked')}<h3>Bài này cần bố mẹ mở</h3><form method="dialog"><label style="margin-top:12px">Bố mẹ tính giúp: ${a} × ${b}<input id="tinh" inputmode="numeric" autocomplete="off"></label><p class="tin"></p><div class="hang"><button class="b">Tiếp tục</button><button class="b w" type="button" id="dong">Quay lại</button></div></form>`;
  $('form',hop).onsubmit=e=>{if(+$('#tinh').value!==a*b){e.preventDefault();$('.tin',hop).textContent='Chưa đúng, thử lại nhé.'}else{location.hash='bo-me';setTimeout(()=>$('#gia').scrollIntoView(),50)}};
  $('#dong').onclick=()=>hop.close();hop.showModal();
}

// ---- chạy một bài: mỗi bước là hàm (ô, x) => Promise ----
function chay(l,ten,buoc,ma){
  ve(l+' hocbai',`<div class="hoc"><div class="thanh"><button class="x" aria-label="Về bản đồ">${img('house')}</button><strong>${ten}</strong></div><div class="muc" role="tablist">${buoc.map((b,i)=>`<button role="tab" data-m="${i}">${img(b.i)}<span>${b.t}</span></button>`).join('')}</div><section id="san"></section></div>${l==='teen'?'':`<div id="ban">${gauBong()}<span id="loi" role="status"></span></div>`}`,l==='teen'?'':`<div class="bot">${'<i></i>'.repeat(7)}</div>`);
  const p=phien, san=$('#san'), xongB=new Set(); let loi=0,luot=0,KH=['Giỏi quá!','Hay quá!','Tuyệt vời!'];
  const gau=(c,t)=>{const g=$('#ban .gau');if(!g)return;g.classList.remove('nhay','buon');void g.getBoundingClientRect();g.classList.add(c);$('#loi').textContent=t;$('#loi').classList.toggle('hien',!!t);clearTimeout(gau.h);gau.h=setTimeout(()=>$('#loi')?.classList.remove('hien'),1500)};
  const tao=q=>({l,song:()=>p===phien&&q===luot,
    dung(b){keu.dung();gau('nhay',KH[Math.random()*3|0]);if(b){const r=b.getBoundingClientRect();phao(18,r.x+r.width/2,r.y+r.height/2,.5)}},
    sai(w){loi++;keu.sai();gau('buon','Thử lại nhé');if(w&&l!=='mam'&&!S.sai.some(s=>s.h===w.h&&s.l===l)){S.sai.push({...w,l});luu()}},
    lac(b){b.classList.remove('lac');void b.getBoundingClientRect();b.classList.add('lac')},
    dan:k=>l!=='teen'&&LOI[k]?nghe(LOI[k]):Promise.resolve(),
    sau:(t='Tiếp tục')=>new Promise(r=>{const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=r;san.append(b)})});
  $('.x').onclick=()=>location.hash===`#${l}`?banDo(l):location.hash=l;
  const tu=async i=>{const q=++luot,x=tao(q);dut();may.pause();
    for(;i<buoc.length;i++){$$('.muc button').forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.classList.toggle('roi',xongB.has(k));if(k===i){const m=b.parentNode;m.scrollLeft=b.offsetLeft-m.clientWidth/2+b.offsetWidth/2}});
      san.innerHTML='';san.className='m'+i;scrollTo(0,0);await buoc[i].f(san,x);if(!x.song())return;xongB.add(i)}
    const n=xongB.size<buoc.length?1:l==='mam'||loi<4?3:loi<9?2:1; if(ma)S.sao[ma]=Math.max(n,S.sao[ma]||0); const d=ngay();if(!S.ngay.includes(d))S.ngay.push(d);luu();
    ve(l+' hocbai',`<div class="hoc"><section id="san" class="xong">${l==='teen'?`<img src="${anh('trophy')}" alt="">`:gauBong('nhay lien')}<h2>${ma?`Xong bài ${ten}!`:'Ôn xong rồi!'}</h2>${sao(n)}${n===1&&xongB.size<buoc.length?'<p>Chơi đủ các mục để được 3 sao.</p>':''}<div class="hang"><button class="b" id="ve">Về bản đồ</button><button class="b w" id="lai">Chơi lại</button></div></section></div>`,l==='teen'?'':PHONG.dongco());
    keu.thang();phao(70);setTimeout(()=>phao(50),500);if(l!=='teen')nghe(LOI.xong);$('#ve').onclick=()=>location.hash===`#${l}`?banDo(l):location.hash=l;$('#lai').onclick=()=>chay(l,ten,buoc,ma)};
  $$('.muc button').forEach(b=>b.onclick=()=>tu(+b.dataset.m)); tu(0);
}
const hocTu=(e,x,W)=>new Promise(r=>{let i=0;const ve1=()=>{const w=W[i];e.innerHTML=`<div class="sk"><button class="the" data-nghe="${w.a}" key="${i}">${pic(w)}<span class="h">${w.h}</span><span class="p">${w.p}</span><span class="v">${w.v}</span></button></div><div class="hang"><button class="b w" id="lui" ${i?'':'disabled'}>Lùi</button>${loa(w.a)}<button class="b" id="toi">Tiếp</button></div><div class="cham">${W.map((_,k)=>`<i class="${k<=i?'r':''}"></i>`).join('')}</div>`;
    $('#lui').onclick=()=>{i--;ve1();nghe(W[i].a)};$('#toi').onclick=()=>{if(++i<W.length){ve1();nghe(W[i].a)}else r()}};
  ve1();x.dan('hoc').then(()=>x.song()&&i===0&&$('.the',e)&&nghe(W[0].a))});
const BUI=(c,d)=>manh(`<path d="M10 120a34 34 0 0 1 14-62 44 44 0 0 1 66-34 46 46 0 0 1 76 28 36 36 0 0 1 22 68z" fill="${c}"/><path d="M10 120q90-6 178 0a36 36 0 0 0 4-50q-20 40-90 34T8 80a34 34 0 0 0 2 40z" fill="${d}"/><circle cx="62" cy="52" r="6" fill="#fff"/><circle cx="112" cy="44" r="6" fill="#ffd23c"/><circle cx="146" cy="76" r="6" fill="#ff9ac0"/>`,200,122);
// bé 3-5: các bạn trốn sau bụi cây
async function timBan(e,x,W,nen){const O=tron(W),VT=[[17,34],[50,28],[83,35],[17,76],[50,80],[83,76]];
  e.innerHTML=`<div class="khung canh tim">${PHONG[nen]()}${O.map((w,i)=>`<button class="tron" data-i="${i}" style="left:${VT[i][0]}%;top:${VT[i][1]}%;--d:-${i*.6}s" aria-label="${w.v}"><span>${pic(w)}</span>${BUI(i%2?'#6fca62':'#4fb56a',i%2?'#58b04d':'#3b9c57')}</button>`).join('')}</div>${loa('')}`;
  const L=$('.loa',e);await x.dan('tim');
  for(const w of tron(W).slice(0,5)){if(!x.song())return;L.dataset.nghe=w.a;nghe(w.a);
    await new Promise(r=>$$('.tron',e).forEach(b=>b.onclick=async()=>{if(O[b.dataset.i]===w){$$('.tron',e).forEach(z=>z.onclick=null);b.classList.add('ra');keu.nhay();x.dung(b);await nghe(w.a);await cho(450);b.classList.remove('ra');r()}else{x.sai(w);x.lac(b);nghe(w.a)}}))}
  if(x.song())await x.dan('hay')}
// nhảy đập gạch
async function dapGach(e,x,W){let dau=1,diem=0;const be=x.l==='mam',Q=tron(W).slice(0,5);
  for(const w of Q){const o=tron([w,...tron(W.filter(z=>z!==w)).slice(0,2)]);
    e.innerHTML=`<div class="khung gach">${phong(troi('#7cc9ff','#d9f3ff')+may1(120,90,1)+may1(760,60,1.2)+'<path d="M0 470q200-90 420-20t480-20 300 30v240H0z" fill="#a5e08a"/>')}<div class="dat"></div>
    <div class="de">${be?'':`<span>${w.v}</span>`}${loa(w.a,'s')}</div><div class="diem">${Q.map((_,i)=>`<img src="${anh('star')}" alt="" class="${i<diem?'':'k'}">`).join('')}</div>
    ${o.map((z,i)=>`<button class="vien" data-i="${i}" style="left:${20+i*30}%" aria-label="${be?z.v:z.h}">${be?pic(z):`<b>${z.h}</b><small>${z.p}</small>`}</button>`).join('')}<div class="chay" style="left:${dau?50:50}%">${be?gauBong():nguoi('trai')}</div></div>`;
    const c=$('.chay',e);
    const xong=new Promise(r=>$$('.vien',e).forEach(b=>b.onclick=async()=>{if(c.dataset.ban)return;c.dataset.ban=1;c.style.left=b.style.left;await cho(380);c.classList.add('len');keu.nhay();await cho(230);
      if(o[b.dataset.i]===w){b.classList.add('trung');b.innerHTML=`<img src="${anh('coin')}" alt="">`;x.dung(b);diem++;await nghe(w.a);await cho(250);r()}else{x.sai(w);x.lac(b);await cho(250);c.classList.remove('len');delete c.dataset.ban;nghe(w.a)}}));
    if(dau){dau=0;await x.dan('nhay')}if(!x.song())return;nghe(w.a);await xong;if(!x.song())return}}
const MAU=[['#ff5d6c','#d93f52'],['#39a9f0','#1f86cc'],['#62c462','#439f45'],['#ffa52e','#e08410'],['#a974e8','#8650c8'],['#1fbfb8','#0f9a94']];
// bóng bay lên trời
async function banBong(e,x,W){let dau=1;const be=x.l==='mam';
  for(const w of tron(W).slice(0,5)){const o=tron([w,...tron(W.filter(z=>z!==w)).slice(0,3)]);
    e.innerHTML=`<div class="khung troibong">${phong(troi('#ffc4dc','#fff3d6')+may1(80,120,1.2)+may1(820,220,1)+may1(420,420,1.4,.8)+may1(960,560,1.1,.7))}<div class="de">${loa(w.a,'s')}<span>Nghe rồi bắn bóng</span></div>${o.map((z,i)=>`<button class="qb" style="left:${14+i*24}%;--t:${[9,11,8.5,10][i]}s;--d:-${[3,7,1.5,5][i]}s" data-i="${i}" aria-label="${z.v}">${manh(`<path d="M100 8c50 0 82 36 82 84 0 52-44 92-74 104h-16C62 184 18 144 18 92 18 44 50 8 100 8z" fill="${MAU[(i+w.p.length)%6][0]}"/><path d="M150 24c22 16 32 40 32 68 0 52-44 92-74 104h-8c60-40 82-110 50-172z" fill="${MAU[(i+w.p.length)%6][1]}"/><path d="M90 194h20l6 14H84z" fill="${MAU[(i+w.p.length)%6][1]}"/><path d="M100 208q-16 26 0 50t0 40" stroke="#fff" stroke-width="3" fill="none"/><ellipse cx="54" cy="56" rx="11" ry="20" transform="rotate(30 54 56)" fill="#fff9"/>`,200,300)}<span>${be?pic(z):`<b>${z.h}</b>`}</span></button>`).join('')}</div>`;
    const xong=new Promise(r=>$$('.qb',e).forEach(b=>b.onclick=async()=>{if(o[b.dataset.i]===w){$$('.qb',e).forEach(z=>z.onclick=null);keu.no();x.dung(b);b.classList.add('vo');await nghe(w.a);await cho(200);r()}else{x.sai(w);x.lac($('span',b));nghe(w.a)}}));
    if(dau){dau=0;await x.dan('bong')}if(!x.song())return;nghe(w.a);await xong;if(!x.song())return}
  await x.dan('tuyet')}
const latHinh=(e,x,W)=>new Promise(r=>{const c=tron(W).slice(0,3),o=tron([...c,...c]);let mo=[],con=3,ban=0;
  e.innerHTML=`<div class="ba">${o.map((w,i)=>`<button class="lat up" data-i="${i}" aria-label="Thẻ ${i+1}"><span class="mt1">${pic(w)}</span><span class="mt2">${img('panda')}</span></button>`).join('')}</div>`;x.dan('doi');
  $$('.lat',e).forEach(b=>b.onclick=async()=>{if(ban||!b.classList.contains('up'))return;b.classList.remove('up');mo.push(b);const w=o[b.dataset.i];if(mo.length===2)ban=1;await nghe(w.a);if(mo.length<2||mo[1]!==b)return;
    const [m,n]=mo;await cho(350);if(o[m.dataset.i]===o[n.dataset.i]){x.dung(n);m.classList.add('xg');n.classList.add('xg');if(!--con){await x.dan('gioi');r()}}else{keu.sai();m.classList.add('up');n.classList.add('up')}mo=[];ban=0})});
// vỗ tay theo nhịp
async function voTay(e,x,W){e.innerHTML=`<div class="vt"><div class="the nho"></div><div class="nhip">${'<i></i>'.repeat(4)}</div><button class="vo" aria-label="Vỗ tay">${img('clapping-hands')}</button></div>`;
  const T=$('.the',e),N=$$('.nhip i',e),V=$('.vo',e),vo=()=>{keu.vo();V.classList.remove('dap');void V.offsetWidth;V.classList.add('dap')};V.onclick=()=>{vo();const r=V.getBoundingClientRect();phao(10,r.x+r.width/2,r.y+r.height/2,.35)};
  await x.dan('votay');
  for(const w of W){for(let k=0;k<2;k++){if(!x.song())return;T.innerHTML=`${pic(w)}<span class="h">${w.h}</span><span class="p">${w.p}</span>`;x.lac(T);nghe(w.a);
      for(let n=0;n<4;n++){N.forEach((z,q)=>z.classList.toggle('r',q===n));if(n>1)vo();else keu.tach();await cho(430);if(!x.song())return}}}
  await x.dan('hay')}
// hoạt cảnh hai nhân vật
async function hoatCanh(e,x,h){const TEN={trai:'Tiểu An',gai:'Tiểu Mỹ',ban:'Cô bán hàng'};let i=-1,vai='',luot=0;
  e.innerHTML=`<div class="khung canh hc">${PHONG[h.n]()}<div class="nv A">${nguoi(h.A)}</div><div class="nv B">${nguoi(h.B)}</div><div class="bt"></div></div><div class="hang"><button class="b" id="nghe1">Nghe bài khóa</button><button class="b w" id="tung">Từng câu</button><button class="b w vai" data-r="A" aria-pressed="false">Đóng vai ${TEN[h.A]}</button><button class="b w vai" data-r="B" aria-pressed="false">Đóng vai ${TEN[h.B]}</button></div>`;
  const O=$('.bt',e),hien=async k=>{i=k;const d=h.d[k],toi=vai===d.r;$$('.nv',e).forEach(n=>n.classList.toggle('noi1',n.classList.contains(d.r)));
    O.className='bt '+d.r;O.innerHTML=`<small>${TEN[h[d.r]]}</small><div class="z ${toi?'giau':''}">${d.t.map(t=>`<span class="${t[1]?'':'d'}"><i>${t[1]}</i>${t[0]}</span>`).join('')}</div><p>${esc(d.v)}</p>`;
    if(toi){const b=document.createElement('button');b.className='b';b.textContent='Con nói xong rồi';O.append(b);await new Promise(r=>b.onclick=r);b.remove();$('.z',O).classList.remove('giau')}
    await nghe(d.a);$$('.nv',e).forEach(n=>n.classList.remove('noi1'))};
  const ca=async()=>{const q=++luot;for(let k=0;k<h.d.length;k++){if(!x.song()||q!==luot)return;await hien(k);if(q!==luot)return;await cho(350)}if(vai&&x.song())x.dung(O)};
  $('#nghe1').onclick=ca;$('#tung').onclick=()=>{luot++;hien((i+1)%h.d.length)};
  $$('.vai',e).forEach(b=>b.onclick=()=>{vai=vai===b.dataset.r?'':b.dataset.r;$$('.vai',e).forEach(z=>z.setAttribute('aria-pressed',z.dataset.r===vai));ca()});
  ca();await x.sau('Chơi tiếp');luot++}
// đào vàng: móc đung đưa, bấm để thả
async function daoVang(e,x,W){let dau=1,diem=0;
  for(const w of tron(W).slice(0,4)){const o=tron([w,...tron(W.filter(z=>z!==w)).slice(0,3)]),VT=[[20,58],[38,83],[62,85],[80,63]];
    e.innerHTML=`<div class="khung dao">${phong0('<path d="M0 0h1200v170H0z" fill="#9adcff"/>'+may1(120,30,.8)+may1(880,20,.9)+'<path d="M0 160q300-24 600 0t600 0v540H0z" fill="#b9744a"/><path d="M0 160q300-24 600 0t600 0v26q-300-24-600 0t-600 0z" fill="#7ccf5e"/><path d="M0 380q300 50 600 0t600 10v310H0z" fill="#9c5c39"/><path d="M0 560q300-40 600 10t600-10v140H0z" fill="#824829"/><g fill="#d79a6c"><circle cx="90" cy="260" r="12"/><circle cx="420" cy="300" r="9"/><circle cx="820" cy="270" r="13"/><circle cx="1080" cy="330" r="10"/><circle cx="560" cy="640" r="12"/></g>')}<div class="de"><span>${w.v}</span>${loa(w.a,'s')}</div><div class="diem">${[0,1,2,3].map(i=>`<img src="${anh('coin')}" alt="" class="${i<diem?'':'k'}">`).join('')}</div>
    <div class="tho">${gauBong()}</div><div class="day"><svg viewBox="-24 0 48 44" aria-hidden="true"><path d="M0 0v12M-16 40Q-26 16 0 12 26 16 16 40M-16 40l8-6M16 40l-8-6" stroke="#4c4458" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    ${o.map((z,i)=>`<div class="vang" data-i="${i}" style="left:${VT[i][0]}%;top:${VT[i][1]}%">${manh('<path d="M24 96L8 58 36 20l52-14 62 14 40 42-14 44-56 20-62-8z" fill="#ffc62e"/><path d="M190 62l-14 44-56 20-62-8-34-22 70 8 60-16z" fill="#e59b12"/><path d="M36 20l52-14 10 22-46 18z" fill="#fff0a6"/>',200,130)}<b>${z.h}</b></div>`).join('')}</div><button class="b to" id="tha">Thả móc</button>`;
    const K=$('.dao',e),D=$('.day',e),V=$$('.vang',e);if(dau){dau=0;nghe(w.a)}else nghe(w.a);
    await new Promise(r=>{let t0=performance.now(),pha=0,g=0,dai=0,trung=null,tr=t0;$('#tha').onclick=()=>{if(!pha){pha=1;keu.tach()}};K.onclick=v=>{if(!v.target.closest('.loa'))$('#tha').onclick()};
      const chay=n=>{if(!x.song()||!D.isConnected)return;const dt=Math.min(40,n-tr);tr=n;const R=K.clientWidth,H=K.clientHeight,ox=R/2,oy=H*.24,goc=H*.09;
        if(!pha){g=Math.sin((n-t0)/900)*66;dai=goc}else if(pha===1){dai+=dt*H*.0012;const X=ox-Math.sin(g*Math.PI/180)*dai,Y=oy+Math.cos(g*Math.PI/180)*dai;
          trung=V.find(v=>!v.hidden&&Math.hypot(v.offsetLeft-X,v.offsetTop-Y)<v.offsetWidth*.42);if(trung||Y>H||X<0||X>R)pha=2}
        else{dai-=dt*H*(trung?.0007:.0016);if(trung){trung.style.left=ox-Math.sin(g*Math.PI/180)*dai+'px';trung.style.top=oy+Math.cos(g*Math.PI/180)*dai+'px'}
          if(dai<=goc){if(trung){const i=+trung.dataset.i;if(o[i]===w){diem++;trung.hidden=true;x.dung(K.querySelector('.tho'));nghe(w.a).then(()=>cho(300)).then(r);return}x.sai(w);nghe(w.a);trung.style.left=VT[i][0]+'%';trung.style.top=VT[i][1]+'%';trung=null}pha=0;t0=n-Math.asin(g/66)*900}}
        D.style.transform=`rotate(${g}deg)`;D.style.height=dai+'px';requestAnimationFrame(chay)};requestAnimationFrame(chay)});if(!x.song())return}}
// vòng quay nhiệm vụ
async function vongQuay(e,x,W){const NV=['Đọc to từ này 3 lần','Nói nghĩa tiếng Việt của từ này','Làm động tác cho bố mẹ đoán từ này','Nói một câu có từ này','Đọc từ này thật nhỏ rồi thật to'],M=['#ff9fb2','#ffe08a','#a8e6b0','#a5dcff','#cdb8ff','#ffc79a'];let goc=0;
  e.innerHTML=`<div class="vqs"><div class="vq"><div class="banh" style="background:conic-gradient(${M.map((c,i)=>`${c} ${i*60}deg ${i*60+60}deg`).join()})">${W.map((w,i)=>`<b style="transform:rotate(${i*60+30}deg) translateY(calc(-1*var(--bk)))">${w.h}</b>`).join('')}</div><i class="kim"></i></div><div class="the nv1"><h2>Quay để nhận nhiệm vụ</h2></div></div><button class="b to" id="quay">Quay</button>`;
  const B=$('.banh',e),N=$('.nv1',e),Q=$('#quay');
  for(let k=0;k<3;k++){Q.hidden=false;await new Promise(r=>Q.onclick=r);if(!x.song())return;Q.hidden=true;const i=Math.random()*6|0;goc+=1440+(360-(goc%360))+(360-(i*60+30));B.style.transform=`rotate(${goc}deg)`;
    for(let t=0;t<16;t++){keu.tach();await cho(60+t*t*.9)}await cho(500);if(!x.song())return;const w=W[i];
    N.innerHTML=`${pic(w)}<span class="h">${w.h}</span><span class="p">${w.p}</span><h2>${NV[Math.random()*NV.length|0]}</h2><div class="hang">${loa(w.a,'s')}<button class="b" id="duoc">Con làm được rồi</button></div>`;nghe(w.a);
    await new Promise(r=>$('#duoc').onclick=r);if(!x.song())return;x.dung(N);N.innerHTML=k<2?'<h2>Quay tiếp nào!</h2>':'<h2>Xong cả ba nhiệm vụ!</h2>'}
  await cho(700)}
// đổi thanh điệu để tạo đáp án nhiễu
const DAU=['āáǎà','ēéěè','īíǐì','ōóǒò','ūúǔù','ǖǘǚǜ'];
function nhieu(p){const o=new Set([p]),v=[...p].map((c,i)=>[c,i]).filter(([c])=>DAU.some(d=>d.includes(c)));while(o.size<3){const [c,i]=v[Math.random()*v.length|0],d=DAU.find(d=>d.includes(c));o.add([...p].map((z,j)=>j===i?d[Math.random()*4|0]:z).join(''))}return tron(o)}
async function thanh(e,x,W){for(const w of tron(W).slice(0,5)){
  e.innerHTML=`<h2>Nghe kỹ thanh điệu rồi chọn</h2>${loa(w.a)}<div class="chon tt">${nhieu(w.p).map(p=>`<button>${p}</button>`).join('')}</div>`;nghe(w.a);
  await new Promise(r=>$$('.chon button').forEach(b=>b.onclick=async()=>{if(b.textContent===w.p){$$('.chon button').forEach(z=>z.onclick=null);b.classList.add('dung');x.dung(b);await nghe(w.a);r()}else{x.sai(w);x.lac(b);nghe(w.a)}}));if(!x.song())return}}
async function ghep(e,x,A){for(const s of A){const T=s.t.filter(t=>t[1]),cuoi=s.t.at(-1)[0];let i=0;const o=tron(T);
  e.innerHTML=`<h2>${esc(s.v)}</h2>${loa(s.a)}<div class="tau">${x.l==='nhi'?img('locomotive'):''}</div><div class="hang">${o.map(t=>`<button class="mt">${t[0]}<small>${t[1]}</small></button>`).join('')}</div>`;
  await new Promise(r=>$$('.mt').forEach(b=>b.onclick=async()=>{const t=o[$$('.mt').indexOf(b)];const dau=s.t.findIndex((z,k)=>s.t.slice(0,k).filter(y=>y[1]).length===i&&z[1]);
    if(t[0]!==T[i][0]){x.sai();x.lac(b);return}b.disabled=true;i++;const sau=s.t[dau+1],q=sau&&!sau[1]?sau[0]:'';$('.tau').insertAdjacentHTML('beforeend',`<span class="toa">${t[0]}${q}<small>${t[1]}</small></span>`);
    if(i<T.length)keu.cham();if(i===T.length){x.dung($('.tau',e));$('.tau',e).classList.add('chay1');await nghe(s.a);await cho(500);r()}}));if(!x.song())return}}
async function tapViet(e,x,A){for(const c of A){
  e.innerHTML=`<h2>Viết chữ ${c.h} (<i class="py">${c.p}</i>) theo từng nét</h2><div class="viet" id="o"></div><div class="hang"><button class="b w" id="mau">Xem mẫu</button><button class="b w" id="qua">Bỏ qua</button></div>`;
  const o=$('#o'),z=o.clientWidth,w=HanziWriter.create(o,c.h,{width:z,height:z,padding:z*.07,strokeColor:'#b51f2e',outlineColor:'#ecd9cf',drawingColor:'#2a1712',drawingWidth:z/16,highlightColor:'#e0a800',showCharacter:false,delayBetweenStrokes:180,charDataLoader:(h,ok)=>ok(NET[h])});
  await new Promise(r=>{const thi=()=>w.quiz({showHintAfterMisses:2,onComplete:()=>{x.dung(o);setTimeout(r,900)}});$('#mau').onclick=()=>{w.cancelQuiz();w.animateCharacter({onComplete:()=>x.song()&&w.hideCharacter({onComplete:thi})})};$('#qua').onclick=r;thi()});if(!x.song())return}}
async function bangTu(e,x,W){e.innerHTML=`<h2>Từ mới</h2><div class="tu">${W.map(w=>`<div>${loa(w.a,'s')}<span><b>${w.h}</b><span>${w.p}</span><br>${w.v}</span></div>`).join('')}</div>`;await x.sau('Vào hội thoại')}
async function hoiThoai(e,x,D){
  const cau=(d,i)=>`<div class="cau ${d.r}" data-i="${i}">${loa(d.a,'s')}<div><div class="z">${d.t.map(t=>`<span class="${t[1]?'':'d'}"><i>${t[1]}</i>${t[0]}</span>`).join('')}</div><p>${esc(d.v)}</p></div></div>`;
  e.innerHTML=`<div class="hang"><button class="b" id="ca">Nghe cả đoạn</button><button class="b w" id="py" aria-pressed="true">Pinyin</button><button class="b w" id="vi" aria-pressed="true">Nghĩa</button><button class="b w vai" data-r="A" aria-pressed="false">Đóng vai A</button><button class="b w vai" data-r="B" aria-pressed="false">Đóng vai B</button></div><div class="thoai">${D.map(cau).join('')}</div><p id="nhac" role="status"></p>`;
  const th=$('.thoai'),bat=(b,c)=>b.onclick=()=>{const o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);th.classList.toggle(c,!o)};bat($('#py'),'kopy');bat($('#vi'),'kovi');
  $('#ca').onclick=async()=>{const p=phien;for(const d of D){if(p!==phien||!e.contains(th))return;await nghe(d.a)}};
  $$('.vai').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-pressed')!=='true';$$('.vai').forEach(z=>z.setAttribute('aria-pressed',z===b&&o));$$('.cau').forEach(c=>c.classList.toggle('an',o&&c.classList.contains(b.dataset.r)));$('#nhac').textContent=o?'Nhìn nghĩa tiếng Việt, tự nói câu của mình, rồi bấm vào câu để đối chiếu.':''});
  $$('.cau>div').forEach(d=>d.onclick=()=>{const c=d.parentNode;if(c.classList.contains('an')){c.classList.remove('an');nghe(D[c.dataset.i].a)}});
  await x.sau()}
async function nguPhap(e,x,g){e.innerHTML=`<div class="np"><h2>${g[0]}</h2><p>${esc(g[1])}</p></div>`;await x.sau('Luyện ngay')}
const bo=s=>s.toLowerCase().replace(/ü|v/g,'u').normalize('NFD').replace(/[^a-z]/g,'');
async function goPy(e,x,W){for(const w of tron(W).slice(0,5)){
  e.innerHTML=`<h2>Gõ pinyin, không cần dấu</h2><div class="h">${w.h}</div><p>${w.v}</p><form class="hang"><input id="go" aria-label="Pinyin" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin:0;width:240px"><button class="b">Kiểm tra</button><button class="b w" type="button" id="qua">Xem đáp án</button></form><p class="tin" role="status"></p>`;const g=$('#go');g.focus();
  await new Promise(r=>{const ket=async(ok)=>{if(ok)x.dung(g);$('form',e).onsubmit=v=>v.preventDefault();$('#qua').disabled=true;$('.tin',e).textContent=w.p;await nghe(w.a);await cho(600);r()};$('form',e).onsubmit=v=>{v.preventDefault();if(bo(g.value)===bo(w.p))ket(1);else{x.sai(w);x.lac(g);$('.tin',e).textContent='Chưa đúng, thử lại nhé.'}};$('#qua').onclick=()=>{x.sai(w);ket()}});if(!x.song())return}}
async function traLoi(e,x,W,giay){const het=giay?Date.now()+giay*1000:0,tat=[...BAI[x.l].flatMap(b=>b.w)];let dung=0,q=0;
  for(const w of tron(giay?[...W,...W]:W)){if(het&&Date.now()>het)break;q++;const kh=tron(tat.filter(z=>z.h!==w.h&&z.v!==w.v).filter((z,i,a)=>a.findIndex(y=>y.v===z.v)===i)).slice(0,3);
    e.innerHTML=`<h2>${giay?'Trả lời nhanh':'Nghe rồi chọn nghĩa'}</h2>${giay?'<p id="gio"></p>':''}<div class="hang"><span class="h">${w.h}</span>${loa(w.a)}</div><div class="chon">${tron([w,...kh]).map(z=>`<button>${esc(z.v)}</button>`).join('')}</div>`;nghe(w.a);
    await new Promise(r=>{const t=giay&&setInterval(()=>{const s=Math.ceil((het-Date.now())/1000);if(!x.song())clearInterval(t);else if(s<=0){clearInterval(t);r()}else if($('#gio'))$('#gio').textContent=`Còn ${s} giây, đúng ${dung} câu`},200);let sai=0;
      $$('.chon button').forEach(b=>b.onclick=async()=>{if(b.textContent===w.v){$$('.chon button').forEach(z=>z.onclick=null);b.classList.add('dung');keu.dung();if(!sai){dung++;if(!giay)S.sai=S.sai.filter(s=>!(s.h===w.h&&s.l===x.l));luu()}clearInterval(t);await cho(450);r()}else{sai=1;x.sai(w);x.lac(b)}})});if(!x.song())return}
  if(giay){e.innerHTML=`<h2>Đúng ${dung} trên ${q} câu</h2>`;await x.sau()}}
function moBai(l,i){const b=BAI[l][i],W=b.w;if(khoa(i)){banDo(l);return cong()}
  const m=(t,i,f)=>({t,i,f}),NEN=['nha','congvien','dongco','ho','dongco','cho','phong','dongco'];
  const B=l==='mam'?[m('Từ mới','seedling',(e,x)=>hocTu(e,x,W)),m('Tìm bạn','magnifying-glass-tilted-left',(e,x)=>timBan(e,x,W,NEN[i])),m('Đập gạch','brick',(e,x)=>dapGach(e,x,W)),m('Bóng bay','balloon',(e,x)=>banBong(e,x,W)),m('Lật hình','puzzle-piece',(e,x)=>latHinh(e,x,W)),m('Vỗ tay','clapping-hands',(e,x)=>voTay(e,x,W))]
   :l==='nhi'?[m('Từ mới','seedling',(e,x)=>hocTu(e,x,W)),m('Hoạt cảnh','speech-balloon',(e,x)=>hoatCanh(e,x,b.h)),m('Đập gạch','brick',(e,x)=>dapGach(e,x,W)),m('Bóng bay','balloon',(e,x)=>banBong(e,x,W)),m('Thanh điệu','musical-note',(e,x)=>thanh(e,x,W)),m('Đào vàng','coin',(e,x)=>daoVang(e,x,W)),m('Đoàn tàu','locomotive',(e,x)=>ghep(e,x,b.s)),m('Vòng quay','ferris-wheel',(e,x)=>vongQuay(e,x,W)),m('Tập viết','pencil',(e,x)=>tapViet(e,x,b.c))]
   :[m('Từ mới','seedling',(e,x)=>bangTu(e,x,W)),m('Hội thoại','speech-balloon',(e,x)=>hoiThoai(e,x,b.d)),m('Ngữ pháp','light-bulb',(e,x)=>nguPhap(e,x,b.g)),m('Ghép câu','brick',(e,x)=>ghep(e,x,b.s)),m('Gõ pinyin','keyboard',(e,x)=>goPy(e,x,W)),m('Tập viết','pencil',(e,x)=>tapViet(e,x,b.c)),m('Tính giờ','stopwatch',(e,x)=>traLoi(e,x,W,60))];
  chay(l,b.t,B,l+i)}

async function di(){if(hop.open)hop.close();const h=location.hash.slice(1),m=h.match(/^(mam|nhi|teen)(?:-(\d+))?$/);
  if(h.startsWith('ma-')){try{goi=await xemMa(h.slice(3));S.ma=h.slice(3);luu()}catch{}location.hash='bo-me';return}
  if(m){const i=m[2]-1;m[2]&&BAI[m[1]][i]?moBai(m[1],i):banDo(m[1])}else if(h==='bo-me')boMe();else trangDau()}
addEventListener('hashchange',di);
(async()=>{if(S.ma)try{goi=await xemMa(S.ma)}catch{}di()})();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
