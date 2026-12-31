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
const kho={}, anh=n=>kho[n]??='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${HINH[n]}</svg>`);
const img=(n,a='')=>`<img src="${anh(n)}" alt="${a}" draggable="false">`;
const pic=w=>`<div class="pic ${w.n>4?'m':w.n>1?'m2':''}">${img(w.i,w.v).repeat(w.n)}</div>`;
const LOA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zm13-1.5v9a5 5 0 0 0 0-9zm0-4.4v2.2a7 7 0 0 1 0 13.4v2.2a9.200 9.200 0 0 0 0-17.800z"/></svg>';
const loa=(id,c='')=>`<button class="loa ${c}" data-nghe="${id}" aria-label="Nghe">${LOA}</button>`;
const may=new Audio(); let dut=()=>{};
const nghe=(id,nhanh=1)=>new Promise(r=>{dut();dut=r;may.onended=may.onerror=r;may.src=self.TIENG?.[id]?`data:audio/mpeg;base64,${TIENG[id]}`:`audio/${id}.mp3`;may.playbackRate=nhanh;may.play().catch(r)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-nghe]');if(b)nghe(b.dataset.nghe)});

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
function ve(lop,html){phien++;dut();may.pause();document.body.className=lop;app.innerHTML=html;scrollTo(0,0);
  const n=Object.values(S.sao).reduce((a,b)=>a+b,0);$('#sao').hidden=!lop;$('#sao').innerHTML=img('star')+n}
$('#logo').innerHTML=img('panda')+esc(C.ten);
const sao=n=>`<span class="ss" role="img" aria-label="${n} trên 3 sao">${[1,2,3].map(i=>img('star').replace('<img',`<img class="${i>n?'k':''}"`)).join('')}</span>`;

function trangDau(){
  const cua=(k,cl,h,p,pics)=>`<a href="#${k}" class="${cl}"><div><small>${LUA[k].tuoi}</small><h2>${h}</h2><p>${p}</p></div><div class="canh">${pics.map(x=>img(x)).join('')}</div></a>`;
  ve('',`<h1 class="band" style="padding-block:18px;font-size:clamp(28px,4vw,42px)">Con mấy tuổi thì học kiểu ấy</h1><section class="cua">
  ${cua('mam','o1','Mầm vừa chơi vừa nghe','Chưa cần biết chữ. Bé nghe, nhìn hình và chạm.',['panda','watermelon','balloon'])}
  ${cua('nhi','o2','Nhí ghép câu, viết chữ','Phiên âm, thanh điệu, câu ngắn và nét chữ Hán đầu tiên.',['boy','books','pencil'])}
  ${cua('teen','o3','Teen nói chuyện thật','Hội thoại đời thường, ngữ pháp gọn, gõ pinyin và tính giờ.',['graduation-cap','microphone','open-book'])}</section>
  <section class="band"><div class="in"><h2>Lộ trình lớn dần cùng con</h2><div class="cap">
  <div style="--c:#a87400"><b>3–5 tuổi</b><span><b>Con học gì</b>48 từ quanh bé: gia đình, con vật, trái cây, màu sắc, số đếm, bữa ăn, cơ thể, xe cộ.</span><span><b>Con học thế nào</b>Mỗi bài khoảng 5 phút: nghe và nói theo, bắn bóng, đoán bóng, lật hình đôi. Lời dẫn bằng tiếng Việt.</span></div>
  <div style="--c:#0a7c80"><b>6–10 tuổi</b><span><b>Con học gì</b>48 từ và 16 câu về trường lớp, thời gian, thời tiết, mua đồ, sở thích. Tập viết 16 chữ Hán.</span><span><b>Con học thế nào</b>Mỗi bài khoảng 10 phút: thẻ từ, nối cột, nghe thanh điệu, đoàn tàu ghép câu, viết theo nét.</span></div>
  <div style="--c:#b51f2e"><b>11–18 tuổi</b><span><b>Con học gì</b>64 từ, 8 hội thoại, 8 điểm ngữ pháp: trà sữa, hỏi đường, thi cử, ước mơ du học.</span><span><b>Con học thế nào</b>Mỗi bài khoảng 15 phút: đóng vai, sắp xếp câu, gõ pinyin, trả lời nhanh 60 giây, ôn lại từ hay sai.</span></div></div></div></section>${gia()}`);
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
  <p>${S.sai.length?'Từ con hay nhầm: '+S.sai.slice(-12).map(x=>esc(x.h)+' ('+esc(x.v)+')').join(', ')+'.':'Từ con trả lời sai sẽ hiện ở đây để bố mẹ ôn cùng.'}</p><p>Tiến độ được lưu trên chính máy này. Đổi điện thoại thì con học lại từ đầu, mã kích hoạt vẫn dùng được.</p><button class="b w" id="xoa">Xóa tiến độ học</button><details style="margin-top:24px"><summary>Nguồn giọng đọc, hình và nét chữ</summary><p style="margin-top:10px">Giọng đọc từ: Audio-CMN (CC BY-SA 4.0, 2015), Yue Tan, Chen Wang, Nicolas Vion, Hugo Pierre Lopez, đã cắt khoảng lặng và chỉnh âm lượng. Câu và một số từ: MeloTTS (MIT) và Kokoro (Apache-2.0). Lời tiếng Việt: Piper, bộ giọng VAIS-1000 (CC BY 4.0). Hình: Fluent Emoji của Microsoft (MIT). Nét chữ: Hanzi Writer và Make Me a Hanzi (Arphic Public License).</p></details></div></section>${gia()}`);
  noiGia(); let lan=0;$('#xoa').onclick=e=>{if(!lan++)return e.target.textContent='Bấm lần nữa để xóa hẳn';S.sao={};S.sai=[];S.ngay=[];luu();boMe()};
}
function banDo(l){
  const L=BAI[l], sai=S.sai.filter(x=>x.l===l), dau=`<div class="dau"><div><h1>${l==='mam'?'Hôm nay chơi gì nào?':l==='nhi'?'Bản đồ của em':'Bài học'}</h1></div>${sai.length&&l!=='mam'?`<button class="b w" id="on">Ôn ${sai.length} từ hay sai</button>`:''}</div>`;
  const nut=(b,i)=>`<button data-b="${i}" class="${khoa(i)?'kh':''}"><span class="nut">${img(b.i)}${khoa(i)?img('locked','Đang khóa').replace('<img','<img class="khoa"'):''}</span>${b.t}${sao(S.sao[l+i]||0)}</button>`;
  ve(l,dau+(l==='teen'?`<div class="ds">${L.map((b,i)=>`<button data-b="${i}"><b>${b.t}</b><span class="z">${b.w.slice(0,5).map(w=>w.h).join('  ')}</span><span class="r">${khoa(i)?img('locked','Đang khóa'):S.sao[l+i]?sao(S.sao[l+i]):'Học'}</span></button>`).join('')}</div>`:`<div class="duong">${L.map(nut).join('')}</div>`));
  $$('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b;khoa(i)?cong():location.hash=l+'-'+(i+1)});
  if($('#on'))$('#on').onclick=()=>chay(l,'Ôn lại',[(e,x)=>traLoi(e,x,tron(sai).slice(0,10),0)],null);
}
function cong(){ // cổng phụ huynh
  const a=6+(Math.random()*4|0),b=6+(Math.random()*4|0);
  hop.innerHTML=`${img('locked')}<h3>Bài này cần bố mẹ mở</h3><form method="dialog"><label style="margin-top:12px">Bố mẹ tính giúp: ${a} × ${b}<input id="tinh" inputmode="numeric" autocomplete="off"></label><p class="tin"></p><div class="hang"><button class="b">Tiếp tục</button><button class="b w" type="button" id="dong">Quay lại</button></div></form>`;
  $('form',hop).onsubmit=e=>{if(+$('#tinh').value!==a*b){e.preventDefault();$('.tin',hop).textContent='Chưa đúng, thử lại nhé.'}else{location.hash='bo-me';setTimeout(()=>$('#gia').scrollIntoView(),50)}};
  $('#dong').onclick=()=>hop.close();hop.showModal();
}

// ---- chạy một bài: mỗi bước là hàm (ô, x) => Promise ----
function chay(l,ten,buoc,ma){
  ve(l,`<div class="hoc"><div class="thanh"><button class="x" aria-label="Thoát bài">×</button><div><i style="width:0"></i></div></div><section id="san"></section></div>`);
  const p=phien, san=$('#san'), song=()=>p===phien; let loi=0;
  const x={l,song,sai(w){loi++;if(w&&l!=='mam'&&!S.sai.some(s=>s.h===w.h&&s.l===l)){S.sai.push({...w,l});luu()}},
    lac(b){b.classList.remove('lac');void b.offsetWidth;b.classList.add('lac')},
    dan:k=>l==='mam'?nghe(LOI[k]):Promise.resolve(),
    sau:(t='Tiếp tục')=>new Promise(r=>{const b=document.createElement('button');b.className='b';b.textContent=t;b.onclick=r;san.append(b)})};
  $('.x').onclick=()=>location.hash===`#${l}`?banDo(l):location.hash=l;
  (async()=>{
    for(let i=0;i<buoc.length;i++){$('.thanh i').style.width=100*i/buoc.length+'%';san.innerHTML='';scrollTo(0,0);await buoc[i](san,x);if(!song())return}
    const n=l==='mam'||loi<3?3:loi<7?2:1; if(ma)S.sao[ma]=Math.max(n,S.sao[ma]||0); const d=ngay();if(!S.ngay.includes(d))S.ngay.push(d);luu();
    ve(l,`<div class="hoc"><section id="san" class="xong">${img('panda')}<h2>${ma?`Xong bài ${ten}!`:'Ôn xong rồi!'}</h2>${sao(n)}<div class="hang"><button class="b" id="ve">Về bản đồ</button><button class="b w" id="lai">Học lại</button></div></section></div>`);
    x.dan('xong');$('#ve').onclick=()=>location.hash===`#${l}`?banDo(l):location.hash=l;$('#lai').onclick=()=>chay(l,ten,buoc,ma);
  })();
}
const hocTu=(e,x,W)=>new Promise(r=>{let i=0;const ve1=()=>{const w=W[i];e.innerHTML=`<button class="the" data-nghe="${w.a}">${pic(w)}<span class="h">${w.h}</span><span class="p">${w.p}</span><span>${w.v}</span></button><div class="hang"><button class="b w" id="lui" ${i?'':'disabled'}>Lùi</button>${loa(w.a)}<button class="b" id="toi">Tiếp</button></div>`;
    $('#lui').onclick=()=>{i--;ve1();nghe(W[i].a)};$('#toi').onclick=()=>{if(++i<W.length){ve1();nghe(W[i].a)}else r()}};
  ve1();x.dan('hoc').then(()=>x.song()&&i===0&&$('.the',e)&&nghe(W[0].a))});
const MAU=['#e8434f','#2f8fe0','#5fae35','#f08a24','#9a55c4','#0a9aa0'];
async function banBong(e,x,W){let dau=1;
  for(const w of tron(W).slice(0,5)){const o=tron([w,...tron(W.filter(z=>z!==w)).slice(0,3)]);
    e.innerHTML=`${loa(w.a)}<div class="bong">${o.map((z,i)=>`<button style="--c:${MAU[(i+w.h.length*2)%6]};--d:-${i*.7}s" data-i="${i}" aria-label="${z.v}">${pic(z)}</button>`).join('')}</div>`;
    const xong=new Promise(r=>$$('.bong button').forEach(b=>b.onclick=async()=>{if(o[b.dataset.i]===w){$$('.bong button').forEach(z=>z.onclick=null);b.classList.add('no');await nghe(w.a);r()}else{x.sai(w);x.lac(b);nghe(w.a)}}));
    if(dau){dau=0;await x.dan('bong')}if(!x.song())return;nghe(w.a);await xong;if(!x.song())return}
  await x.dan('gioi')}
async function doanBong(e,x,W){let dau=1;
  for(const w of tron(W).slice(0,4)){const o=tron([w,...tron(W.filter(z=>z!==w)).slice(0,2)]);
    e.innerHTML=`<div class="toi">${pic(w)}</div><div class="ba">${o.map((z,i)=>`<button data-i="${i}" aria-label="${z.v}">${pic(z)}</button>`).join('')}</div>`;if(dau){dau=0;x.dan('bongden')}
    await new Promise(r=>$$('.ba button').forEach(b=>b.onclick=async()=>{if(o[b.dataset.i]===w){$$('.ba button').forEach(z=>z.onclick=null);$('.toi').classList.add('ra');await nghe(w.a);await cho(500);r()}else{x.lac(b);x.dan('thu')}}));if(!x.song())return}
}
const latHinh=(e,x,W)=>new Promise(r=>{const c=tron(W).slice(0,3),o=tron([...c,...c]);let mo=[],con=3,ban=0;
  e.innerHTML=`<div class="ba">${o.map((w,i)=>`<button class="up" data-i="${i}" aria-label="Thẻ ${i+1}">${pic(w)}</button>`).join('')}</div>`;x.dan('doi');
  $$('.ba button').forEach(b=>b.onclick=async()=>{if(ban||!b.classList.contains('up'))return;b.classList.remove('up');mo.push(b);const w=o[b.dataset.i];if(mo.length===2)ban=1;await nghe(w.a);if(mo.length<2||mo[1]!==b)return;
    const [m,n]=mo;await cho(350);if(o[m.dataset.i]===o[n.dataset.i]){m.classList.add('xg');n.classList.add('xg');if(!--con){await x.dan('gioi');r()}}else{m.classList.add('up');n.classList.add('up')}mo=[];ban=0})});
const noiCot=(e,x,W)=>new Promise(r=>{const a=tron(W),b=tron(W);let ch=null,con=W.length;
  e.innerHTML=`<h2>Nối chữ Hán với nghĩa</h2><div class="noi">${a.map((w,i)=>`<button data-k="a${i}">${w.h}</button><button data-k="b${i}">${b[i].v}</button>`).join('')}</div>`;
  $$('.noi button').forEach(n=>n.onclick=()=>{const k=n.dataset.k[0],w=(k==='a'?a:b)[n.dataset.k.slice(1)];if(k==='a')nghe(w.a);
    if(!ch||ch.k===k){if(ch)ch.n.setAttribute('aria-pressed',false);ch={k,w,n};n.setAttribute('aria-pressed',true);return}
    ch.n.setAttribute('aria-pressed',false);if(ch.w===w){for(const z of[n,ch.n]){z.classList.add('xg');z.disabled=true}if(!--con)setTimeout(r,700)}else{x.sai(ch.k==='a'?ch.w:w);x.lac(n)}ch=null})});
// đổi thanh điệu để tạo đáp án nhiễu
const DAU=['āáǎà','ēéěè','īíǐì','ōóǒò','ūúǔù','ǖǘǚǜ'];
function nhieu(p){const o=new Set([p]),v=[...p].map((c,i)=>[c,i]).filter(([c])=>DAU.some(d=>d.includes(c)));while(o.size<3){const [c,i]=v[Math.random()*v.length|0],d=DAU.find(d=>d.includes(c));o.add([...p].map((z,j)=>j===i?d[Math.random()*4|0]:z).join(''))}return tron(o)}
async function thanh(e,x,W){for(const w of tron(W).slice(0,5)){
  e.innerHTML=`<h2>Nghe kỹ thanh điệu rồi chọn</h2>${loa(w.a)}<div class="chon tt">${nhieu(w.p).map(p=>`<button>${p}</button>`).join('')}</div>`;nghe(w.a);
  await new Promise(r=>$$('.chon button').forEach(b=>b.onclick=async()=>{if(b.textContent===w.p){$$('.chon button').forEach(z=>z.onclick=null);b.classList.add('dung');await nghe(w.a);r()}else{x.sai(w);x.lac(b);nghe(w.a)}}));if(!x.song())return}}
async function ghep(e,x,A){for(const s of A){const T=s.t.filter(t=>t[1]),cuoi=s.t.at(-1)[0];let i=0;const o=tron(T);
  e.innerHTML=`<h2>${esc(s.v)}</h2>${loa(s.a)}<div class="tau">${x.l==='nhi'?img('locomotive'):''}</div><div class="hang">${o.map(t=>`<button class="mt">${t[0]}<small>${t[1]}</small></button>`).join('')}</div>`;
  await new Promise(r=>$$('.mt').forEach(b=>b.onclick=async()=>{const t=o[$$('.mt').indexOf(b)];const dau=s.t.findIndex((z,k)=>s.t.slice(0,k).filter(y=>y[1]).length===i&&z[1]);
    if(t[0]!==T[i][0]){x.sai();x.lac(b);return}b.disabled=true;i++;const sau=s.t[dau+1],q=sau&&!sau[1]?sau[0]:'';$('.tau').insertAdjacentHTML('beforeend',`<span class="toa">${t[0]}${q}<small>${t[1]}</small></span>`);
    if(i===T.length){await nghe(s.a);await cho(500);r()}}));if(!x.song())return}}
async function tapViet(e,x,A){for(const c of A){
  e.innerHTML=`<h2>Viết chữ ${c.h} (<i class="py">${c.p}</i>) theo từng nét</h2><div class="viet" id="o"></div><div class="hang"><button class="b w" id="mau">Xem mẫu</button><button class="b w" id="qua">Bỏ qua</button></div>`;
  const o=$('#o'),z=o.clientWidth,w=HanziWriter.create(o,c.h,{width:z,height:z,padding:z*.07,strokeColor:'#b51f2e',outlineColor:'#ecd9cf',drawingColor:'#2a1712',drawingWidth:z/16,highlightColor:'#e0a800',showCharacter:false,delayBetweenStrokes:180,charDataLoader:(h,ok)=>ok(NET[h])});
  await new Promise(r=>{const thi=()=>w.quiz({showHintAfterMisses:2,onComplete:()=>setTimeout(r,900)});$('#mau').onclick=()=>{w.cancelQuiz();w.animateCharacter({onComplete:()=>x.song()&&w.hideCharacter({onComplete:thi})})};$('#qua').onclick=r;thi()});if(!x.song())return}}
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
  await new Promise(r=>{const ket=async()=>{$('form',e).onsubmit=v=>v.preventDefault();$('#qua').disabled=true;$('.tin',e).textContent=w.p;await nghe(w.a);await cho(600);r()};$('form',e).onsubmit=v=>{v.preventDefault();if(bo(g.value)===bo(w.p))ket();else{x.sai(w);x.lac(g);$('.tin',e).textContent='Chưa đúng, thử lại nhé.'}};$('#qua').onclick=()=>{x.sai(w);ket()}});if(!x.song())return}}
async function traLoi(e,x,W,giay){const het=giay?Date.now()+giay*1000:0,tat=[...BAI[x.l].flatMap(b=>b.w)];let dung=0,q=0;
  for(const w of tron(giay?[...W,...W]:W)){if(het&&Date.now()>het)break;q++;const kh=tron(tat.filter(z=>z.h!==w.h&&z.v!==w.v).filter((z,i,a)=>a.findIndex(y=>y.v===z.v)===i)).slice(0,3);
    e.innerHTML=`<h2>${giay?'Trả lời nhanh':'Nghe rồi chọn nghĩa'}</h2>${giay?'<p id="gio"></p>':''}<div class="hang"><span class="h" ${x.l==='nhi'?'style="color:#fff"':''}>${w.h}</span>${loa(w.a)}</div><div class="chon">${tron([w,...kh]).map(z=>`<button>${esc(z.v)}</button>`).join('')}</div>`;nghe(w.a);
    await new Promise(r=>{const t=giay&&setInterval(()=>{const s=Math.ceil((het-Date.now())/1000);if(!x.song())clearInterval(t);else if(s<=0){clearInterval(t);r()}else if($('#gio'))$('#gio').textContent=`Còn ${s} giây, đúng ${dung} câu`},200);let sai=0;
      $$('.chon button').forEach(b=>b.onclick=async()=>{if(b.textContent===w.v){$$('.chon button').forEach(z=>z.onclick=null);b.classList.add('dung');if(!sai){dung++;if(!giay)S.sai=S.sai.filter(s=>!(s.h===w.h&&s.l===x.l));luu()}clearInterval(t);await cho(450);r()}else{sai=1;x.sai(w);x.lac(b)}})});if(!x.song())return}
  if(giay){e.innerHTML=`<h2>Đúng ${dung} trên ${q} câu</h2>`;await x.sau()}}
function moBai(l,i){const b=BAI[l][i],W=b.w;if(khoa(i)){banDo(l);return cong()}
  const B={mam:[(e,x)=>hocTu(e,x,W),(e,x)=>banBong(e,x,W),b.t==='Màu sắc'?null:(e,x)=>doanBong(e,x,W),(e,x)=>latHinh(e,x,W)],
    nhi:[(e,x)=>hocTu(e,x,W),(e,x)=>noiCot(e,x,W),(e,x)=>thanh(e,x,W),(e,x)=>ghep(e,x,b.s||[]),(e,x)=>tapViet(e,x,b.c||[])],
    teen:[(e,x)=>bangTu(e,x,W),(e,x)=>hoiThoai(e,x,b.d),(e,x)=>nguPhap(e,x,b.g),(e,x)=>ghep(e,x,b.s),(e,x)=>goPy(e,x,W),(e,x)=>tapViet(e,x,b.c),(e,x)=>traLoi(e,x,W,60)]}[l].filter(Boolean);
  chay(l,b.t,B,l+i)}

async function di(){if(hop.open)hop.close();const h=location.hash.slice(1),m=h.match(/^(mam|nhi|teen)(?:-(\d+))?$/);
  if(h.startsWith('ma-')){try{goi=await xemMa(h.slice(3));S.ma=h.slice(3);luu()}catch{}location.hash='bo-me';return}
  if(m){const i=m[2]-1;m[2]&&BAI[m[1]][i]?moBai(m[1],i):banDo(m[1])}else if(h==='bo-me')boMe();else trangDau()}
addEventListener('hashchange',di);
(async()=>{if(S.ma)try{goi=await xemMa(S.ma)}catch{}di()})();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
