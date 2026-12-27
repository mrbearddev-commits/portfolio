
const LEGAL_HUB = "https://mrbearddev-commits.github.io/web/";
const SUPPORT_EMAIL = "mr.beard.dev@gmail.com";
const GAMES = [
  {
    id:"color-clock", title:"Color Clock - Pin Wheel", genre:"Casual Puzzle",
    platforms:["google-play"], status:"live",
    statusLabel:{en:"Out now", tr:"Yayında"},
    image:"https://play-lh.googleusercontent.com/pcsb/AEecphbwvE_fZQLRg0KQRktvR1xeSKF1iQu56-su1b_ENhl5LtIAFyganvnNoGZEjg-sFb2m7SumBZsx3UKeT9dcLgDncdUmCw=w1600-h1600", accent:"#FFD23F",
    shots:[
      "https://play-lh.googleusercontent.com/pcsb/AEecphbwvE_fZQLRg0KQRktvR1xeSKF1iQu56-su1b_ENhl5LtIAFyganvnNoGZEjg-sFb2m7SumBZsx3UKeT9dcLgDncdUmCw=w1600-h1600",
      "https://play-lh.googleusercontent.com/pcsb/AEecphbPivYM-H1TwQCNugagir6B2cNxWMDxWZyNtY7Nbqx1tebbwvb2YkUHcKLk9cGdxkL-b6pOPVZPe7stD-Vg2ZXUC7fCJ8A=w1600-h1600",
      "https://play-lh.googleusercontent.com/pcsb/AEecphY4vaKUqfp7VrVCdYzv7LkShY04BWvQ-t9GiQRlot2-_sXMG7h9NN1yQw6rx_I8bKmnqJIsvJRwCrsjfv9IKjNcp67UaDQ=w1600-h1600",
      "https://play-lh.googleusercontent.com/pcsb/AEecphZPDtcWMMjJysvCQbdRy6klMEz2DKFdllLEHzBSaggKBsYaYFu7HsrQXYr4AF0uh7SC_YV2S1BlJxQGsM1jZuiXSlF3SNs=w1600-h1600",
      "https://play-lh.googleusercontent.com/pcsb/AEecphb1BsRUly7fwGoVxtXTSocHNk5HRwN0DQo4MtStB_lV_h9vn3UCnYSFRMbLtIT27OBOQtby5pJYJ6ZMjhgfh1u-Cc_JYwc=w1600-h1600"
    ],
    tagline:{en:"Spin the wheel, match the colors, beat the clock.", tr:"Çarkı çevir, renkleri eşleştir, süreye karşı yarış."},
    desc:{en:"A fast, colorful puzzle game: spin the pinwheel, line up matching colors and keep the timer from running out. Easy to learn, hard to master, with quick rounds for short breaks.",
          tr:"Hızlı ve rengarenk bir bulmaca oyunu: çarkı çevir, aynı renkleri hizala ve sürenin bitmesine izin verme. Öğrenmesi kolay, ustalaşması zor; kısa molalar için hızlı turlar."},
    features:{en:["One-touch controls","Rising difficulty & combos","Quick rounds","Plays offline"], tr:["Tek dokunuşla kontrol","Artan zorluk ve kombolar","Hızlı turlar","Çevrimdışı oynanır"]},
    stores:{googlePlay:"https://play.google.com/store/apps/details?id=com.mrbearddev.ColorClock", appStore:null, steam:null}
  },
  {
    id:"gizmo-word", title:"Gizmo Word - 3D Word Puzzle", genre:"Word Puzzle",
    platforms:["app-store"], status:"live",
    statusLabel:{en:"Out now", tr:"Yayında"},
    image:"assets/games/IMG_0053.webp", accent:"#2EFF8A",
    shots:[54,55,56,57,58,59].map(n=>"assets/games/IMG_00"+n+".webp"),
    tagline:{en:"Spin the cube, find the letters, fill the grid.", tr:"Küpü çevir, harfleri bul, bulmacayı doldur."},
    desc:{en:"Spin a 3D cube to reveal letters, tap them to build words and fill the crossword grid before time runs out. 1,000 levels, a daily puzzle and a leaderboard, in English and Turkish.",
          tr:"3D küpü çevirip harfleri bul, dokunarak kelimeler kur ve süre bitmeden bulmacayı doldur. 1.000 bölüm, günlük bulmaca ve liderlik tablosu; Türkçe ve İngilizce."},
    features:{en:["1,000 levels","Daily puzzle & leaderboard","Hints, light & dark themes","English & Turkish"], tr:["1.000 bölüm","Günlük bulmaca ve liderlik tablosu","İpuçları, açık ve koyu tema","Türkçe ve İngilizce"]},
    stores:{googlePlay:null, appStore:"https://apps.apple.com/tr/app/gizmo-word-3d-word-puzzle/id6847301286", steam:null}
  },
  {
    id:"doodle-match", title:"Doodle Match", genre:"Casual Puzzle",
    platforms:["google-play","app-store"], status:"live",
    statusLabel:{en:"Available soon", tr:"Cok yakinda"},
    image:"assets/games/doodle-match.webp", accent:"#FFD23F",
    tagline:{en:"Hand-drawn match puzzle. Quick to learn, hard to put down.", tr:"El cizimi eslestirme bulmacasi. Ogrenmesi kolay, birakmasi zor."},
    desc:{en:"Doodle Match turns a sketchbook into a puzzle board. Match cute doodle monsters, sweets and stars, chain combos and clear colourful levels in short, satisfying sessions. Built for one-thumb play anywhere.",
          tr:"Doodle Match, eskiz defterini bir bulmaca tahtasina ceviriyor. Sevimli doodle canavarlari, tatlilar ve yildizlari eslestir, kombo yap ve renkli bolumleri kisa ama tatmin edici seanslarda bitir. Tek parmakla her yerde oyna."},
    features:{en:["100+ hand-crafted levels","Combo & booster system","Offline play","Daily challenges"], tr:["100+ el yapimi bolum","Kombo ve guclendirici sistemi","Cevrimdisi oynama","Gunluk gorevler"]},
    stores:{googlePlay:"#", appStore:"#", steam:null}
  },
  {
    id:"beard-strike", title:"Beard Strike: Top-Down Royale", genre:"Top-Down Shooter - Battle Royale",
    platforms:["google-play","app-store"], status:"coming",
    statusLabel:{en:"Coming Soon", tr:"Yakinda"},
    image:"assets/games/beard-strike.webp", accent:"#FF3B3B",
    tagline:{en:"Fast top-down battles. Smart cover, quick aim, last one standing.", tr:"Hizli tepeden bakis savaslari. Akilli siper, hizli nisan, ayakta kalan son kisi."},
    desc:{en:"A mobile-first top-down shooter built for short, intense matches. Drop in, loot fast, use cover, stairs and multi-floor buildings, plant / defuse the bomb in Bomb Mode, and survive the shrinking zone in Royale Mode. Joystick + smart aim, 5v5 and solo modes.",
          tr:"Mobil icin tasarlanmis, kisa ve yogun maclara odakli tepeden bakis nisanci oyunu. Hizli loot yap, siperi, merdivenleri ve cok katli binalari kullan, Bomba Modu'nda bombayi kur / imha et, Royale Modu'nda daralan alanda hayatta kal. Joystick + akilli nisan, 5v5 ve solo modlar."},
    features:{en:["Battle Royale + 5v5 + Bomb Defusal","Multi-floor buildings & stairs","Jump, roll, prone & vault","Mobile joystick + smart aim"], tr:["Battle Royale + 5v5 + Bomba Imha","Cok katli binalar ve merdivenler","Ziplama, yuvarlanma, yere yatma","Mobil joystick + akilli nisan"]},
    stores:{googlePlay:"#", appStore:"#", steam:null}
  },
  {
    id:"forest-maze", title:"Forest Maze: Escape", genre:"First-Person Maze - Survival",
    platforms:["google-play","app-store"], status:"coming",
    statusLabel:{en:"Coming Soon", tr:"Yakinda"},
    image:"assets/games/maze-forest.webp", accent:"#2EFF8A",
    tagline:{en:"The maze shifts. The traps move. Escape before it changes again.", tr:"Labirent degisiyor. Tuzaklar hareket ediyor. Tekrar degismeden kac."},
    desc:{en:"A first-person 3D maze runner in a living forest. Walls, pits and traps shift on a timer, monsters patrol the dark, and keys, weapons and bombs are hidden in rooms. Every run feels different.",
          tr:"Canli bir ormanda gecen birinci sahis 3D labirent oyunu. Duvarlar, cukurlar ve tuzaklar zamanlayiciyla degisiyor, canavarlar karanlikta devriye geziyor, anahtarlar, silahlar ve bombalar odalarda sakli. Her kosu farkli."},
    features:{en:["First-person immersive view","Shifting maze on a timer","Pits, saws, traps & monsters","Rooms, doors, keys & missions"], tr:["Birinci sahis surukleyici gorus","Zamanlayiciyla degisen labirent","Cukur, testere, tuzak ve canavarlar","Odalar, kapilar, anahtarlar ve gorevler"]},
    stores:{googlePlay:"#", appStore:"#", steam:null}
  },
  {
    id:"wuxing", title:"WuXing: Elemental Quest", genre:"Story-Driven 3D Adventure",
    platforms:["steam"], status:"wishlist",
    statusLabel:{en:"Wishlist on Steam", tr:"Steam'de Istek Listesine Ekle"},
    image:"assets/games/wuxing.webp", accent:"#7AA2FF",
    tagline:{en:"Choose one of 5 elements. Learn spells. Become a legend.", tr:"5 elementten birini sec. Buyuleri ogren. Efsane ol."},
    desc:{en:"A story-driven 3D adventure set in China. Play a young hero who trains in a fight-club-like school, chooses Water, Fire, Air, Earth or Lightning, completes quests to learn new spells, and follows a long, dialogue-rich story. English subtitles, immersive world, hours of play.",
          tr:"Cin'de gecen hikaye odakli 3D macera. Dovus kulubu benzeri bir okulda egitim alan genc bir kahramani oyna, Su, Ates, Hava, Toprak veya Yildirim'dan birini sec, yeni buyuler ogrenmek icin gorevleri tamamla ve uzun, diyalog dolu bir hikayeyi takip et. Ingilizce altyazi, surukleyici dunya, saatlerce oynanis."},
    features:{en:["5 elemental magic paths","Quest & spell progression","Story, dialogue & choices","Toggleable English subtitles"], tr:["5 element buyu yolu","Gorev ve buyu ilerlemesi","Hikaye, diyalog ve secimler","Acilabilir Ingilizce altyazi"]},
    stores:{googlePlay:null, appStore:null, steam:"#"}
  }
];
