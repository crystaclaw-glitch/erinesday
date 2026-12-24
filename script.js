// ✏️ UBAH DI SINI SAJA: semua tampilan umur & nama otomatis ikut berubah
const BIRTHDAY_CONFIG={name:"Erine",day:16,month:12,reasons:16,nickname:"My Favorite Girl",birthdayMessage:"Another beautiful chapter begins.",music:"music/lagu.mp3",musicVolume:.6};
const D=BIRTHDAY_CONFIG.day,R=BIRTHDAY_CONFIG.reasons,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rnd=a=>a[Math.random()*a.length|0],vib=n=>navigator.vibrate&&navigator.vibrate(n);
$$('[data-rn]').forEach(e=>e.textContent=R);$$('[data-name]').forEach(e=>e.textContent=BIRTHDAY_CONFIG.name);$$('[data-nick]').forEach(e=>e.textContent=BIRTHDAY_CONFIG.nickname);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('show'),Math.max(3000,m.length*60))}
// confetti
const cv=$('#cf'),x=cv.getContext('2d');let Q=[],run=0;const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
function burst(px,py,n=80){const cols=['#8b1d2c','#d9a7ab','#f2e8d3','#d4af6a','#fff'];for(let i=0;i<n;i++)Q.push({x:px,y:py,vx:(Math.random()-.5)*14,vy:-Math.random()*12-3,r:Math.random()*6+4,c:cols[i%5],a:1,t:Math.random()*6,vt:(Math.random()-.5)*.3,h:Math.random()<.35});if(!run){run=1;loop()}}
function loop(){x.clearRect(0,0,cv.width,cv.height);Q=Q.filter(p=>p.a>.02);Q.forEach(p=>{p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.t+=p.vt;p.a-=.007;x.save();x.globalAlpha=Math.max(p.a,0);x.translate(p.x,p.y);x.rotate(p.t);x.fillStyle=p.c;if(p.h){x.font=p.r*3+'px serif';x.fillText('♥',0,0)}else x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6);x.restore()});Q.length?requestAnimationFrame(loop):run=0}
const mid=()=>burst(innerWidth/2,innerHeight/2,120);
setInterval(()=>{if(document.hidden)return;const h=document.createElement('span');h.className='fh';h.textContent=rnd(['♥','♡','✦']);const d=7+Math.random()*6;h.style.cssText=`left:${Math.random()*100}%;font-size:${12+Math.random()*16}px;animation-duration:${d}s;--dx:${(Math.random()-.5)*120}px`;$('#fx').appendChild(h);setTimeout(()=>h.remove(),d*1000)},900);
function pop(px,py,t){const e=document.createElement('span');e.className='pp';e.textContent=t||rnd(['♥','✨','🎀','🌹','💖']);e.style.left=px+'px';e.style.top=py+'px';document.body.appendChild(e);setTimeout(()=>e.remove(),1000)}
addEventListener('pointerdown',e=>{if(!e.target.closest('.dg,#ui,#mus'))pop(e.clientX,e.clientY)});
// slides
const S=$$('.slide');let c=0;const dots=$('#dots');S.forEach((_,i)=>{const b=document.createElement('b');b.onclick=()=>go(i);dots.appendChild(b)});
function go(n){if(n<0||n>=S.length)return;c=n;S.forEach((s,i)=>{s.classList.toggle('active',i==n);s.classList.toggle('before',i<n);s.classList.toggle('after',i>n)});[...dots.children].forEach((b,i)=>b.classList.toggle('on',i==n));$('#prev').disabled=n==0;$('#next').disabled=n==S.length-1;if(n==0)countUp();vib(10)}
$('#prev').onclick=()=>go(c-1);$('#next').onclick=()=>go(c+1);$('#rp').onclick=()=>go(0);
addEventListener('keydown',e=>{if(e.key=='ArrowRight')go(c+1);if(e.key=='ArrowLeft')go(c-1)});
let tx=0;addEventListener('touchstart',e=>tx=e.target.closest('.dg,#lm')?null:e.touches[0].clientX,{passive:true});addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>70)go(c+(d<0?1:-1))});
// slide 1
function countUp(){const nv=$('#nv'),t0=performance.now();(function f(t){const p=Math.min((t-t0)/1500,1);nv.textContent=Math.round(D*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
$('#num').onclick=e=>{const n=$('#num');n.classList.remove('bn');void n.offsetWidth;n.classList.add('bn');burst(e.clientX,e.clientY,50);vib(20);if(e.target.closest('#cut'))toast(BIRTHDAY_CONFIG.birthdayMessage+' ✨')};
// slide 2 calendar
const now=new Date(),BM=BIRTHDAY_CONFIG.month-1,BY=now.getFullYear(),dm=new Date(BY,BM+1,0).getDate(),fd=new Date(BY,BM,1).getDay();
$('#mo').textContent=new Date(BY,BM,1).toLocaleDateString('id-ID',{month:'long',year:'numeric'});
// pesan kalender: urutan = tanggal 1 sampai 31
const MS=["I genuinely wish you nothing but the best.", "I hope life continues to be kind to you.", "May you find happiness in everything you do.", "I hope you achieve everything you've been working towards.", "Please take good care of yourself.", "I will always appreciate the memories we shared.", "I hope life brings you endless opportunities.", "You deserve every bit of happiness that comes your way.", "I sincerely hope everything works out for you.", "May your future be filled with beautiful possibilities.", "I hope you find peace in every chapter of your life.", "Never stop growing into the person you aspire to be.", "I wish you success in everything you pursue.", "I hope you always have reasons to be grateful.", "Despite everything, I still wish you well.", "Today is your day! I'm sorry this message is coming a little late, but I still wanted to take a moment to wish you all the best.", "I hope you find comfort in the little things.", "Thank you for the moments that once meant so much.", "I hope your efforts lead you to something meaningful.", "May happiness find its way into your life.", "I sincerely hope you never settle for less than you deserve.", "I hope you continue to discover beautiful things about life.", "May every challenge lead you to something better.", "I wish you nothing but peace and fulfillment.", "I hope you remain happy with the choices you make.", "Some memories will always be worth appreciating.", "I hope the future holds wonderful things for you.", "May you always find the strength to move forward.", "I'm grateful that our paths crossed.", "I hope you become everything you've always wanted to be.", "Wishing you a lifetime of happiness and success."];
let g='';['M','S','S','R','K','J','S'].forEach(d=>g+=`<span class="w">${d}</span>`);for(let i=0;i<fd;i++)g+='<span class="w"></span>';for(let d=1;d<=dm;d++)g+=`<span ${d==D?'class="td" data-td':''}>${d}</span>`;$('#gr').innerHTML=g;
$$('#gr span:not(.w)').forEach(s=>s.onclick=e=>{toast(MS[+s.textContent-1]);if(s.hasAttribute('data-td'))mid();else pop(e.clientX,e.clientY,'♥')});
$('#hb').onclick=()=>{toast('The sweetest soul, edisi tanggal '+D+' 🌹');burst(innerWidth/2,innerHeight/2,40)};
// slide 3 wish
const cake=$('#cake');let lit=0;
$('#mw').onclick=e=>{if(lit)return;lit=1;cake.classList.add('lit');$('#bl').classList.add('show');burst(e.clientX,e.clientY,40);toast('Lilinnya menyala. Pejamkan mata, buat satu permintaan 🕯️')};
cake.onclick=()=>{if(!lit)$('#mw').click()};
function blow(){if(!lit||cake.classList.contains('out'))return;cake.classList.add('out');$('#bl').classList.remove('show');setTimeout(()=>{mid();$('#wm').classList.add('show')},500)}
$('#bl').onclick=blow;
$('#mic').onclick=async()=>{if(!lit)$('#mw').click();try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),ac=new AudioContext(),an=ac.createAnalyser(),d=new Uint8Array(an.fftSize);ac.createMediaStreamSource(st).connect(an);toast('Tiup pelan ke mic 🌬️');(function t(){an.getByteTimeDomainData(d);let m=0;d.forEach(v=>m=Math.max(m,Math.abs(v-128)));if(m>70){blow();st.getTracks().forEach(k=>k.stop());return}if(!cake.classList.contains('out'))requestAnimationFrame(t)})()}catch(e){toast('Mic tidak tersedia, pakai tombol saja ♡')}};
$$('[data-t]').forEach(e=>e.addEventListener('click',ev=>{toast(e.dataset.t);pop(ev.clientX,ev.clientY,'✨')}));
// slide 4 heart film
$('#hw').onclick=e=>{$('.hp').classList.toggle('col');burst(e.clientX,e.clientY,40);toast($('.hp').classList.contains('col')?'Film selesai dicuci: warna aslimu muncul 🎞️':'Kembali ke hitam putih klasik 🎞️')};
$('#hs').onclick=e=>{burst(e.clientX,e.clientY,70);toast('Forever young, selamanya muda di hatiku ♡')};
// slide 5 envelope
const LETTER=`Untuk ${BIRTHDAY_CONFIG.name}.

Kalau kamu membaca ini, berarti satu tahun lagi sudah berhasil kamu lewati. Aku ingin meminta maaf kalau ucapan ini telat, tapi aku tetap mau ngucapin dan berharap semoga hari kemarin menjadi salah satu hari yang menyenangkan buat kamu. Semoga di umur yang baru ini, kamu selalu diberi kesehatan, kebahagiaan, dan banyak hal baik. Semoga semua yang sedang kamu usahakan bisa tercapai satu per satu, dan semoga hidupmu selalu punya cara untuk membawa kamu ke tempat-tempat yang baik.

Terlepas dari bagaimana cerita kita berakhir, aku tetap bersyukur pernah mengenal kamu dan punya banyak kenangan bersama. Aku harap kamu selalu dikelilingi orang-orang baik, bisa terus berkembang, dan menemukan kebahagiaan dalam setiap proses yang kamu jalani. Jaga diri baik-baik, jangan lupa bahagia, dan semoga tahun ini jauh lebih baik dari tahun sebelumnya. Sekali lagi, selamat bertambah usia.`;
$('#lb').innerHTML=LETTER.split('\n\n').map(p=>`<p style="margin-bottom:10px">${p}</p>`).join('');
$('#seal').onclick=e=>{e.stopPropagation();$('#env').classList.add('open');burst(e.clientX,e.clientY,40);$('#et').textContent='ketuk suratnya untuk membaca 📖'};
$('#lt').onclick=e=>{if($('#env').classList.contains('open')){e.stopPropagation();$('#lm').classList.add('on');mid()}};
$('#lx').onclick=()=>$('#lm').classList.remove('on');$('#lm').onclick=e=>{if(e.target.id=='lm')$('#lm').classList.remove('on')};
// slide 6 reasons
const RS=['kebaikanmu','hatimu yang indah','selera humormu','perhatianmu','kegigihanmu','senyummu','kesabaranmu','kecerdasanmu','ketangguhanmu','kejujuranmu','kreativitasmu','kepedulianmu yang tulus','kekuatanmu di hari-hari sulit','kemauanmu untuk terus belajar','keunikan kecilmu','kehadiranmu yang menenangkan','ketulusanmu','mimpi dan ambisimu','caramu membuat orang merasa disayang','tawamu yang menular','caramu peduli diam-diam','keberanianmu mencoba lagi','kelembutanmu','semangatmu','rasa ingin tahumu','caramu mencintai','caramu bertahan','kesederhanaanmu','kerja kerasmu','cahayamu'];
const rl=$('#rs');rl.style.setProperty('--n',R);let rd=0;
for(let i=0;i<R;i++){const li=document.createElement('li'),last=i==R-1;li.innerHTML=`<b>${String(i+1).padStart(2,'0')}.</b>${last?'cukup dengan menjadi dirimu ♡':RS[i%RS.length]}`;li.onclick=e=>{if(li.classList.contains('on'))return;li.classList.add('on');rd++;$('#rc').textContent=`(${rd}/${R})`;pop(e.clientX,e.clientY,'♥');vib(10);if(rd==R){mid();toast(`Semua ${R} alasan sudah kamu rasakan. Dan masih banyak lagi 💗`)}};rl.appendChild(li)}
// slide 7 things
const TH=[['images/foto4.jpg','Momen kecil yang selalu enak diingat.'],['images/now.jpg','Tatapan tenang yang bikin dunia ikut diam.'],['images/portrait.jpg','Cahaya hangat ini, hangat dan berani seperti kamu.'],['images/foto5.jpg','Di foto ini kamu kelihatan kamu banget.'],['images/foto6.jpg','Satu lagi alasan buat tersenyum hari ini.'],['images/foto7.jpg','Selalu ada alasan untuk bangga padamu.']];
$('#pg').innerHTML=TH.map((t,i)=>`<div class="pf" data-k="${i}">${t[0].length>3?`<img src="${t[0]}" alt="">`:t[0]}</div>`).join('');
$$('.pf').forEach(f=>f.onclick=e=>{toast(TH[f.dataset.k][1]);burst(e.clientX,e.clientY,30);vib(15)});
// slide 8 wishes
const WS=['orang-orang yang tulus','kesempatan baru','tidur yang nyenyak','keberhasilan dalam semua yang kamu perjuangkan','kekuatan melewati apa pun','cinta yang tenang','kebaikan di setiap langkah','ketenangan hati','hari-hari yang baik','kejutan-kejutan indah','kenangan yang berharga','berkah tak terhitung','kedamaian','tawa tanpa alasan'];
$('#wds').innerHTML=WS.map(w=>`<span style="--r:${(Math.random()*6-3).toFixed(1)}deg">${w}</span>`).join('');let wd=0;
$$('#wds span').forEach(s=>s.onclick=e=>{if(s.classList.contains('on'))return;s.classList.add('on');wd++;toast('Semoga hidup memberimu '+s.textContent+' ♡');pop(e.clientX,e.clientY,'✨');if(wd==WS.length){mid()}});
$$('.gs svg').forEach((g,i)=>g.onclick=e=>{g.classList.remove('shk');void g.offsetWidth;g.classList.add('shk');burst(e.clientX,e.clientY,40);toast(['Hadiah pertama: Pelukan dan support jauh dariku.','Hadiah kedua: waktu yang tenang untukmu','Hadiah ketiga: seribu alasan untuk tersenyum'][i])});
// slide 9 locket
$('#lk').onclick=e=>{const l=$('#lk');l.classList.toggle('open');if(l.classList.contains('open')){mid();$('#lp').textContent='dulu dan sekarang, kamu tetap luar biasa ✨';toast(`Selamat ulang tahun, ${BIRTHDAY_CONFIG.nickname} ♡`)}else $('#lp').textContent='ketuk liontinnya 🔓'};
$$('.cds i').forEach(i=>i.onclick=e=>{i.classList.toggle('off');if(i.classList.contains('off'))toast('Satu doa lagi terkirim 🕯️')});
// draggable stickers
$$('.dg').forEach(e=>{let sx,sy,ox,oy;e.onpointerdown=v=>{v.stopPropagation();e.setPointerCapture(v.pointerId);sx=v.clientX;sy=v.clientY;ox=e.offsetLeft;oy=e.offsetTop;e.style.right='auto';e.style.bottom='auto';e.style.left=ox+'px';e.style.top=oy+'px';e.classList.add('hold');e.onpointermove=m=>{e.style.left=ox+m.clientX-sx+'px';e.style.top=oy+m.clientY-sy+'px'};e.onpointerup=()=>{e.classList.remove('hold');e.onpointermove=null;burst(e.getBoundingClientRect().left+15,e.getBoundingClientRect().top+15,10)}}});
// music
const au=new Audio(BIRTHDAY_CONFIG.music);au.loop=true;au.preload='auto';au.volume=BIRTHDAY_CONFIG.musicVolume;
const mb=document.createElement('button');mb.id='mus';mb.textContent='♪';mb.title='musik';document.body.appendChild(mb);
let userOff=false,started=false;
function setMus(on){mb.classList.toggle('on',on);mb.textContent=on?'♫':'♪'}
function playMus(){return au.play().then(()=>{started=true;setMus(true)}).catch(()=>{})}
let noSong=false;au.addEventListener('error',()=>{noSong=true});
['pointerdown','touchend','click','keydown'].forEach(ev=>addEventListener(ev,e=>{if(!started&&!userOff&&!(e.target.closest&&e.target.closest('#mus')))playMus()},{passive:true}));
mb.onclick=e=>{e.stopPropagation();if(noSong){toast('Lagu belum ada: taruh di music/lagu.mp3');return}if(au.paused){userOff=false;playMus()}else{userOff=true;au.pause();setMus(false)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)au.pause();else if(started&&!userOff)au.play().catch(()=>{})});
playMus();
go(0);
