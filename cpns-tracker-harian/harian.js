// Menu "Hari Ini". Jam kegiatan bisa diubah di fungsi jadwalHari().
const KOTA={Makassar:[-5.1477,119.4327],Kendari:[-3.9985,122.5130]}; // keduanya WITA (UTC+8)
const rad=d=>d*Math.PI/180, deg=r=>r*180/Math.PI;

// Perkiraan astronomis: Subuh 20°, Isya 18°, Dhuha 4,5°, ihtiyat 2 menit
function waktuSholat(tgl,kota){
  const [lat,lon]=KOTA[kota];
  const n=Date.UTC(tgl.getFullYear(),tgl.getMonth(),tgl.getDate(),4)/86400000-10957.5;
  const g=rad(357.529+0.98560028*n), q=280.459+0.98564736*n;
  const L=rad(q+1.915*Math.sin(g)+0.020*Math.sin(2*g)), e=rad(23.439-0.00000036*n);
  const dek=Math.asin(Math.sin(e)*Math.sin(L));
  let ra=deg(Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)))/15;
  let eqt=((q/15-ra)%24+36)%24-12;
  const noon=12+8-lon/15-eqt;
  const sudut=alt=>deg(Math.acos((Math.sin(rad(alt))-Math.sin(rad(lat))*Math.sin(dek))/(Math.cos(rad(lat))*Math.cos(dek))))/15;
  const asharAlt=deg(Math.atan(1/(1+Math.tan(Math.abs(rad(lat)-dek)))));
  const jam=(h,t=2)=>{const m=Math.ceil(h*60)+t;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
  return {subuh:jam(noon-sudut(-20)),dhuha:jam(noon-sudut(4.5)),dzuhur:jam(noon),ashar:jam(noon+sudut(asharAlt)),maghrib:jam(noon+sudut(-1)),isya:jam(noon+sudut(-18)),tahajud:jam(noon-sudut(-20),-50)};
}

function jadwalHari(tgl,kota){
  const w=waktuSholat(tgl,kota), lulur=[2,6].includes(tgl.getDay()); // Selasa & Sabtu
  const d=[ // [id, jam, kegiatan, kategori]
    ['tahajud',w.tahajud,'Sholat Tahajud','sunah'],
    ['quran',w.tahajud.replace(/.*/,t=>geser(t,20)),'Baca Al-Qur’an (setelah Tahajud)','sunah'],
    ['subuh',w.subuh,'Sholat Subuh','wajib'],
    ['pagi','05:00','Masak dan bersih-bersih pagi (05.00–06.00)','rutin'],
    ['mandi1','07:00','Mandi pagi','rutin'],
    ['dhuha','07:15','Sholat Dhuha','sunah'],
    ['skd','07:30','CPNS: materi dan soal SKD (07.30–09.00)','belajar'],
    ['skb','09:00','CPNS: materi dan soal SKB (09.00–10.00)','belajar'],
    ['masak2','10:00','Masak siang (10.00–12.00)','rutin'],
    ['dzuhur',w.dzuhur,'Sholat Dzuhur','wajib'],
    ['toefl','13:00','Belajar TOEFL untuk beasiswa (13.00–14.00)','belajar'],
    ['s2','14:00','Materi S2 Teknik Informatika Unhas (14.00–15.00)','belajar'],
    ['ashar',w.ashar,'Sholat Ashar','wajib'],
    ['masak3','15:30','Masak sore (15.30–16.30)','rutin'],
    lulur?['lulur','16:30','Luluran 1 jam, lalu mandi sore','rutin']:['mandi2','16:30','Mandi sore','rutin'],
    ['maghrib',w.maghrib,'Sholat Maghrib','wajib'],
    ['isya',w.isya,'Sholat Isya','wajib'],
    ['cpns','20:00','CPNS: latihan soal dan bahas kesalahan (20.00–21.30)','belajar'],
    ['skincare','22:00','Cuci muka dan pakai skincare','rutin']
  ];
  const M=[ // Minggu s.d. Sabtu: [SKD, SKB, TOEFL, S2]
    ['Ulangi topik yang akurasinya rendah','Ulangi catatan SKB minggu ini','Review kosakata dan soal yang salah','Rangkum materi minggu ini'],
    ['Pancasila; hitung dan pecahan; TKP pelayanan publik','Python dasar: variabel, percabangan, perulangan','Listening: percakapan pendek','Algoritma dan pemrograman'],
    ['UUD 1945; persentase dan perbandingan; TKP integritas','SQL SELECT dan WHERE; primary key','Structure: subject, verb, tense','Struktur data'],
    ['Lembaga negara; deret angka; TKP kerja sama','Algoritma, flowchart, analisis sistem','Reading: ide pokok dan detail','Basis data dan normalisasi'],
    ['Bhinneka Tunggal Ika; analogi dan silogisme; TKP profesionalisme','SQL JOIN, agregasi, normalisasi','Written expression: cari kesalahan kalimat','Jaringan komputer'],
    ['NKRI dan nasionalisme; soal cerita; TKP adaptasi teknologi','Jaringan: TCP/IP, DNS, HTTP','Listening: percakapan panjang','Rekayasa perangkat lunak'],
    ['Tryout mini SKD dan bahas kesalahan','Sistem informasi dan keamanan (CIA Triad)','Latihan TOEFL campuran','Matematika diskrit dan statistika']
  ][tgl.getDay()];
  ['skd','skb','toefl','s2'].forEach((id,i)=>{const x=d.find(a=>a[0]===id);x[2]+=': '+M[i]});
  return d.sort((a,b)=>a[1].localeCompare(b[1]));
}
function geser(t,m){const [h,n]=t.split(':').map(Number),x=h*60+n+m;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')}

const NAMA={wajib:'Sholat wajib',sunah:'Ibadah sunah',belajar:'Belajar',rutin:'Rutinitas'};
function renderHarian(){
  const MULAI='2026-12-18', belum=todayKey()<MULAI, now=belum?new Date(MULAI+'T00:00'):new Date(), key=belum?MULAI:todayKey(), kota=KOTA[state.kota]?state.kota:'Makassar';
  state.harian??={}; const cek=state.harian[key]??={};
  const haid=!!cek.haid, semua=jadwalHari(now,kota), ibadah=x=>x[3]==='wajib'||x[3]==='sunah';
  const list=haid?semua.filter(x=>!ibadah(x)):semua;
  const langit=list.filter(ibadah), n=langit.filter(x=>cek[x[0]]).length, p=langit.length?Math.round(n/langit.length*100):0;
  const hari=Object.keys(state.harian).filter(k=>state.harian[k].haid).sort();
  $('langit').innerHTML=`<h3>Jalur Langit</h3><p>${belum?'Mulai dipakai Jumat, 18 Desember 2026. Ini jadwal hari pertama.':haid?'Sedang haid: sholat dan Al-Qur’an tidak dihitung.':n+' dari '+langit.length+' ibadah selesai ('+p+'%)'}</p><div class="progress-track"><div style="width:${p}%"></div></div><label class="haid"><input type="checkbox" id="haid" ${haid?'checked':''} ${belum?'disabled':''}> Sedang haid hari ini</label><p>Catatan haid bulan ini: ${hari.filter(k=>k.slice(0,7)===key.slice(0,7)).map(k=>Number(k.slice(8))).join(', ')||'belum ada'}</p>`;
  $('kota').value=kota;
  $('harianProgres').innerHTML=Object.entries(NAMA).filter(([k])=>list.some(x=>x[3]===k)).map(([k,v])=>{const a=list.filter(x=>x[3]===k);return `<article class="stat-card"><div class="stat-label">${v}</div><strong>${a.filter(x=>cek[x[0]]).length}/${a.length}</strong></article>`}).join('');
  $('harianList').innerHTML=list.map(([id,jam,nama,kat])=>`<label class="agenda ${kat}"><time>${jam}</time><input type="checkbox" data-id="${id}" ${cek[id]?'checked':''} ${belum?'disabled':''}><span>${esc(nama)}</span></label>`).join('');
}
$('langit').onchange=e=>{state.harian[todayKey()].haid=e.target.checked;save();renderHarian()};
$('harianList').onchange=e=>{state.harian[todayKey()][e.target.dataset.id]=e.target.checked;save();renderHarian()};
$('kota').onchange=e=>{state.kota=e.target.value;save();renderHarian()};
document.querySelector('[data-view="harian"]').addEventListener('click',renderHarian);
showView('harian');renderHarian();

// Soal yang sudah dikerjakan tidak ditampilkan lagi; soal hitungan TIU dibuat baru otomatis
const acak=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const rp=n=>'Rp'+n.toLocaleString('id-ID');
const PEMBUAT={
  'Numerik - Persentase':()=>{const h=acak(10,90)*10000,p=acak(1,9)*5,x=h-h*p/100;return [`Harga barang ${rp(h)} mendapat diskon ${p}%. Harga setelah diskon adalah ...`,x,h/20,rp,`${rp(h)} − (${p}% × ${rp(h)}) = ${rp(x)}.`]},
  'Numerik - Deret':()=>{const a=acak(2,20),b=acak(3,12),d=[0,1,2,3].map(i=>a+b*i);return [`Tentukan angka berikutnya: ${d.join(', ')}, ...`,a+b*4,2,String,`Setiap suku bertambah ${b}.`]},
  'Numerik - Rata-rata':()=>{const r=acak(65,85),s=acak(2,10),n=[r-s,r,r+s,r-1,r+1];return [`Rata-rata dari ${n.join(', ')} adalah ...`,r,2,String,`Jumlahnya ${r*5}, lalu dibagi 5 = ${r}.`]},
  'Numerik - Perbandingan':()=>{const a=acak(2,4),b=a+acak(1,3),k=acak(4,15);return [`Perbandingan buku A dan B adalah ${a}:${b}. Jika jumlahnya ${(a+b)*k} buku, jumlah buku B adalah ...`,b*k,2,String,`Satu bagian = ${k}, jadi B = ${b} × ${k} = ${b*k}.`]}
};
function buatSoal(topic){
  const [question,x,step,f,explanation]=PEMBUAT[topic](), answer=acak(0,4);
  return {id:'gen-'+Date.now()+'-'+acak(0,1e6),category:'TIU',topic,level:'Dasar',question,options:[0,1,2,3,4].map(i=>f(x+(i-answer)*step)),answer,explanation};
}
function buildQuestionList(){
  const sudah=new Set(state.answers.map(a=>a.questionId));
  state.customQuestions=state.customQuestions.filter(q=>!(q.id.startsWith('gen-')&&sudah.has(q.id)));
  Object.keys(PEMBUAT).forEach(t=>{let n=state.customQuestions.filter(q=>q.id.startsWith('gen-')&&q.topic===t).length;while(n++<3)state.customQuestions.push(buatSoal(t))});
  save();
  questions=[...defaultQuestions,...state.customQuestions];
  const c=$('filterCategory').value,t=$('filterTopic').value,l=$('filterLevel').value;
  currentList=questions.filter(q=>!sudah.has(q.id)&&(c==='all'||q.category===c)&&(t==='all'||q.topic===t)&&(l==='all'||q.level===l));
  currentIndex=0;renderQuestion();
  if(!currentList.length)$('questionText').textContent='Semua soal pada pilihan ini sudah dikerjakan. Impor bank soal baru di menu Backup & Data.';
}
$('filterTopic').onchange=buildQuestionList;$('filterLevel').onchange=buildQuestionList;
document.querySelector('[data-view="practice"]').addEventListener('click',buildQuestionList);
updateFilters();buildQuestionList();
