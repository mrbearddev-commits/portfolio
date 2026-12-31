
let lang = localStorage.getItem('mb-lang') || 'en';
const T = {
  en: {
    navGames:"Games", navStudio:"Studio", navPrivacy:"Privacy", navContact:"Contact",
    heroEyebrow:"Independent Mobile Game Studio",
    heroTitle:"We make games <span>you can't</span> <em>put down.</em>",
    heroLead:"MR BEARD builds immersive, story-rich mobile games - from quick color matching to 3D word puzzles. Play on Google Play and the App Store.",
    ctaGames:"Explore Games", ctaStudio:"Meet the Studio",
    storeNote:"All games link to their official store pages. Privacy, Terms and Data Deletion are handled in one place for every game.",
    gamesTitle:"Our Games", gamesSub:"Tap a card for details, features and store links. New games are added here first.",
    all:"All", google:"Google Play", apple:"App Store", steam:"Steam", coming:"Coming Soon",
    searchPh:"Search games...",
    studioTitle:"A small studio, big worlds.", studioSub:"We focus on one thing: games that make you fall in love and keep playing. Long stories, smart systems, polished controls.",
    p1Title:"Immersive, not shallow", p1:"Realistic visuals, atmosphere and sound that pull you in - not a 5-minute distraction.",
    p2Title:"Built for mobile", p2:"One-thumb controls, joystick + smart aim, clear UI, offline where it makes sense.",
    p3Title:"Made to finish slowly", p3:"Quests, progression and secrets that reward players who stay. We build games to be lived in.",
    p4Title:"Fair & transparent", p4:"One Privacy Policy, one Terms page, one Data Deletion flow for every game.",
    processTitle:"How we build", processSub:"Idea - prototype - polish - launch - live updates. Player feedback shapes every update.",
    privacyTitle:"Privacy, Terms & Support - one hub for everything",
    privacySub:"Google Play and App Store listings for every MR BEARD game point to the same legal hub. That keeps store review simple and players safe.",
    privacyCard:"Privacy Policy", termsCard:"Terms of Use", deleteCard:"Data Deletion",
    privacyDesc:"What we collect, why, and how ads / analytics work in our games.",
    termsDesc:"The rules for playing our games and using this site.",
    deleteDesc:"How to request deletion of your game data.",
    openHub:"Open Legal Hub", supportTitle:"Support",
    supportDesc:"Stuck, bug, or want a feature? Email us - include your game name, device and store (Google Play / App Store).",
    contactTitle:"Let's talk", contactSub:"For players, press, publishers and collaborators.",
    send:"Send via Email", name:"Name", email:"Email", msg:"Message",
    footerNote:"MR BEARD DEVELOPER STUDIO. All games, logos and art on this site belong to the studio."
  },
  tr: {
    navGames:"Oyunlar", navStudio:"Studyo", navPrivacy:"Gizlilik", navContact:"Iletisim",
    heroEyebrow:"Bagimsiz Mobil Oyun Studyosu",
    heroTitle:"Birakamayacagin <span>oyunlar</span> <em>yapiyoruz.</em>",
    heroLead:"MR BEARD; hizli renk eslestirmeden 3D kelime bulmacalarina surukleyici mobil oyunlar yapiyor. Google Play ve App Store'da oyna.",
    ctaGames:"Oyunlari Kesfet", ctaStudio:"Studyoyu Tani",
    storeNote:"Tum oyunlar resmi magaza sayfalarina baglanir. Gizlilik, Kosullar ve Veri Silme her oyun icin tek yerden yonetilir.",
    gamesTitle:"Oyunlarimiz", gamesSub:"Detay, ozellik ve magaza baglantilari icin karta dokun. Yeni oyunlar once burada yayinlanir.",
    all:"Tumu", google:"Google Play", apple:"App Store", steam:"Steam", coming:"Yakinda",
    searchPh:"Oyun ara...",
    studioTitle:"Kucuk studyo, buyuk dunyalar.", studioSub:"Tek odagimiz var: asik olup uzun uzun oynayacagin oyunlar. Uzun hikayeler, akilli sistemler, rafine kontroller.",
    p1Title:"Surukleyici, sig degil", p1:"Seni icine ceken gercekci gorseller, atmosfer ve ses - 5 dakikalik oyalanma degil.",
    p2Title:"Mobil icin tasarlandi", p2:"Tek parmak kontrol, joystick + akilli nisan, net arayuz, gerektiginde cevrimdisi.",
    p3Title:"Yavas bitirmen icin yapildi", p3:"Kalan oyuncuyu odullendiren gorevler, ilerleme ve sirlar. Oyunlarimiz yasanmak icin yapiliyor.",
    p4Title:"Adil ve seffaf", p4:"Her oyun icin tek Gizlilik Politikasi, tek Kullanim Kosullari, tek Veri Silme akisi.",
    processTitle:"Nasil yapiyoruz", processSub:"Fikir - prototip - cilalama - yayin - canli guncellemeler. Oyuncu geri bildirimi her guncellemeyi sekillendirir.",
    privacyTitle:"Gizlilik, Kosullar ve Destek - her sey icin tek merkez",
    privacySub:"Her MR BEARD oyununun Google Play ve App Store sayfasi ayni yasal merkeze baglanir. Bu, magaza onayini kolaylastirir ve oyunculari korur.",
    privacyCard:"Gizlilik Politikasi", termsCard:"Kullanim Kosullari", deleteCard:"Veri Silme",
    privacyDesc:"Ne topluyoruz, neden, oyunlarimizda reklam / analitik nasil calisiyor.",
    termsDesc:"Oyunlarimizi ve bu siteyi kullanma kurallari.",
    deleteDesc:"Oyun verinin silinmesini nasil istersin.",
    openHub:"Yasal Merkezi Ac", supportTitle:"Destek",
    supportDesc:"Takildin mi, hata mi buldun, ozellik mi istiyorsun? Bize yaz - oyun adi, cihaz ve magazani (Google Play / App Store) ekle.",
    contactTitle:"Konusalim", contactSub:"Oyuncular, basin, yayincilar ve is birligi icin.",
    send:"E-posta ile Gonder", name:"Adin", email:"E-posta", msg:"Mesajin",
    footerNote:"MR BEARD DEVELOPER STUDIO. Bu sitedeki tum oyunlar, logolar ve gorseller studyoya aittir."
  }
};
let activeFilter='all';
let query='';
function applyLang(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k=el.getAttribute('data-i18n');
    if(T[lang][k]) el.innerHTML=T[lang][k];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{ el.placeholder=T[lang][el.getAttribute('data-i18n-ph')]||el.placeholder; });
  document.getElementById('langBtn').textContent = lang==='en' ? 'TR' : 'EN';
  renderGames();
}
const BADGES = {
  googlePlay:{label:'Get it on Google Play', cls:'gp', src:'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png'},
  appStore:{label:'Download on the App Store', cls:'as', src:'https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg'}
};
function storeButtons(g){
  return Object.keys(BADGES).filter(k=>g.stores[k]).map(k=>{
    const b=BADGES[k];
    return '<a class="store-link '+b.cls+'" href="'+g.stores[k]+'" target="_blank" rel="noopener" aria-label="'+g.title+' - '+b.label+'"><img src="'+b.src+'" alt="'+b.label+'"></a>';
  }).join('');
}
function renderGames(){
  const grid=document.getElementById('gamesGrid');
  const list=GAMES.filter(g=>{
    if(activeFilter==='all') return true;
    if(activeFilter==='coming') return g.status!=='live';
    return g.platforms.includes(activeFilter);
  }).filter(g=> (g.title+' '+g.genre+' '+g.tagline[lang]).toLowerCase().includes(query.toLowerCase()));
  grid.innerHTML=list.map(g=>{
    return '<article class="card" onclick="openGame(\''+g.id+'\')">'
      + '<img src="'+g.image+'" alt="'+g.title+'">'
      + '<div class="card-in"><div class="meta"><span class="pill">'+g.genre+'</span><span class="pill green">'+g.statusLabel[lang]+'</span></div>'
      + '<h3>'+g.title+'</h3><p class="tagline">'+g.tagline[lang]+'</p>'
      + '<p class="mini">'+g.desc[lang].slice(0,130)+'...</p>'
      + '<div class="card-actions" onclick="event.stopPropagation()">'+storeButtons(g)+'<a class="btn small ghost" href="'+LEGAL_HUB+'" target="_blank" rel="noopener">Privacy</a></div>'
      + '</div></article>';
  }).join('') || '<p style="color:var(--muted)">No games found.</p>';
  document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active', b.dataset.filter===activeFilter));
}
function openGame(id){
  const g=GAMES.find(x=>x.id===id); if(!g) return;
  document.getElementById('modalImg').src=g.image;
  document.getElementById('modalTitle').textContent=g.title;
  document.getElementById('modalGenre').textContent=g.genre+' - '+g.statusLabel[lang];
  document.getElementById('modalDesc').textContent=g.desc[lang];
  document.getElementById('modalFeatures').innerHTML=g.features[lang].map(f=>'<li>'+f+'</li>').join('');
  document.getElementById('modalShots').innerHTML=(g.shots||[]).map((s,i)=>'<a href="'+s+'" target="_blank" rel="noopener"><img src="'+s+'" alt="'+g.title+' screenshot '+(i+1)+'" loading="lazy"></a>').join('');
  document.getElementById('modalShots').scrollLeft=0;
  document.getElementById('modalStores').innerHTML=storeButtons(g)+'<a class="btn ghost" href="'+LEGAL_HUB+'" target="_blank" rel="noopener">Privacy Policy</a>';
  document.getElementById('modal').classList.add('open');
}
function closeModal(){ document.getElementById('modal').classList.remove('open'); }
document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('langBtn').onclick=()=>{ lang=lang==='en'?'tr':'en'; localStorage.setItem('mb-lang',lang); applyLang(); };
  document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{ activeFilter=b.dataset.filter; renderGames(); });
  document.getElementById('searchInput').oninput=(e)=>{ query=e.target.value; renderGames(); };
  document.getElementById('modal').onclick=(e)=>{ if(e.target.id==='modal') closeModal(); };
  const form=document.getElementById('contactForm');
  if(form) form.onsubmit=(e)=>{ e.preventDefault(); const n=document.getElementById('fName').value, em=document.getElementById('fEmail').value, m=document.getElementById('fMsg').value; window.location.href='mailto:'+SUPPORT_EMAIL+'?subject='+encodeURIComponent('Website contact from '+n)+'&body='+encodeURIComponent(m+'\n\nFrom: '+n+' ('+em+')'); };
  applyLang();
});
