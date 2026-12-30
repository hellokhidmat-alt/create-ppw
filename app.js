{
// ---------- Ayat dan pilihan standard: ubah di sini ----------
const JENIS = {
  belia: ['Belia dan kepimpinan', 'Golongan belia memainkan peranan penting dalam pembangunan komuniti dan negara. Namun, ramai yang masih kurang peluang untuk mengasah kepimpinan, memahami dasar yang memberi kesan kepada kehidupan mereka dan terlibat secara langsung dalam masyarakat. Program ini dirangka untuk merapatkan jurang tersebut melalui pengisian yang interaktif dan dekat dengan anak muda.'],
  usahawan: ['Usahawan dan ekonomi', 'Kos sara hidup yang meningkat mendorong masyarakat mencari sumber pendapatan tambahan. Ramai golongan B40 dan belia berpotensi dalam perniagaan kecil, namun kekurangan modal awal serta pengetahuan pengurusan dan pemasaran digital. Program ini menjadi platform bimbingan praktikal bagi membantu usahawan kecil mengembangkan perniagaan mereka.'],
  kebajikan: ['Kebajikan dan bantuan', 'Masih terdapat keluarga dan individu yang memerlukan sokongan bagi menampung keperluan asas harian. Selain bantuan, mereka juga perlu didekati supaya masalah sebenar dapat dikenal pasti dan disalurkan kepada pihak yang berkaitan. Program ini dirangka untuk menyampaikan bantuan secara terus kepada kumpulan sasar dan mengeratkan hubungan dengan komuniti setempat.'],
  pendidikan: ['Pendidikan', 'Pendidikan ialah asas mobiliti sosial, namun tidak semua pelajar mempunyai akses yang sama kepada bimbingan, bahan pembelajaran dan pendedahan kerjaya. Program ini dirangka untuk memberi sokongan tambahan kepada pelajar supaya mereka lebih yakin dan bersedia untuk melangkah ke peringkat seterusnya.'],
  sukan: ['Sukan dan kesihatan', 'Gaya hidup sihat dan aktiviti bersama komuniti semakin penting dalam rutin harian yang sibuk. Sukan juga merupakan cara yang berkesan untuk mendekati anak muda dan mengeratkan hubungan antara kaum. Program ini dirangka sebagai ruang untuk komuniti beriadah, berinteraksi dan mengamalkan gaya hidup sihat.'],
  komuniti: ['Komuniti dan perpaduan', 'Hubungan kejiranan yang erat merupakan asas kepada komuniti yang harmoni dan selamat. Program ini dirangka untuk menghimpunkan masyarakat setempat daripada pelbagai latar belakang, menggalakkan semangat kesukarelawanan dan menyampaikan maklumat yang bermanfaat secara terus kepada penduduk.']
};
const OBJ = {
  faham: 'Meningkatkan pengetahuan dan kesedaran peserta tentang isu yang dibawa dalam program.',
  mahir: 'Memberi kemahiran praktikal yang boleh digunakan peserta dalam kehidupan harian atau pekerjaan.',
  bantu: 'Menyampaikan bantuan dan sokongan secara terus kepada kumpulan sasar yang memerlukan.',
  belia: 'Menggalakkan penglibatan aktif anak muda dalam aktiviti kemasyarakatan.',
  suka: 'Memupuk semangat kesukarelawanan dalam kalangan peserta dan komuniti.',
  jaring: 'Mewujudkan jaringan kerjasama antara komuniti, NGO dan agensi berkaitan.',
  padu: 'Mengeratkan perpaduan antara masyarakat pelbagai latar belakang.'
};
// Ke mana PDF dihantar (nombor WhatsApp bermula 60)
const HANTAR = {nama:'Farisah', wa:'601120849918', papar:'011-2084 9918', emel:'hellokhidmat@gmail.com'};
// id: [tajuk, ayat ppw (jangkaan), ayat laporan (dah berlaku)]
const IMPAK = {
  tahu: ['Pengetahuan bertambah', 'Peserta lebih faham dan peka terhadap isu serta maklumat yang disampaikan.', 'Peserta mendapat pendedahan dan kefahaman yang lebih baik tentang isu serta maklumat yang disampaikan.'],
  mahir: ['Kemahiran baharu', 'Peserta memperoleh kemahiran praktikal yang boleh terus digunakan selepas program.', 'Peserta mempelajari kemahiran praktikal yang boleh digunakan selepas program.'],
  pimpin: ['Kepimpinan belia', 'Melahirkan anak muda yang lebih yakin memimpin dan menggerakkan komuniti.', 'Anak muda diberi ruang untuk memimpin, memberi pandangan dan menggerakkan aktiviti.'],
  suka: ['Pangkalan data sukarelawan', 'Membina senarai sukarelawan yang boleh digerakkan untuk program akan datang.', 'Senarai sukarelawan telah dikumpulkan untuk digerakkan bagi program akan datang.'],
  beban: ['Beban komuniti dikurangkan', 'Meringankan beban kumpulan sasar melalui bantuan yang disalurkan secara terus.', 'Bantuan telah disalurkan secara terus kepada kumpulan sasar bagi meringankan beban mereka.'],
  ekonomi: ['Ekonomi setempat', 'Membuka peluang pendapatan dan menyokong peniaga serta usahawan kecil setempat.', 'Program membuka ruang kepada peniaga dan usahawan kecil setempat untuk mengembangkan usaha mereka.'],
  padu: ['Perpaduan masyarakat', 'Mengeratkan hubungan antara penduduk pelbagai kaum, umur dan latar belakang.', 'Program menghimpunkan dan mengeratkan hubungan penduduk pelbagai latar belakang.'],
  sihat: ['Kesihatan dan kesejahteraan', 'Meningkatkan kesedaran tentang kesihatan fizikal dan mental dalam komuniti.', 'Peserta didedahkan kepada amalan yang menyokong kesihatan fizikal dan mental.'],
  jaring: ['Jaringan kerjasama', 'Mengukuhkan kerjasama antara NGO, agensi kerajaan dan pemimpin setempat.', 'Kerjasama antara NGO, agensi dan pemimpin setempat telah diperkukuh melalui penganjuran ini.'],
  salur: ['Maklumat sampai ke akar umbi', 'Menyampaikan maklumat dasar dan bantuan kerajaan terus kepada penduduk.', 'Maklumat dasar dan bantuan kerajaan telah disampaikan terus kepada penduduk.']
};
// w = peratus bila guna "Bahagi automatik"
const BAJET = () => [
  {n:'Sukarelawan & Urus Setia', d:'Elaun, saguhati, pengangkutan dan baju petugas', a:'', s:'', w:20},
  {n:'Makanan & Minuman', d:'Hidangan peserta, tetamu dan petugas', a:'', s:'', w:25},
  {n:'Tempat & Kelengkapan', d:'Sewa dewan atau tapak, kanopi, meja kerusi dan PA sistem', a:'', s:'', w:25},
  {n:'Bahan & Pengisian Program', d:'Kit peserta, bahan aktiviti, sijil, cenderahati dan penceramah', a:'', s:'', w:20},
  {n:'Publisiti & Dokumentasi', d:'Banner, bunting, bahan cetakan, gambar dan video', a:'', s:'', w:10}
];
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const SIRI = (o={}) => ({id:uid(),nama:'',lokasi:'',tarikh:'',hadir:'',nota:'',kos:'',kira:'',tt:[['',''],['','']],...o});
const SUB = () => ({id:uid(),nama:'',kos:'',kira:'',tarikh:'',tamat:'',lokasi:'',sasaran:'',terang:'',tt:[['',''],['','']]});
const KOSONG = () => ({mode:'ppw', f:{
  kepada:'YBrs. Datuk Seri Sollehuddin Alyubi Zakaria', alamat:'Ketua Pengarah,\nUnit Penyelarasan Pelaksanaan,\nJabatan Perdana Menteri,\nAras 3, Blok Timur, Bangunan Perdana Putra,\nPusat Pentadbiran Kerajaan Persekutuan,\n62502 WP Putrajaya.',
  sapaan:'YBrs. Datuk', agensi:'Unit Penyelarasan Pelaksanaan (ICU), Jabatan Perdana Menteri', tdoc:hari(), jenis:'komuniti', latar:JENIS.komuniti[1],
  pengisian:'', masa:'8.00 pagi – 1.00 petang', namaakaun:''},
  bajet:BAJET(), obj:['faham','suka','jaring'], imp:['tahu','suka','jaring'],impl:[], impx:'', objx:'',
  tt:[['8.00 pagi','Pendaftaran peserta dan sarapan'],['9.00 pagi','Ucapan aluan dan perasmian'],['9.30 pagi','Pengisian utama program'],['12.00 tengah hari','Sesi bergambar dan penutup'],['1.00 petang','Makan tengah hari dan bersurai']],
  sub:[], siri:[SIRI()]});

// ---------- Alat ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
function hari(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const BLN = 'Januari Februari Mac April Mei Jun Julai Ogos September Oktober November Disember'.split(' ');
const tkh = s => {const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?`${+m[3]} ${BLN[m[2]-1]} ${m[1]}`:''};
const julat = (a,b) => {if(!b||b===a)return tkh(a);const [y,m]=a.split('-'),[y2,m2]=b.split('-');return y===y2&&m===m2?`${+a.slice(8)} – ${tkh(b)}`:`${tkh(a)} – ${tkh(b)}`};
const sen = s => {const t=String(s||'').replace(/rm|[,\s]/gi,'');return /^\d+(\.\d{0,2})?$/.test(t)?Math.round(+t*100):t===''?0:NaN};
const rm = c => (c/100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// Kalau ada sub program (ppw) atau beberapa bahagian (laporan), jumlah ialah campuran kos setiap satu
const kump = k => k==='a'?S.sub:S.siri.length>1?S.siri:[];
const jum = k => kump(k).length?kump(k).reduce((t,r)=>t+(sen(r.kos)||0),0):S.bajet.reduce((t,b)=>t+(sen(b[k])||0),0);
const agih = (c,w) => {const W=w.reduce((x,y)=>x+y,0);let baki=c;return w.map((x,i)=>{const v=i===w.length-1?baki:Math.min(baki,Math.round(c*x/W/5000)*5000);baki-=v;return v})};
const NOM = ['','Satu','Dua','Tiga','Empat','Lima','Enam','Tujuh','Lapan','Sembilan'];
function kata(n){
  if(n<10)return NOM[n]; if(n===10)return 'Sepuluh'; if(n===11)return 'Sebelas'; if(n<20)return NOM[n-10]+' Belas';
  if(n<100)return (NOM[n/10|0]+' Puluh '+kata(n%10)).trim();
  if(n<1000)return ((n<200?'Seratus':NOM[n/100|0]+' Ratus')+' '+kata(n%100)).trim();
  if(n<1e6)return ((n<2000?'Seribu':kata(n/1000|0)+' Ribu')+' '+kata(n%1000)).trim();
  return (kata(n/1e6|0)+' Juta '+kata(n%1e6)).trim();
}
const ringgit = c => 'Ringgit Malaysia '+(c>=100?kata(c/100|0):'Kosong')+(c%100?' dan '+kata(c%100)+' Sen':'')+' Sahaja';
const titik = s => {s=s.trim();return /[.!?]$/.test(s)?s:s+'.'};
const baris = s => (s||'').split('\n').map(x=>x.trim()).filter(Boolean);

// ---------- Simpan draf ----------
const KEY='ppw-laporan-v1';
let S = KOSONG();
const F = {logo:[], sign:[], bank:[], sijil:[], resit:[]};
const BOLEHPDF=['bank','sijil','resit'];
const foto = r => F['foto'+r.id]??=[];
const muat = d => {if(d&&d.f){const k=KOSONG();S={...k,...d,f:{...k.f,...d.f}};const lama=x=>{if(x.b&&!x.kos){const t=x.b.reduce((n,v)=>n+(sen(v)||0),0);x.kos=t?rm(t):''}delete x.b;if(typeof x.tt==='string'){x.tt=baris(x.tt).map(l=>{const m=/^(\d[\d.:]*\s*(?:pagi|tengah hari|petang|malam)?)\s*[–:-]?\s+(.+)$/i.exec(l);return m?[m[1].trim(),m[2]]:['',l]});if(!x.tt.length)x.tt=SUB().tt}return x};S.siri=S.siri.map(x=>lama(SIRI(x)));S.sub=S.sub.map(x=>lama({...SUB(),...x}))}};
const bersih = () => {const c=JSON.parse(JSON.stringify(S));delete c.f.noakaun;return c};
function simpan(){try{localStorage.setItem(KEY,JSON.stringify(bersih()))}catch{} window.claude?.hot?.snapshot?.(bersih)}

// ---------- Borang ----------
const fld = (id,l,o={}) => `<label class="${o.w?'w':''}" for="${id}">${l}${o.h?` <small>${o.h}</small>`:''}${o.t==='area'?`<textarea id="${id}" data-f="${id}"></textarea>`:o.opt?`<select id="${id}" data-f="${id}">${o.opt}</select>`:`<input id="${id}" data-f="${id}" type="${o.t||'text'}" ${o.a||''}>`}</label>`;
const up = (k,l,h,many) => `<div class="up" id="up-${k}"><label for="fl-${k}">${l} <small>${h}</small></label><input type="file" id="fl-${k}" data-up="${k}" accept="image/jpeg,image/png,image/webp${BOLEHPDF.includes(k)?',application/pdf':''}" ${many?'multiple':''}><p class="err" id="er-${k}" hidden></p><ul id="ls-${k}"></ul></div>`;
const ticks = (nm,src,sel) => Object.entries(src).map(([k,v])=>`<label class="tick"><input type="checkbox" id="${nm}-${k}" data-tick="${nm}" value="${k}" ${sel.includes(k)?'checked':''}><span>${Array.isArray(v)?`<b>${v[0]}</b>${S.mode==='ppw'?v[1]:v[2]}`:v}</span></label>`).join('');

function lukis(){
  const p=S.mode==='ppw',g=kump(p?'a':'s').length;
  for(const m of ['ppw','lap'])$('t-'+m).setAttribute('aria-selected',m===S.mode);
  $('form').innerHTML=`
<section><h2>NGO kau</h2><p class="note">Nama ni keluar dalam surat dan tandatangan.</p><div class="g">
${fld('ngo','Nama penuh NGO',{w:1})}${p?fld('rujukan','No. rujukan surat',{h:'kalau ada'}):''}${fld('tdoc',p?'Tarikh surat':'Tarikh laporan',{t:'date'})}</div>
<div style="height:14px"></div>${up('logo','Logo NGO','JPG atau PNG. Kalau tiada, nama NGO digunakan.')}</section>
<section><h2>Kepada siapa</h2><p class="note">Dah siap ikut standard ICU. Ubah kalau hantar ke tempat lain.</p><div class="g">
${fld('kepada','Nama penerima',{w:1})}${fld('alamat',p?'Jawatan dan alamat':'Jawatan dan jabatan',{t:'area',w:1})}${p?fld('sapaan','Panggilan dalam surat'):''}${fld('agensi','Nama agensi',p?{}:{w:1})}</div></section>
<section><h2>Program</h2><p class="note">Isi sekali, sama di semua muka surat.</p><div class="g">
${fld('program','Nama program',{w:1})}${fld('ringkas','Program ni tentang apa?',{t:'area',w:1,h:'satu dua ayat'})}
${fld('jenis','Jenis program',{opt:Object.entries(JENIS).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')})}${p?fld('sasaran','Siapa peserta?',{h:'contoh: belia B40'}):''}
${p?fld('mula','Tarikh program',{t:'date'})+fld('tamat','Tarikh tamat',{t:'date',h:'kalau lebih sehari'})+fld('masa','Masa')+fld('bilangan','Sasaran bilangan peserta',{a:'inputmode="numeric"'})+fld('lokasi','Lokasi',{w:1}):''}
${fld('latar','Latar belakang',{t:'area',w:1,h:'ayat siap ikut jenis program, boleh ubah'})}
${fld('pengisian','Pengisian atau slot program',{t:'area',w:1,h:'satu baris satu slot'+(p?', kalau ada':'')})}</div></section>
${p?`<section><h2>Sub program</h2><p class="note">Hanya kalau satu ppw ada beberapa program kecil, contohnya bagi helmet, makan percuma dan tukar minyak hitam. Setiap satu ada kos, atur cara dan gambar sendiri. Kalau tak ada, langkau.</p><div id="sub"></div><button type="button" class="btn" data-add="sub">Tambah sub program</button></section>
<section><h2>Objektif</h2><p class="note">Tick yang berkaitan.</p>${ticks('obj',OBJ,S.obj)}<label for="objx">Objektif lain <small>satu baris satu objektif</small><textarea id="objx" data-s="objx"></textarea></label></section>
${g?'':`<section><h2>Atur cara (tentatif)</h2><p class="note">Ubah masa dan aktiviti ikut program kau. Buang semua kalau tak perlu.</p><div id="tt"></div><button type="button" class="btn" data-add="tt">Tambah aktiviti</button></section>`}`
:`<section><h2>Pelaksanaan dan gambar</h2><p class="note">Kalau ada beberapa sub program, tekan "Tambah sub program" di bawah. Setiap satu ada kos, atur cara dan gambar sendiri.</p>${S.siri.length>1?`<div class="g" style="margin-bottom:14px">${fld('lokasi','Lokasi program',{w:1})}${fld('mula','Tarikh program',{t:'date'})}${fld('tamat','Tarikh tamat',{t:'date',h:'kalau lebih sehari'})}${fld('hadir','Jumlah hadir keseluruhan',{a:'inputmode="numeric"'})}</div>`:''}<div id="siri"></div><button type="button" class="btn" data-add="siri">Tambah sub program</button></section>`}
<section><h2>${p?'Bajet':'Perbelanjaan sebenar'}</h2><p class="note">${g?'Dikira sendiri daripada kos setiap sub program di atas.':'Lima kategori umum dah siap. Ubah atau tambah kalau perlu.'}</p>
${p?g?'':`<div class="auto"><label for="target">Jumlah dana nak mohon (RM)<input id="target" inputmode="decimal" data-f="target"></label><button type="button" class="btn" id="bahagi">Bahagi automatik</button></div>`:`<div class="g" style="margin-bottom:14px">${fld('dana','Dana yang diterima (RM)',{a:'inputmode="decimal"'})}</div>`}
<div id="bj"></div><div class="tot"><span>Jumlah</span><span id="tot"></span></div>${g?'':'<button type="button" class="btn" data-add="bj">Tambah kategori</button>'}</section>
<section><h2>Impak</h2><p class="note">${p?'Tick impak yang dijangka.':'Tick impak yang betul-betul berlaku dalam program.'}</p>${ticks(p?'imp':'impl',IMPAK,p?S.imp:S.impl)}<label for="impx">Impak lain <small>satu baris satu impak</small><textarea id="impx" data-s="impx"></textarea></label></section>
${p?`<section><h2>Akaun bank</h2><p class="note">Pastikan sama dengan bank statement.</p><div class="g">${fld('namaakaun','Nama akaun',{w:1})}${fld('noakaun','No. akaun',{a:'inputmode="numeric"'})}${fld('bank','Bank')}</div></section>`:''}
<section><h2>${p?'Orang untuk dihubungi dan tandatangan':'Disediakan oleh'}</h2><div class="g" style="margin:12px 0 14px">
${p?fld('hubungi','Nama untuk dihubungi',{w:1})+fld('tel','No. telefon',{t:'tel'})+fld('emel','E-mel',{t:'email'}):''}${fld('ttd',p?'Nama penandatangan':'Nama penyedia')}${fld('jawatan','Jawatan')}</div>
${p?up('sign','Gambar tandatangan','Kalau tiada, ruang dikosongkan untuk sign sendiri.'):''}</section>
${p?`<section><h2>Dokumen wajib</h2><p class="note">Dua-dua akan diselit selepas surat, sebelum kertas kerja.</p>`+up('bank','Bank statement','PDF atau gambar',1)+up('sijil','Sijil pendaftaran NGO','PDF atau gambar',1)+'</section>':`<section><h2>Resit</h2><p class="note">Keluar di muka surat paling akhir. Kalau tak upload, satu muka kosong disediakan untuk tampal resit.</p>${up('resit','Resit perbelanjaan','PDF atau gambar, boleh pilih banyak sekali',1)}</section>`}`;
  document.querySelectorAll('[data-f]').forEach(e=>e.value=S.f[e.dataset.f]??'');
  document.querySelectorAll('[data-s]').forEach(e=>e.value=S[e.dataset.s]);
  senarai();Object.keys(F).forEach(fail);kira();
}
// Jadual atur cara untuk satu sub program
const atur=(a,pre,r,i)=>`<h3>Atur cara (tentatif)</h3>${r.tt.map((x,j)=>`<div class="row tt"><input id="${pre}${i}m${j}" data-l="${a}.${i}.tt.${j}.0" aria-label="Masa" placeholder="9.00 pagi" value="${esc(x[0])}"><input id="${pre}${i}k${j}" data-l="${a}.${i}.tt.${j}.1" aria-label="Aktiviti" placeholder="Aktiviti" value="${esc(x[1])}"><button type="button" class="x" data-del="atur.${a}.${i}.${j}" aria-label="Buang aktiviti">×</button></div>`).join('')}<button type="button" class="btn" data-add="atur.${a}.${i}">Tambah aktiviti</button>`;
function senarai(){
  if($('tt'))$('tt').innerHTML=S.tt.map((r,i)=>`<div class="row tt"><input id="tt${i}a" data-l="tt.${i}.0" aria-label="Masa" value="${esc(r[0])}"><input id="tt${i}b" data-l="tt.${i}.1" aria-label="Aktiviti" value="${esc(r[1])}"><button type="button" class="x" data-del="tt.${i}" aria-label="Buang aktiviti">×</button></div>`).join('');
  if($('sub'))$('sub').innerHTML=S.sub.map((r,i)=>{const t=(k,l,o='',h='')=>`<label for="sb${i}${k}">${l}${h?` <small>${h}</small>`:''}<input id="sb${i}${k}" data-l="sub.${i}.${k}" value="${esc(r[k])}" ${o}></label>`,a=(k,l,h)=>`<label class="w" for="sb${i}${k}">${l} <small>${h}</small><textarea id="sb${i}${k}" data-l="sub.${i}.${k}">${esc(r[k])}</textarea></label>`;
    return `<div class="siri"><header>Sub program ${i+1}<button type="button" class="x" data-del="sub.${i}" aria-label="Buang sub program ${i+1}">×</button></header><div class="g"><div class="w">${t('nama','Nama sub program','','contoh: Beri helmet percuma')}</div>${t('kos','Kos (RM)','inputmode="decimal" class="amt"')}${t('kira','Kiraan kos','','kalau ada, contoh: 50 helmet x RM20')}${a('terang','Apa yang dibuat?','kalau nak terangkan lagi')}</div>${atur('sub','sb',r,i)}<div style="height:14px"></div>${up('foto'+r.id,'Gambar','contoh gambar helmet. JPG atau PNG',1)}
<details ${r.tarikh||r.tamat||r.lokasi||r.sasaran?'open':''}><summary>Tarikh, lokasi atau peserta berbeza</summary><div class="g">${t('tarikh','Tarikh','type="date"')}${t('tamat','Tarikh tamat','type="date"','kalau lebih sehari')}${t('lokasi','Lokasi')}${t('sasaran','Peserta')}</div></details></div>`}).join('');
  if($('siri'))$('siri').innerHTML=S.siri.map((r,i)=>`<div class="siri"><header>${S.siri.length>1?'Sub program '+(i+1):'Pelaksanaan'}${S.siri.length>1?`<button type="button" class="x" data-del="siri.${i}" aria-label="Buang lokasi">×</button>`:''}</header><div class="g"><label class="w">Nama sub program <small>kalau ada</small><input id="sr${i}x" data-l="siri.${i}.nama" value="${esc(r.nama)}"></label><label class="w">Tempat${S.siri.length>1?' <small>kalau berbeza</small>':''}<input id="sr${i}l" data-l="siri.${i}.lokasi" value="${esc(r.lokasi)}"></label><label>Tarikh<input type="date" id="sr${i}t" data-l="siri.${i}.tarikh" value="${esc(r.tarikh)}"></label><label>${S.siri.length>1?'Jumlah penerima atau hadir <small>kalau ada</small>':'Jumlah hadir'}<input inputmode="numeric" id="sr${i}h" data-l="siri.${i}.hadir" value="${esc(r.hadir)}"></label><label class="w">Apa yang berlaku? <small>pemerhatian ringkas</small><textarea id="sr${i}n" data-l="siri.${i}.nota">${esc(r.nota)}</textarea></label></div>${S.siri.length>1?`<div class="g" style="margin-top:14px"><label>Kos sebenar (RM)<input id="sr${i}kos" class="amt" inputmode="decimal" data-l="siri.${i}.kos" value="${esc(r.kos)}"></label><label>Kiraan kos <small>kalau ada</small><input id="sr${i}kira" data-l="siri.${i}.kira" value="${esc(r.kira)}"></label></div>`:''}${atur('siri','sr',r,i)}<div style="height:14px"></div>${up('foto'+r.id,'Gambar','JPG atau PNG, boleh pilih banyak sekali',1)}</div>`).join('');
  if($('siri')||$('sub'))(S.mode==='ppw'?S.sub:S.siri).forEach(r=>{foto(r);fail('foto'+r.id)});
  const k=S.mode==='ppw'?'a':'s',g=kump(k).length;
  if(g){$('bj').innerHTML=kump(k).map((r,i)=>`<div class="ks"><span data-nm="${i}"></span><span class="amt" data-js="${i}"></span></div>`).join('');return}
  $('bj').innerHTML=S.bajet.map((b,i)=>`<div class="row bj"><input id="bj${i}n" data-l="bajet.${i}.n" aria-label="Kategori" placeholder="Kategori" value="${esc(b.n)}"><input id="bj${i}a" class="amt" data-l="bajet.${i}.${k}" inputmode="decimal" aria-label="Jumlah RM" placeholder="RM 0.00" value="${esc(b[k])}"><button type="button" class="x" data-del="bajet.${i}" aria-label="Buang kategori">×</button><textarea rows="1" id="bj${i}d" data-l="bajet.${i}.d" aria-label="Penerangan" placeholder="Penerangan">${esc(b.d)}</textarea></div>`).join('');
}
let urls={};
function fail(k){
  const ul=$('ls-'+k);if(!ul)return;(urls[k]||[]).forEach(u=>URL.revokeObjectURL(u));urls[k]=[];
  ul.innerHTML=F[k].map((x,i)=>{let im='';if(x.img){const u=URL.createObjectURL(x.blob);urls[k].push(u);im=`<img src="${u}" alt="">`}
    return `<li>${im}<span>${esc(x.name)}${x.pages?` (${x.pages} muka)`:''}</span>${k.startsWith('foto')&&i?`<button type="button" class="x" data-up1="${k}.${i}" aria-label="Naikkan gambar">↑</button>`:''}<button type="button" class="x" data-rm="${k}.${i}" aria-label="Buang ${esc(x.name)}">×</button></li>`}).join('');
}

// ---------- Fail ----------
async function kecilkan(file,max,png){
  const u=URL.createObjectURL(file);
  try{const im=new Image();im.src=u;await im.decode();
    const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(im.naturalWidth*s));c.height=Math.max(1,Math.round(im.naturalHeight*s));
    const g=c.getContext('2d');if(!png){g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}
    g.drawImage(im,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,png?'image/png':'image/jpeg',.85));
    return {name:file.name,img:c.toDataURL(png?'image/png':'image/jpeg',.85),blob,w:c.width,h:c.height};
  }finally{URL.revokeObjectURL(u)}
}
async function terima(k,files){
  const er=[];
  for(const f of files){
    try{
      if(f.type==='application/pdf'||/\.pdf$/i.test(f.name)){
        if(!BOLEHPDF.includes(k)){er.push(`${f.name}: guna JPG atau PNG.`);continue}
        const b=await f.arrayBuffer();let d;
        try{d=await PDFLib.PDFDocument.load(b)}catch(e){er.push(/encrypt/i.test(e.message)?`${f.name} berkunci dengan password. Buka fail tu, screenshot, lepas tu upload gambarnya.`:`${f.name} tak boleh dibaca. Cuba upload gambarnya.`);continue}
        F[k].push({name:f.name,pdf:b,pages:d.getPageCount()});
      }else{
        if(!F[k])return;const im=await kecilkan(f,k.startsWith('foto')?1600:k==='logo'||k==='sign'?700:2000,k==='logo'||k==='sign');
        if(k==='logo'||k==='sign')F[k]=[im];else F[k].push(im);
      }
    }catch{er.push(`${f.name} tak boleh dibaca. Tukar ke JPG atau PNG dulu.`)}
  }
  const e=$('er-'+k);if(e){e.textContent=er.join(' ');e.hidden=!er.length}
  fail(k);kira();
}

// ---------- Semak ----------
const OKCH=/[^\u0020-\u007e\u00a0-\u024f\u2010-\u2015\u2018-\u201e\u2022\u2026\u20ac\u2032\u2033\n]/;
function semak(){
  const p=S.mode==='ppw',f=S.f,e=[],perlu=(id,t)=>{if(!String(f[id]||'').trim())e.push([id,t])};
  const k=p?'a':'s';
  perlu('ngo','Nama NGO');perlu('tdoc',p?'Tarikh surat':'Tarikh laporan');perlu('kepada','Nama penerima');perlu('agensi','Nama agensi');
  if(p)perlu('sapaan','Panggilan dalam surat');
  perlu('program','Nama program');perlu('ringkas','Program ni tentang apa');perlu('latar','Latar belakang');
  if(p){perlu('sasaran','Siapa peserta');perlu('mula','Tarikh program');perlu('lokasi','Lokasi');
    if(f.tamat&&f.mula&&f.tamat<f.mula)e.push(['tamat','Tarikh tamat lebih awal daripada tarikh mula']);
    if(S.sub.length===1)e.push(['sb0nama','Sub program kena ada sekurang-kurangnya dua. Kalau satu je, buang sub program tu']);
    S.sub.forEach((r,i)=>{if(!r.nama.trim())e.push([`sb${i}nama`,`Nama, sub program ${i+1}`]);
      if(!r.tt.some(x=>x[1].trim()))e.push([r.tt.length?`sb${i}k0`:`sb${i}nama`,`Atur cara, ${r.nama.trim()||'sub program '+(i+1)}`]);
      if(r.tamat&&r.tarikh&&r.tamat<r.tarikh)e.push([`sb${i}tamat`,`Tarikh tamat sub program ${i+1} lebih awal daripada tarikh mula`]);
    });
    if(!S.obj.length&&!baris(S.objx).length)e.push(['objx','Tick sekurang-kurangnya satu objektif']);
  }else if(S.siri.length>1){perlu('lokasi','Lokasi program');perlu('mula','Tarikh program');if(!/^\d+$/.test((f.hadir||'').trim()))e.push(['hadir','Jumlah hadir keseluruhan (nombor sahaja)'])}
  if(!p)S.siri.forEach((r,i)=>{const satu=S.siri.length===1;
    if(satu?!r.lokasi.trim():!(r.nama.trim()||r.lokasi.trim()))e.push([satu?'sr0l':`sr${i}x`,satu?'Tempat program':`Nama sub program ${i+1}`]);
    if(!/^\d+$/.test(r.hadir.trim())&&(satu||r.hadir.trim()))e.push([`sr${i}h`,`Jumlah hadir${satu?'':', bahagian '+(i+1)} (nombor sahaja)`]);if(!foto(r).length)e.push(['fl-foto'+r.id,S.siri.length>1?`Gambar, ${r.nama.trim()||r.lokasi.trim()||'sub program '+(i+1)}`:'Gambar program'])});
  const gp=kump(k),pre=p?'sb':'sr';
  gp.forEach((r,i)=>{const nm=r.nama.trim()||'sub program '+(i+1);if(!String(r.kos).trim())e.push([pre+i+'kos',`Kos, ${nm} (letak 0 kalau tiada)`]);else if(isNaN(sen(r.kos)))e.push([pre+i+'kos',`Kos, ${nm} bukan nombor`]);if(p&&!foto(r).length)e.push(['fl-foto'+r.id,`Gambar, ${nm}`])});
  if(!gp.length)S.bajet.forEach((b,i)=>{if(isNaN(sen(b[k])))e.push([`bj${i}a`,`Jumlah untuk ${b.n||'kategori '+(i+1)} bukan nombor`]);else if(sen(b[k])&&!b.n.trim())e.push([`bj${i}n`,`Nama kategori ${i+1}`])});
  if(!jum(k)&&!e.some(x=>/^s[br]\d+kos/.test(x[0])))e.push([gp.length?pre+'0kos':'bj0a',p?'Bajet':'Perbelanjaan']);
  if(p&&gp.length);else if(p){const t=sen(f.target);if(t&&t!==jum('a'))e.push(['target',`Jumlah nak mohon RM ${rm(t)}, tapi jumlah kategori RM ${rm(jum('a'))}`]);if(isNaN(t))e.push(['target','Jumlah dana bukan nombor'])}
  else if(!sen(f.dana))e.push(['dana','Dana yang diterima']);
  if(!(p?S.imp:S.impl).length&&!baris(S.impx).length)e.push(['impx','Tick sekurang-kurangnya satu impak']);
  if(p){perlu('namaakaun','Nama akaun');perlu('noakaun','No. akaun');perlu('bank','Bank');perlu('hubungi','Nama untuk dihubungi');perlu('tel','No. telefon')}
  perlu('ttd',p?'Nama penandatangan':'Nama penyedia');
  if(p){if(!F.bank.length)e.push(['fl-bank','Bank statement']);if(!F.sijil.length)e.push(['fl-sijil','Sijil pendaftaran NGO'])}
  document.querySelectorAll('#form input:not([type=file]):not([type=checkbox]),#form textarea').forEach(x=>{const m=OKCH.exec(x.value);if(m)e.push([x.id,`Buang emoji atau simbol "${String.fromCodePoint(x.value.codePointAt(m.index))}" dalam ${x.labels?.[0]?.firstChild?.textContent.trim()||x.ariaLabel}`])});
  return e;
}
function kira(){
  const p=S.mode==='ppw',f=S.f,e=semak().map(x=>x[0]),ada=(...r)=>!e.some(i=>r.some(x=>x instanceof RegExp?x.test(i):x===i));
  $('tot').textContent='RM '+rm(jum(p?'a':'s'));
  const gk=kump(p?'a':'s');
  document.querySelectorAll('[data-js]').forEach(x=>x.textContent=rm(sen(gk[x.dataset.js].kos)||0));
  document.querySelectorAll('[data-nm]').forEach(x=>{const r=gk[x.dataset.nm];x.textContent=r.nama||(!p&&r.lokasi)||'Sub program '+(+x.dataset.nm+1)});
  const c=[['Maklumat NGO dan penerima',ada('ngo','tdoc','kepada','agensi','sapaan')],['Maklumat program',ada('program','ringkas','latar','sasaran','mula','tamat','lokasi','objx')]];
  if(p&&S.sub.length)c.push(['Sub program',ada(/^sb/,/^fl-foto/)]);
  if(!p)c.push(['Lokasi dan kehadiran',ada(/^sr\d+[^k]/,'hadir','lokasi','mula')]);
  c.push([p?'Bajet':'Perbelanjaan',ada(/^bj/,/^s[br]\d+kos/,'target','dana')],['Impak',ada('impx')]);
  if(p)c.push(['Akaun bank',ada('namaakaun','noakaun','bank')]);
  c.push([p?'Hubungan dan tandatangan':'Nama penyedia',ada('hubungi','tel','ttd')]);
  if(p)c.push(['Bank statement',ada('fl-bank')],['Sijil NGO',ada('fl-sijil')]);else c.push(['Gambar program',ada(/^fl-foto/)]);
  $('chk').innerHTML=c.map(([t,y])=>`<li class="${y?'y':''}">${t}<span style="position:absolute;clip-path:inset(50%)">${y?' lengkap':' belum'}</span></li>`).join('');
  const g='<i></i><i></i><i style="width:70%"></i>';
  $('paper').innerHTML=`${F.logo[0]?`<img src="${F.logo[0].img}" alt="">`:`<b style="text-align:end;margin-bottom:12px">${esc(f.ngo||'Nama NGO')}</b>`}${p?`<b>Rujukan Kami : ${esc(f.rujukan||'-')}</b><b>Tarikh : ${tkh(f.tdoc)}</b><br>`:''}<b>${esc(f.kepada)}</b>${esc(f.alamat).split('\n').slice(0,3).join('<br>')}<b class="t">${p?'PERMOHONAN DANA BAGI ':'LAPORAN PELAKSANAAN DAN PENUTUP: '}${esc((f.program||'nama program').toUpperCase())}</b>${g}<br><b>RM ${rm(p?jum('a'):jum('s'))}</b>${g}<br>${g}`;
}

// ---------- PDF ----------
const NAVY='#2f4256',ZEB='#ebeff0';
const par=(...t)=>({text:t,alignment:'justify',margin:[0,0,0,11]});
const B=t=>({text:t,bold:true});
const H=t=>({text:t,bold:true,fontSize:13,color:NAVY,margin:[0,9,0,8],headlineLevel:1});
const ul=a=>({ul:a,margin:[14,0,0,11]});
const butir=(k,v)=>({text:[B(k+': '),v]});
const jadual=(widths,body,jumlah)=>({unbreakable:body.length<10,table:{headerRows:1,widths,dontBreakRows:true,body},margin:[0,2,0,14],layout:{
  hLineWidth:()=>.6,vLineWidth:()=>.6,hLineColor:()=>'#aab4b9',vLineColor:()=>'#aab4b9',paddingTop:()=>6,paddingBottom:()=>6,paddingLeft:()=>6,paddingRight:()=>6,
  fillColor:i=>i===0||(jumlah&&i===body.length-1)?NAVY:i%2===0?ZEB:null}});
const W=(t,o={})=>({text:t,color:'#fff',bold:true,...o});
const logo=al=>F.logo[0]?{image:F.logo[0].img,fit:[170,62],alignment:al,margin:[0,0,0,18]}:{text:S.f.ngo,bold:true,fontSize:13,color:NAVY,alignment:al,margin:[0,0,0,18]};
const slot=()=>baris(S.f.pengisian).map(s=>{const m=/^(.+?)(?:\s+[–-]\s+|:\s+)(.+)$/.exec(s);return m?{text:[B(m[1]),' – '+m[2]]}:s});
const belanja=k=>S.bajet.map(b=>({n:b.n,d:b.d,v:sen(b[k])||0})).filter(b=>b.v);
const jKos=(g,J)=>jadual([24,'*',95],[[W('Bil'),W(g.every(r=>r.nama.trim())?'Sub Program':'Perkara'),W('Jumlah (RM)',{alignment:'right'})],...g.map((r,i)=>[String(i+1),{stack:[B(r.nama.trim()||r.lokasi),...(r.kira.trim()?[{text:'('+r.kira.trim()+')',margin:[0,3,0,0]}]:[])]},{text:rm(sen(r.kos)),alignment:'right'}]),[W('JUMLAH KESELURUHAN',{colSpan:2}),{},W(rm(J),{alignment:'right'})]],true);
// Tajuk dan jadual sekali, kecuali jadual yang terlalu panjang
const satu=(a,n)=>n<10?[{unbreakable:true,stack:a}]:a;
const kosB=r=>butir('Kos','RM '+rm(sen(r.kos))+(r.kira.trim()?` (${r.kira.trim()})`:''));
// Tajuk, butiran dan gambar pertama kekal dalam satu muka
const blok=(tajuk,isi,r)=>{const a=foto(r),im=a.length===1?[{image:a[0].img,fit:[300,165],alignment:'center',margin:[0,0,0,12]}]:grid(a);
  return [{unbreakable:true,stack:[{text:tajuk,bold:true,fontSize:11.5,color:NAVY,margin:[0,6,0,6]},...isi,...im.slice(0,1)]},...im.slice(1)]};
// Gambar di bawah sub program: dua sebaris
const grid=(a,t=190)=>{const o=[];for(let i=0;i<a.length;i+=2)o.push({unbreakable:true,columnGap:9,margin:[0,0,0,9],columns:[a[i],a[i+1]].map(p=>p?{width:236,image:p.img,fit:[236,t],alignment:'center'}:{width:236,text:''})});return o};

const senaraiAyat=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' dan '+a.at(-1);
const tentatif=r=>jadual([110,'*'],[[W('Masa'),W('Aktiviti')],...r]);
// Jadual pendek kekal bersama tajuk dan gambar; jadual panjang di bawahnya
const aturPdf=r=>{const t=r.tt.filter(x=>x[1].trim()).map(x=>[x[0],B(x[1])]),b=t.length?[{...B('Atur Cara:'),margin:[0,0,0,4]},tentatif(t)]:[];return t.length<10?[b,[]]:[[],b]};
function subPdf(n){
  return [par(`Program ini merangkumi ${S.sub.length} sub program seperti berikut:`),...S.sub.flatMap((r,i)=>{
    const [dalam,luar]=aturPdf(r);
    return [...blok(`${n}.${i+1} ${r.nama.trim()}`,[...(r.terang.trim()?[par(titik(r.terang))]:[]),
      ul([kosB(r),...(r.tarikh?[butir('Tarikh',julat(r.tarikh,r.tamat))]:[]),...(r.lokasi.trim()?[butir('Lokasi',r.lokasi)]:[]),...(r.sasaran.trim()?[butir('Peserta',r.sasaran)]:[])]),...dalam],r),...luar]})];
}
function docPpw(){
  const f=S.f,J=jum('a'),d='RM '+rm(J),T=julat(f.mula,f.tamat),prog=f.program.trim(),ngo=f.ngo.trim();
  const rows=belanja('a').map((b,i)=>[String(i+1),{stack:[B(b.n),...(b.d.trim()?[{text:'('+b.d.trim()+')',margin:[0,3,0,0]}]:[])]},{text:rm(b.v),alignment:'right'}]);
  const sb=S.sub.length,tt=(sb?[]:S.tt).filter(r=>r[1].trim()).map(r=>[r[0],B(r[1])]),sl=slot();
  let n=0;const h=t=>H(`${++n}.0 ${t}`);
  const surat=[logo('right'),
    ...(f.rujukan?.trim()?[{text:[B('Rujukan Kami'),' : '+f.rujukan]}]:[]),{text:[B('Tarikh'),' : '+tkh(f.tdoc)],margin:[0,0,0,14]},
    B(f.kepada.replace(/,?\s*$/,',')),{text:f.alamat,margin:[0,0,0,14]},{...B('SERAHAN ATAS TALIAN'),margin:[0,0,0,12]},{text:f.sapaan+',',margin:[0,0,0,12]},
    {text:('PERMOHONAN SUMBANGAN DANA BAGI PELAKSANAAN '+prog).toUpperCase(),bold:true,color:NAVY,margin:[0,0,0,12]},
    par('Dengan segala hormatnya, perkara di atas adalah dirujuk.'),
    par('2. Sukacita dimaklumkan bahawa '+ngo+' akan menganjurkan ',B(prog),` pada ${T} di ${f.lokasi.trim().replace(/\.$/,'')}. ${titik(f.ringkas)}${sb?` Program ini merangkumi ${sb} sub program, iaitu ${senaraiAyat(S.sub.map(r=>r.nama.trim()))}.`:''}`),
    par(`3. Sehubungan itu, pihak kami dengan berbesar hati ingin memohon sumbangan dana daripada pihak ${f.sapaan} berjumlah `,B(d),` (${ringgit(J)}) bagi merealisasikan pelaksanaan program ini.`),
    par(`4. Bersama-sama ini dilampirkan penyata bank, sijil pendaftaran pertubuhan dan kertas kerja untuk rujukan dan pertimbangan ${f.sapaan}.`),
    {stack:[par('5. Sumbangan boleh disalurkan ke akaun bank seperti di bawah:'),ul([butir('Nama Akaun',f.namaakaun),butir('No. Akaun',f.noakaun),butir('Bank',f.bank)])],unbreakable:true},
    par(`6. Sebarang maklum balas mengenai permohonan ini, pihak ${f.sapaan} boleh menghubungi ${f.hubungi} di talian ${f.tel}${f.emel?.trim()?' atau e-mel '+f.emel.trim():''}. Segala perhatian, pertimbangan dan kelulusan ${f.sapaan} amat dihargai dan didahului dengan ucapan terima kasih.`),
    {unbreakable:true,stack:[{text:'Sekian, terima kasih.',margin:[0,0,0,11]},{text:'Salam Malaysia MADANI,',margin:[0,0,0,F.sign[0]?4:44]},
      ...(F.sign[0]?[{image:F.sign[0].img,fit:[150,60]}]:[]),{canvas:[{type:'line',x1:0,y1:0,x2:190,y2:0,lineWidth:.7}],margin:[0,2,0,4]},B(f.ttd),...(f.jawatan?.trim()?[B(f.jawatan)]:[]),ngo]}];
  const kertas=[
    {text:['KERTAS CADANGAN\n',prog.toUpperCase()],bold:true,fontSize:20,color:NAVY,alignment:'center',lineHeight:1.25,margin:[20,0,20,14]},
    h('TUJUAN'),par('Kertas kerja ini dikemukakan untuk memohon pertimbangan dan kelulusan dana berjumlah ',B(d),` bagi penganjuran ${prog} oleh ${ngo}.`),
    h('LATAR BELAKANG'),...baris(f.latar).map(x=>par(x)),par(titik(f.ringkas)),
    h('OBJEKTIF'),ul([...S.obj.map(k=>OBJ[k]),...baris(S.objx).map(titik)]),
    h('BUTIRAN PELAKSANAAN'),ul([butir('Tarikh',T),...(f.masa?.trim()?[butir('Masa',f.masa)]:[]),butir('Lokasi',f.lokasi),butir('Kumpulan Sasaran',f.sasaran),...(f.bilangan?.trim()?[butir('Sasaran Peserta',f.bilangan.trim().replace(/\s*orang$/i,'')+' orang')]:[])]),
    ...(sb?[h('SUB PROGRAM'),...subPdf(n)]:[]),
    ...(tt.length||sl.length?[h(tt.length?'PENGISIAN DAN TENTATIF PROGRAM':'PENGISIAN PROGRAM'),...(sl.length?[ul(sl)]:[]),...(tt.length?[tentatif(tt)]:[])]:[]),
    ...satu([h('IMPLIKASI KEWANGAN'),par('Berikut ialah anggaran perbelanjaan bagi menjayakan program ini:'),
    sb?jKos(S.sub,J):jadual([24,'*',95],[[W('Bil'),W('Perkara / Butiran Perbelanjaan'),W('Jumlah (RM)',{alignment:'right'})],...rows,[W('JUMLAH KESELURUHAN',{colSpan:2}),{},W(rm(J),{alignment:'right'})]],true)],(sb||rows.length)),
    h('IMPAK & HASIL (OUTCOME)'),ul([...S.imp.map(k=>({text:[B(IMPAK[k][0]+': '),IMPAK[k][1]]})),...baris(S.impx).map(titik)]),
    {unbreakable:true,stack:[h('PENUTUP'),par(`Dengan sokongan dan kelulusan dana ini, ${ngo} yakin ${prog} dapat dilaksanakan dengan lancar dan memberi manfaat terus kepada kumpulan sasar. Kerjasama dan pertimbangan pihak ${f.sapaan} didahului dengan setinggi-tinggi penghargaan dan terima kasih.`),
    {margin:[0,10,0,0],stack:['Disediakan oleh,',{...B(f.ttd),margin:[0,10,0,0]},...(f.jawatan?.trim()?[f.jawatan]:[]),ngo]}]}];
  return [surat,kertas];
}
function docLap(){
  const f=S.f,J=jum('s'),D=sen(f.dana),prog=f.program.trim(),ngo=f.ngo.trim(),sr=S.siri,H0=+(sr.length>1?f.hadir:sr[0].hadir),sl=slot(),beza=D-J;
  const rows=belanja('s').map((b,i)=>[String(i+1),B(b.n),b.d,{text:rm(b.v),alignment:'right'}]);
  const byk=sr.length>1,lbl=sr.every(r=>r.nama.trim())?'sub program':'lokasi',gb=byk?[]:foto(sr[0]).map((p,i)=>({image:p.img,fit:[481,318],alignment:'center',margin:[0,0,0,10],...(i&&i%2===0?{pageBreak:'before'}:{})}));
  return [logo('center'),{text:'LAPORAN PELAKSANAAN DAN PENUTUP PROGRAM',bold:true,fontSize:16,alignment:'center'},{text:prog.toUpperCase(),bold:true,fontSize:14,color:NAVY,alignment:'center',margin:[0,2,0,26]},
    B('KEPADA:'),B(f.kepada),{text:f.alamat,margin:[0,0,0,14]},B('DISEDIAKAN OLEH:'),{text:ngo,margin:[0,0,0,14]},B('TARIKH LAPORAN:'),{text:tkh(f.tdoc),margin:[0,0,0,14]},
    H('1.0 PENGENALAN'),par(`Laporan ini disediakan untuk membentangkan pelaksanaan, perincian perbelanjaan dan rumusan impak bagi ${prog}. Laporan ini juga bertindak sebagai dokumen penutup susulan daripada kelulusan dana yang telah disalurkan oleh pihak ${f.agensi} sebanyak `,B('RM '+rm(D)),'.'),
    H('2.0 LATAR BELAKANG & PENDEKATAN PROGRAM'),...baris(f.latar).map(x=>par(x)),par(titik(f.ringkas)),...(sl.length?[{text:'Pengisian yang dilaksanakan adalah seperti berikut:',margin:[0,0,0,4]},ul(sl)]:[]),
    H('3.0 BUTIRAN PELAKSANAAN TERPERINCI'),par(byk?`Program ini dilaksanakan ${lbl==='lokasi'?'di':'melalui'} ${sr.length} ${lbl}. Jumlah keseluruhan penyertaan ialah seramai `:'Jumlah keseluruhan penyertaan bagi program ini ialah seramai ',B(H0+' orang peserta'),'.'),
    ...(byk?[ul([butir('Tarikh',julat(f.mula,f.tamat)),butir('Lokasi',f.lokasi)]),...sr.flatMap((r,i)=>[...blok(`3.${i+1} ${r.nama.trim()||'Pelaksanaan di '+r.lokasi}`,[ul([kosB(r),...(r.lokasi.trim()&&r.lokasi.trim()!==f.lokasi.trim()?[butir('Lokasi',r.lokasi)]:[]),...(r.tarikh&&r.tarikh!==f.mula?[butir('Tarikh',tkh(r.tarikh))]:[]),...(r.hadir.trim()?[butir('Jumlah Penerima / Hadir',+r.hadir+' orang')]:[]),...(r.nota.trim()?[{...butir('Pemerhatian Ringkas',titik(r.nota)),alignment:'justify'}]:[])]),...aturPdf(r)[0]],r),...aturPdf(r)[1]])]:sr.flatMap((r,i)=>[{text:`3.${i+1} ${r.nama?.trim()||'Pelaksanaan di '+r.lokasi}`,bold:true,fontSize:11.5,color:NAVY,margin:[0,6,0,6],headlineLevel:1},ul([butir('Lokasi',r.lokasi),...(r.tarikh?[butir('Tarikh',tkh(r.tarikh))]:[]),butir('Jumlah Kehadiran',+r.hadir+' orang'),...(r.nota.trim()?[{...butir('Pemerhatian Ringkas',titik(r.nota)),alignment:'justify'}]:[])]),...aturPdf(r).flat()])),
    H('4.0 RINGKASAN IMPAK & HASIL (OUTCOMES)'),par('Antara hasil utama yang diperoleh daripada penganjuran program ini ialah:'),{ol:[...S.impl.map(k=>({text:[B(IMPAK[k][0]+': '),IMPAK[k][2]]})),...baris(S.impx).map(titik)],margin:[14,0,0,11]},
    H('5.0 LAPORAN KEWANGAN KESELURUHAN'),par('Dana yang diterima ialah sebanyak ',B('RM '+rm(D)),'. Jadual di bawah merangkumi perbelanjaan sebenar program:'),
    byk?jKos(sr,J):jadual([24,140,'*',85],[[W('Bil'),W('Perkara / Butiran'),W('Penerangan Ringkas'),W('Jumlah Kos (RM)',{alignment:'right'})],...rows,[W('JUMLAH KESELURUHAN',{colSpan:3}),{},{},W(rm(J),{alignment:'right'})]],true),
    ...(beza?[par(beza>0?'Baki dana ialah sebanyak ':'Perbelanjaan sebenar melebihi dana yang diterima sebanyak ',B('RM '+rm(Math.abs(beza))),'.')]:[]),
    ...(byk?[]:[{...H('6.0 LAMPIRAN: DOKUMENTASI BERGAMBAR'),pageBreak:'before'},...gb]),
    {...H(byk?'6.0 PENUTUP':'7.0 PENUTUP'),...(gb.length&&gb.length%2===0?{pageBreak:'before'}:{})},par(`${ngo} merakamkan setinggi-tinggi penghargaan kepada pihak ${f.agensi} atas kelulusan dana dan kepercayaan yang diberikan. Kami berharap kerjasama ini dapat diteruskan bagi program yang memberi manfaat kepada masyarakat pada masa hadapan.`),
    {unbreakable:true,stack:['Disediakan oleh:',{...B(f.ttd),margin:[0,4,0,0]},...(f.jawatan?.trim()?[f.jawatan]:[]),ngo]},
    // Resit sentiasa di muka paling akhir
    {...H(`${byk?7:8}.0 LAMPIRAN: RESIT PERBELANJAAN`),headlineLevel:undefined,pageBreak:'before'},...grid(F.resit.filter(x=>x.img),325),
    ...(F.resit.some(x=>x.pdf)?[{text:'Resit dalam fail PDF: '+F.resit.filter(x=>x.pdf).map(x=>x.name.replace(new RegExp(OKCH,'g'),'')).join(', '),margin:[0,4,0,0]}]:[])];
}
async function buat(){
  const {PDFDocument,StandardFonts,rgb}=PDFLib,p=S.mode==='ppw';
  const jana=async content=>{const dd={pageSize:'A4',pageMargins:[57,54,57,54],defaultStyle:{font:'Sans',fontSize:10.5,lineHeight:1.3},content,info:{title:(p?'Kertas kerja ':'Laporan ')+S.f.program},
    pageBreakBefore:(n,next)=>!!n.headlineLevel&&(Array.isArray(next)?next:next.getFollowingNodesOnPage()).length===0};
  const bytes=await new Promise((ok,no)=>{try{pdfMake.createPdf(dd,null,{Sans:{normal:'Regular.ttf',bold:'Bold.ttf',italics:'Italic.ttf',bolditalics:'BoldItalic.ttf'}},PDF_FONTS).getBuffer(ok)}catch(e){no(e)}setTimeout(()=>no(Error('masa tamat')),60000)});
  return PDFDocument.load(bytes)};
  const [satu,dua]=p?docPpw():[docLap()];
  if(p)satu.splice(0,satu.length,{stack:[...satu],fontSize:10,lineHeight:1.22});
  const doc=await jana(satu);
  // Susunan ppw: surat, bank statement, sijil, kertas kerja
  if(p){const fb=await doc.embedFont(StandardFonts.HelveticaBold);
    for(const [k,t] of [['bank','LAMPIRAN A: PENYATA BANK'],['sijil','LAMPIRAN B: SIJIL PENDAFTARAN PERTUBUHAN']])for(const x of F[k]){
      if(x.pdf){const s=await PDFDocument.load(x.pdf);(await doc.copyPages(s,s.getPageIndices())).forEach(q=>doc.addPage(q))}
      else{const pg=doc.addPage([595.28,841.89]),im=await doc.embedJpg(x.img),s=Math.min(481/im.width,680/im.height);
        pg.drawText(t,{x:57,y:780,size:13,font:fb,color:rgb(.184,.259,.337)});pg.drawImage(im,{x:(595.28-im.width*s)/2,y:760-im.height*s,width:im.width*s,height:im.height*s})}
    }
    const kk=await jana(dua);(await doc.copyPages(kk,kk.getPageIndices())).forEach(q=>doc.addPage(q));
  }
  else for(const x of F.resit)if(x.pdf){const s=await PDFDocument.load(x.pdf);(await doc.copyPages(s,s.getPageIndices())).forEach(q=>doc.addPage(q))}
  return {blob:new Blob([await doc.save()],{type:'application/pdf'}),pages:doc.getPageCount()};
}
let siap=null;
function untukWord(){
  const ukur=new Map(Object.values(F).flat().filter(x=>x.img).map(x=>[x.img,x]));
  if(S.mode!=='ppw')return {ukur,bahagian:[{isi:docLap(),saiz:10.5}]};
  const [surat,kertas]=docPpw(),lamp=[['bank','LAMPIRAN A: PENYATA BANK'],['sijil','LAMPIRAN B: SIJIL PENDAFTARAN PERTUBUHAN']].flatMap(([k,tajuk])=>F[k].map(x=>x.pdf?{tajuk,nota:`Selitkan fail "${x.name}" di sini, atau guna salinan dalam PDF penuh.`}:{tajuk,imej:x.img}));
  return {ukur,bahagian:[{isi:surat,saiz:10},...lamp,{isi:kertas,saiz:10.5}]};
}
const skrip=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(Error(u))};document.head.append(e)});
async function word(){
  if(ralat())return;
  const w=$('mword'),b=$('word');b.disabled=true;w.className='note';w.textContent='Tengah siapkan Word…';
  try{if(!window.docx)await skrip('vendor/docx.js');if(!window.buatWord)await skrip('word.js?v=9');
    const x=untukWord(),ok=await turun(await buatWord(x.bahagian,x.ukur),nama('docx'));
    w.innerHTML=ok?'<b>Word dah siap.</b> Nak guna Google Docs? Upload fail tu ke Google Drive, lepas tu buka dengan Google Docs.':'Word dah siap tapi belum disimpan.';
  }catch(e){console.error(e);w.className='err';w.textContent='Word tak jadi. Semak internet dan cuba lagi.'}
  b.disabled=false;
}
const nama=x=>`${S.mode==='ppw'?'PPW':'Laporan'} - ${S.f.program.replace(/[\\/:*?"<>|]+/g,' ').trim().slice(0,90)}.${x}`;
async function turun(data=siap.blob,fail=siap.nama){
  if(window.claude?.use){
    const d=await window.claude.use('downloads');
    if(!d)throw Error('PDF dah siap, tapi page ni tak boleh simpan fail untuk kau di sini. Minta link awam daripada pemilik borang.');
    try{await d.save({filename:fail,data})}catch(e){if(e.code==='declined')return false;throw Error(e.code==='host_unavailable'?'App ni tak boleh simpan fail. Buka link dalam browser.':'PDF tak dapat disimpan. Cuba tekan Muat turun sekali lagi.')}
    return true;
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=fail;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);return true;
}
function hantar(){
  const t=`Salam, saya nak hantar ${S.mode==='ppw'?'ppw':'laporan'} ${S.f.program.trim()} daripada ${S.f.ngo.trim()}.`,q=encodeURIComponent(t);
  return `<div class="send"><b>Hantar PDF tu kepada kami</b><p>Simpan PDF dulu, lepas tu attach sendiri dalam WhatsApp atau e-mel.</p>
<a class="btn go" target="_blank" rel="noopener" href="https://wa.me/${HANTAR.wa}?text=${q}">WhatsApp ${HANTAR.nama}</a><p>${HANTAR.papar}</p>
<a class="btn" href="mailto:${HANTAR.emel}?subject=${encodeURIComponent(siap.nama.replace(/\.pdf$/,''))}&body=${q}">Hantar guna e-mel</a><p>${HANTAR.emel}</p></div>`;
}
async function cubaTurun(){
  const m=$('msg');
  let t;try{t=await turun()?`<b>Siap, ${siap.pages} muka surat.</b> Baca sekali sebelum hantar.`:'PDF dah siap tapi belum disimpan.'}catch(e){t=`<p class="err">${esc(e.message)}</p>`}
  m.innerHTML=t+`<br><button type="button" class="btn" id="lagi" style="margin-top:10px">Muat turun PDF</button>${hantar()}`;
}
function ralat(){
  const e=semak(),m=$('msg');document.querySelectorAll('.bad').forEach(x=>x.classList.remove('bad'));$('mword').textContent=NOTA;$('mword').className='note';
  if(e.length){e.forEach(([i])=>$(i)?.classList.add('bad'));m.innerHTML=`<p class="err">Ada ${e.length} benda belum lengkap:</p><ul>${e.map(([i,t])=>`<li><button type="button" class="l" data-go="${i}">${esc(t)}</button></li>`).join('')}</ul>`}
  else if(m.querySelector('.err'))m.textContent='';
  return e.length>0;
}
const NOTA='Pilih Word kalau nak edit ayat lepas ni.';
$('word').onclick=word;
$('go').onclick=async()=>{
  const m=$('msg');if(ralat())return;
  $('go').disabled=true;m.textContent='Tengah siapkan PDF…';
  try{const r=await buat();siap={...r,nama:nama('pdf')};await cubaTurun()}
  catch(x){console.error(x);m.innerHTML=`<p class="err">PDF tak jadi. Cuba lagi, dan semak internet kau.</p>`}
  $('go').disabled=false;
};
let clr=0;
$('clr').onclick=()=>{if(!clr){$('clr').textContent='Betul? Tekan sekali lagi';clr=setTimeout(()=>{clr=0;$('clr').textContent='Kosongkan borang'},4000);return}
  clearTimeout(clr);clr=0;$('clr').textContent='Kosongkan borang';const m=S.mode;S=KOSONG();S.mode=m;for(const k in F)k.startsWith('foto')?delete F[k]:F[k]=[];siap=null;$('msg').textContent='';simpan();lukis()};
for(const m of ['ppw','lap'])$('t-'+m).onclick=()=>{S.mode=m;
  if(m==='lap'&&S.sub.length>1&&S.siri.length===1&&!S.siri[0].hadir&&!S.siri[0].nota&&!foto(S.siri[0]).length)S.siri=S.sub.map(r=>SIRI({nama:r.nama,lokasi:r.lokasi,tarikh:r.tarikh,kira:r.kira,tt:r.tt.map(x=>[...x])}));
  else if(m==='lap'&&S.siri.length===1&&!S.siri[0].lokasi){if(S.f.lokasi&&!S.siri[0].tt.some(x=>x[1].trim()))S.siri[0].tt=S.tt.map(x=>[...x]);S.siri[0].lokasi=S.f.lokasi||'';S.siri[0].tarikh=S.f.mula||''}
  if(m==='lap'&&!S.f.dana&&jum('a'))S.f.dana=rm(jum('a'));
  $('msg').textContent='';simpan();lukis()};
const form=$('form');form.onsubmit=e=>e.preventDefault();
form.addEventListener('input',e=>{const t=e.target,d=t.dataset;t.classList.remove('bad');
  if(d.f){const lama=S.f.jenis;S.f[d.f]=t.value;if(d.f==='jenis'&&(!S.f.latar.trim()||S.f.latar===JENIS[lama][1]))$('latar').value=S.f.latar=JENIS[t.value][1]}
  else if(d.s)S[d.s]=t.value;
  else if(d.tick)S[d.tick]=[...form.querySelectorAll(`[data-tick=${d.tick}]:checked`)].map(x=>x.value);
  else if(d.l){const a=d.l.split('.'),z=a.pop();a.reduce((o,k)=>o[k],S)[z]=t.value}
  else return;
  simpan();kira()});
form.addEventListener('change',e=>{const t=e.target;if(t.dataset.up){const fs=[...t.files];t.value='';terima(t.dataset.up,fs)}
  else if(t.classList.contains('amt')||t.id==='target'||t.id==='dana'){const c=sen(t.value);if(c){t.value=rm(c);t.dispatchEvent(new Event('input',{bubbles:true}))}}});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(t.id==='lagi')return void cubaTurun();
  if(d.go){const x=$(d.go),dt=x?.closest('details');if(dt)dt.open=true;x?.scrollIntoView({block:'center'});x?.focus({preventScroll:true});return}
  const st=(d.add||d.del||'').split('.');
  if(st[0]==='atur'){const [,k,i,j]=st,a=S[k][i].tt;if(d.add)a.push(['','']);else a.splice(j,1);simpan();senarai();kira();if(d.add)$(`${k==='sub'?'sb':'sr'}${i}m${a.length-1}`).focus();return}
  if(t.id==='bahagi'){const c=sen(S.f.target);if(!c){$('target').focus();return}agih(c,S.bajet.map(b=>b.w)).forEach((v,i)=>S.bajet[i].a=rm(v))}
  else if(d.add)({sub:()=>{if(!S.sub.length)S.sub.push(SUB());S.sub.push(SUB())},tt:()=>S.tt.push(['','']),siri:()=>{const x=S.siri[0];if(S.siri.length===1){S.f.lokasi||=x.lokasi;S.f.mula||=x.tarikh;S.f.hadir||=x.hadir}S.siri.push(SIRI())},bj:()=>S.bajet.push({n:'',d:'',a:'',s:'',w:10})})[d.add]();
  else if(d.del){const [a,i]=d.del.split('.'),[x]=S[a].splice(i,1);
    if(a==='sub'||a==='siri')delete F['foto'+x.id]}
  else if(d.rm){const [k,i]=d.rm.split('.');F[k].splice(i,1);fail(k);kira();return}
  else if(d.up1){const [k,n]=d.up1.split('.'),i=+n;[F[k][i-1],F[k][i]]=[F[k][i],F[k][i-1]];fail(k);return}
  else return;
  simpan();if(/^s(ub|iri)/.test(d.add||d.del||''))lukis();else senarai();kira()});
let draf=null;try{draf=JSON.parse(localStorage.getItem(KEY))}catch{}
muat(draf);lukis();
window.claude?.hot?.ready?.(d=>{if(d?.f){muat(d);lukis()}});
}
