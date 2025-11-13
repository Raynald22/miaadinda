// Floating hearts lembut di background (global dekor)
function createFloatingHearts() {
  const count = 10;
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "heart-floating";
    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDelay = Math.random() * 8 + "s";
    h.style.animationDuration = 8 + Math.random() * 10 + "s";
    h.style.opacity = (0.15 + Math.random() * 0.25).toString();
    document.body.appendChild(h);
  }
}

// dekor hearts background CSS (reuse dari versi sebelumnya)
const heartCss = `
.heart-floating{
  position:fixed;
  width:16px;height:16px;
  border-radius:50%;
  background:radial-gradient(circle at 30% 30%,#fff 0,#ff7ea3 40%,#ff4b8f 100%);
  opacity:.25;
  animation:floatUp 12s linear infinite;
  pointer-events:none;
  filter:blur(.3px);
  z-index:0;
}
.heart-floating::before,
.heart-floating::after{
  content:"";
  position:absolute;
  width:100%;height:100%;
  border-radius:50%;
  background:inherit;
}
.heart-floating::before{transform:translateX(-50%);}
.heart-floating::after{transform:translateY(-50%);}
@keyframes floatUp{
  0%{transform:translateY(40vh) scale(.7);opacity:0;}
  20%{opacity:.35;}
  80%{opacity:.15;}
  100%{transform:translateY(-40vh) scale(1.05);opacity:0;}
}
`;
const styleTag = document.createElement("style");
styleTag.textContent = heartCss;
document.head.appendChild(styleTag);

// Surat utama
const mainLetter = {
  body: `Hai sayangku, Mia.  
Aku tahu beberapa hari terakhir ini kamu lagi capek-capeknya, lagi penuh sama materi, rangkuman, dan hal-hal yang bikin kepala kamu kerja ekstra. Tapi dari semua itu, aku cuma mau Mia tahu satu hal… kamu hebat. Beneran hebat.

Aku lihat gimana kamu berusaha, meskipun kadang ngedumel dikit karena materi nggak habis-habis. Aku lihat gimana kamu tetap lanjut, padahal mata kamu udah minta libur nasional. Dan aku bangga banget sama itu.

Belajarnya pelan-pelan aja ya, sayang. Nggak usah maksa sampai kamu lupa diri sendiri. Kalau capek, istirahat sebentar nggak pernah jadi dosa kok. Minum dulu, tarik napas, terus ingat kalau kamu nggak harus sempurna… cukup jadi Mia yang selama ini aku kenal: yang kuat, yang lembut, yang lucu, dan yang selalu bikin aku pengen ada di sebelah kamu untuk nyemangatin.

UTS ini penting, tapi hati dan kepala kamu jauh lebih penting buat aku. Nilai bisa naik turun, tapi kamu nggak akan berubah—tetap seseorang yang aku percaya, bahkan saat kamu lagi ragu sama dirimu sendiri.

Jadi, pelan-pelan ya, sayang. Kamu nggak sendirian. Aku di sini, bangga banget sama kamu, dan dukung kamu serius… walaupun tetep diselingi dikit candaan biar kamu nggak spaneng. 🤍

<span class="highlight-anim">Dan kalau suatu hari nanti kamu lupa seberapa hebat kamu, ingetin aja ke aku. Biar aku yang ngingetin lagi, berkali-kali.</span>`,

  sign: "Dari seseorang yang sayangnya kebanyakan ke Mia, Rey ✨",
};

// pesan semangat (toast)
const encouragingMessages = [
  "Sayang, Mia udah sejauh ini… jangan lupa bangga sama diri sendiri ya. 🤍",
  "Kalau mulai mumet, tarik napas dulu. Dunia nggak akan marah kok kalau Mia istirahat sebentar. 😌",
  "Kalau ada soal yang bikin kamu bingung, ingat… kamu lebih pintar daripada yang kamu pikirkan, sayang. 🌤️",
  "UTS cuma ngetes materi, bukan ngukur betapa kerennya Mia. Itu udah aku yang ngukur, dan hasilnya tinggi banget. 🫶",
  "Nggak harus perfect kok. Yang penting Mia sudah usaha. Sisanya biar takdir dan sedikit keberuntungan (plus aku). ✨",
  "Kalau lelah, jangan dipaksa ya. Nanti yang sedih bukan cuma kamu, aku juga. 😭💗",
  "Sehectic apapun UTS, Mia tetap favoritku. Mau susah kayak apa pun, tetap kamu nomor satu. 💖",
  "Mia hebat bukan karena selalu bisa… tapi karena selalu mau berusaha. Itu yang bikin aku bangga banget. 🌙",
];

// charm text (teks di bawah tombol charm)
const charmTexts = [
  "Charm keberuntungan aktif! Efek samping: senyum tiba-tiba dan percaya diri meningkat. 🍀",
  "Buff UTS aktif: +20 fokus, +15 ketenangan, dan +1000 rasa sayang dari aku ke Mia. 🎮",
  "Notifikasi semesta: “Mia nggak perlu khawatir, hasilnya bakal baik-baik aja.” ☁️",
  "Satu pelukan virtual sudah dikirim. Efeknya: hati hangat + pikiran tenang. 🤗",
  "Mode ‘Tenang, kamu pasti bisa’ telah diaktifkan. Semangat langsung naik 70%. ✨",
  "Charm sukses! Soal-soal tiba-tiba keliatan sedikit lebih jinak. Mungkin takut sama Mia. 😌🍀",
];

// “fortune cookie” mini untuk easter egg
const easterMessages = [
  "Fun fact: probability aku bangga sama Mia hari ini = 100%.",
  "Spoiler dikit: masa depan Mia yang lagi baca ini tuh lagi senyum karena UTS-nya lewat juga.",
  "Rahasia kecil: setiap kali Mia belajar, ada satu orang di dunia yang diam-diam ikut bangga. (Yap, aku.)",
];

document.addEventListener("DOMContentLoaded", () => {
  createFloatingHearts();

  const body = document.body;
  const pageBlur = document.getElementById("pageBlur");
  const envelope = document.getElementById("envelope");
  const seal = document.getElementById("seal");
  const letterShell = document.querySelector(".letter-shell");
  const letter = document.getElementById("letter");
  const charmBtn = document.getElementById("charmBtn");
  const handToggle = document.getElementById("handToggle");
  const moreLoveBtn = document.getElementById("moreLoveBtn");
  const charmText = document.getElementById("charmText");
  const letterBody = document.getElementById("letterBody");
  const letterSign = document.getElementById("letterSign");
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const bgm = document.getElementById("bgm");
  const musicToggle = document.getElementById("musicToggle");
  const miaStatus = document.getElementById("miaStatus");
  const miaEasterEgg = document.getElementById("miaEasterEgg");

  let isOpened = false;
  let toastTimeoutId = null;
  let musicTouched = false;

  // night mode auto (jam >= 21 atau < 6)
  const hour = new Date().getHours();
  if (hour >= 21 || hour < 6) {
    body.classList.add("night");
  }

  // Mode Mia status
  function updateMiaStatus() {
    if (!miaStatus) return;
    let text;
    if (hour < 10) {
      text = "Pagi ini: mode ‘Mia lagi siap-siap UTS’. Jangan lupa sarapan tipis dulu ya, sayang. 🌤️";
    } else if (hour < 16) {
      text = "Siang ini: Mia lagi berjuang. Kalau capek, minum dulu dan tarik napas pelan-pelan. 💧";
    } else if (hour < 21) {
      text = "Sore / malam: waktunya Mia pelan-pelan tutup buku dan jaga badan biar besok segar. 🌙";
    } else {
      text = "Larut malam: kalau Mia masih belajar, please habis ini istirahat ya. Aku sayang kamu. 🤍";
    }
    miaStatus.textContent = text;
  }
  updateMiaStatus();

  // render surat (pakai innerHTML karena ada span highlight)
  function renderLetter() {
    letterBody.innerHTML = mainLetter.body;
    letterSign.textContent = mainLetter.sign;

    // aktifkan animasi highlight sedikit setelah surat muncul
    setTimeout(() => {
      const hl = document.querySelector(".highlight-anim");
      if (hl) {
        hl.classList.add("active");
      }
    }, 900);
  }

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add("show");

    if (toastTimeoutId) clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }

  function updateMusicToggle() {
    if (!musicToggle) return;
    const textSpan = musicToggle.querySelector(".music-text");
    if (!textSpan) return;

    if (bgm && !bgm.paused) {
      musicToggle.classList.add("playing");
      textSpan.textContent = "BGM: On (Multo)";
    } else {
      musicToggle.classList.remove("playing");
      textSpan.textContent = "BGM: Off";
    }
  }

  // heart burst dari segel
  function spawnHeartBurst() {
    if (!envelope) return;
    const rect = envelope.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height * 0.55;

    for (let i = 0; i < 9; i++) {
      const h = document.createElement("div");
      h.className = "pop-heart";
      h.textContent = "❤";
      const angle = (Math.PI * 2 * i) / 9;
      const distance = 40 + Math.random() * 20;
      const dx = Math.cos(angle) * distance;
      const dy = -Math.abs(Math.sin(angle) * distance) - 10;
      h.style.setProperty("--dx", dx + "px");
      h.style.setProperty("--dy", dy + "px");
      h.style.left = centerX + "px";
      h.style.top = centerY + "px";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }
  }

  function openEnvelope() {
    if (isOpened) return;
    isOpened = true;

    envelope.classList.add("open");
    seal.style.pointerEvents = "none";
    envelope.classList.remove("ready");
    envelope.style.animation = "none";
    envelope.style.opacity = "0.08";

    spawnHeartBurst();

    // blur background & glow
    if (pageBlur) {
      pageBlur.classList.add("active");
      setTimeout(() => {
        pageBlur.classList.remove("active");
      }, 900);
    }
    if (letterShell) {
      setTimeout(() => {
        letterShell.classList.add("glow");
      }, 250);
    }

    setTimeout(() => {
      letter.classList.add("visible");
    }, 350);

    // coba mulai BGM
    if (bgm && !musicTouched) {
      musicTouched = true;
      bgm.volume = 0.6;
      bgm.play().then(updateMusicToggle).catch(() => {});
    }
  }

  // initial
  renderLetter();
  updateMusicToggle();

  // envelope cinematic ready setelah sedikit delay
  setTimeout(() => {
    envelope.classList.add("ready");
  }, 300);

  // events
  seal.addEventListener("click", openEnvelope);
  envelope.addEventListener("click", openEnvelope);

  charmBtn.addEventListener("click", () => {
    const text = charmTexts[Math.floor(Math.random() * charmTexts.length)];
    charmText.textContent = text;
    charmText.style.fontWeight = "500";

    // bonus fortune kecil di toast
    const fortune = easterMessages[Math.floor(Math.random() * easterMessages.length)];
    showToast(fortune);
  });

  moreLoveBtn.addEventListener("click", () => {
    const msg = encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
    showToast(msg);
  });

  // tombol tulisan tangan
  handToggle.addEventListener("click", () => {
    body.classList.toggle("hand-mode");
    handToggle.textContent = body.classList.contains("hand-mode")
      ? "✍️ Mode tulisan biasa"
      : "✍️ Mode tulisan tangan";
  });

  // musik toggle
  if (musicToggle) {
    musicToggle.addEventListener("click", () => {
      if (!bgm) return;
      musicTouched = true;
      if (bgm.paused) {
        bgm.volume = 0.6;
        bgm.play().then(updateMusicToggle).catch(() => {});
      } else {
        bgm.pause();
        updateMusicToggle();
      }
    });
  }

  // easter egg di nama Mia
  if (miaEasterEgg) {
    miaEasterEgg.addEventListener("click", () => {
      showToast("Tombol rahasia ditemukan: fakta penting hari ini—aku sayang Mia sekali. 💗");
    });
  }
});
