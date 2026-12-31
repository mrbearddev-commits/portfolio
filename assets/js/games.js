
const LEGAL_HUB = "https://mrbearddev-commits.github.io/web/";
const SUPPORT_EMAIL = "mr.beard.dev@gmail.com";
const GAMES = [
  {
    id:"color-clock", title:"Color Clock - Pin Wheel", genre:"Casual Puzzle",
    platforms:["google-play"], status:"live",
    statusLabel:{en:"Out now", tr:"Yayında"},
    image:"assets/games/color-clock.webp", accent:"#FFD23F",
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
  }
];
