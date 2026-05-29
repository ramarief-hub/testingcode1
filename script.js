// JAVASCRIPT: Logika Interaktivitas & Fitur Kompleks

let envelopeOpened = false;
const audio = document.getElementById("bg-audio");
const vinyl = document.getElementById("vinyl");
const musicTitle = document.getElementById("music-title");

// Teks Utama (Efek Mengetik)
const textStory = "Hawooo yanteaa... Semangat yaahhh buat belajar mandirinya unairnyaa. Kemarin pengumuman UTBK kemarin pasti ada rasa menyesal, terpukul dan berat banget buat kamu. Tapiii selalu aku bilang bahwa **ga apa kokk untuk kamu nangisin itu, tumpahin ajaa ga apaa** selama kamu setelah nangis ituu bangkit lagi yahhh soalnya jalan unair endak cuman di UTBK.\n\n Kamu engga sendiri kok yan buat ngehadapin inii kamu ada teman-teman mu, hanny, devy dan yang lain yang sama merjuangin unair jugaa daann tentunya ada aku yang bisa kamu curhatin dan minta i tolonggg. jangan lupa itu yeahhh.\n\n Rencana tuhan itu jauh lebih besar, dan rute suksesmu mungkin awal-awal susahh akan tetapii nantinya kamu akan merasakan bahagiaa. Karena gagalnya kamu di UTBK ga bisa mendefinisikan seberapa kerja keras dan berharganya kamuu.\n\n kamu masih yantea yang aku kenal kokk yang pantang menyerah dan menghadapi ujian tapi sambil minum matcha dulu wkwkwkkwkwkw. Jadi tetap semangat yeah belajar mandiri uneirnyaa. Aku tunggu ITS boys dan Unair girl ituuuu!!!!!⚙️💛💙🦅";

// Kumpulan Alasan untuk Tab Kapsul Semangat
const reasons = [
    "Kamu pernah gagal berkali-kali sebelumnyaa dan kamu bisa bangkit dari kegagalan tersebut jadi tetap semangattt!! 🙌 ",
    "Kegagalan UTBK bukan kegagalan hidup. Kamu sudah luar biasa untuk merjuangin unair inii dan pastii kamu bakal dapat ituu!!🔥",
    "Aku bangga sama kerja keras dan proses kamu. Konsistensi dan perjuangan kamu belajar kemarin buat utbk jadi hal yang mungkin tidak bisa anak lain lakukan diluar sana. 🦾",
    "Masa depan kmuu tetap utuh dan sangat cerah. Kampus impian uner uner itu yang rugi karena gak nerima kamu! 🌟",
    "Kamu itu luucu. jadi jangan buat mencucu teruss, tetap senyummm. 🥰"
];

// 1. Logika Membuka Amplop Surat
function openEnvelope() {
    if (!envelopeOpened) {
        envelopeOpened = true;
        
        // Atur Audio & Mulai Putar di Detik 54 (Reff)
        audio.volume = 0.5;
        audio.currentTime = 124;
        audio.play();
        vinyl.classList.add("rotate");
        musicTitle.innerHTML = "Now Playing: Diri 🧘";
        musicTitle.classList.add("moving");

        // Jalankan Efek CSS Buka Amplop
        document.getElementById("envelope").classList.add("open");
        document.getElementById("status-text").innerHTML = "Membaca surat cinta... 📝";

        // Memicu Hujan Emoji Kejutan
        spawnEmojiRain();

        // Jalankan Efek Mengetik Otomatis setelah kertas naik
        setTimeout(startTypewriter, 1000);
    }
}

// 防止点到信件内部触发关闭或重置逻辑
function stopPropagation(event) {
    event.stopPropagation();
}

// 2. Efek Mengetik Otomatis (Typewriter Effect)
let charIndex = 0;
function startTypewriter() {
    const display = document.getElementById("typewriter");
    if (charIndex < textStory.length) {
        let char = textStory.charAt(charIndex);
        display.innerHTML += (char === '\n') ? "<br>" : char;
        charIndex++;
        setTimeout(startTypewriter, 10);
    }
}

// 3. Efek Kejutan Hujan Emoji (*Emoji Rain*)
function spawnEmojiRain() {
    const container = document.getElementById("emoji-rain");
    const emojis = ["🧸", "🌸", "⭐", "✨", "🌹", "🌷"];
    
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const emojiEl = document.createElement("div");
            emojiEl.classList.add("rain-emoji");
            emojiEl.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            
            emojiEl.style.left = Math.random() * 100 + "vw";
            emojiEl.style.animationDuration = (Math.random() * 2 + 2) + "s"; // Antara 2-4 detik
            
            container.appendChild(emojiEl);
            
            // Hapus elemen dari DOM jika animasi selesai agar laptop tidak lemot
            setTimeout(() => emojiEl.remove(), 4000);
        }, i * 80); // Jeda meluncur antar emoji
    }
}

// 4. Logika Pindah Tab Menu di Dalam Surat
function switchTab(tabName) {
    // Nonaktifkan semua tab
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));
    
    // Aktifkan tab pilihan
    if (tabName === 'surat') {
        document.querySelector("[onclick=\"switchTab('surat')\"]").classList.add("active");
        document.getElementById("content-surat").classList.add("active");
    } else if (tabName === 'kapsul') {
        document.querySelector("[onclick=\"switchTab('kapsul')\"]").classList.add("active");
        document.getElementById("content-kapsul").classList.add("active");
    } else if (tabName === 'hadiah') {
        document.querySelector("[onclick=\"switchTab('hadiah')\"]").classList.add("active");
        document.getElementById("content-hadiah").classList.add("active");
    }
}

// 5. Acak Kapsul Alasan (Tab Kapsul)
let lastIndex = -1;
function triggerCapsule() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * reasons.length);
    } while (randomIndex === lastIndex);
    
    lastIndex = randomIndex;
    const display = document.getElementById("capsule-text");
    
    // Animasi Guncang Kecil saat teks berganti
    display.style.transform = "scale(0.95)";
    setTimeout(() => {
        display.innerHTML = reasons[randomIndex];
        display.style.transform = "scale(1)";
    }, 100);
}

// 6. Buka Kado Virtual (Tab Hadiah)
let giftClaimed = false;
function claimGift() {
    if (!giftClaimed) {
        giftClaimed = true;
        document.getElementById("gift-reward").style.transform = "scale(1.1)";
        document.getElementById("gift-reward").innerHTML = "<div style='font-size:45px;'>🍵🍵</div><p style='font-size:11px; font-weight:bold; color:#5c4033; margin-top:5px;'> Matchaa setrukk </p>";
        spawnEmojiRain('🍵', '🍵'); // Berikan pesta emoji lagi sebagai selebrasi
    }
}

// 7. On/Off Musik Manual Lewat Widget Vinyl
function toggleMusic() {
    if (envelopeOpened) { // Musik baru bisa di-toggle jika amplop sudah pernah diklik terbuka
        if (audio.paused) {
            audio.play();
            vinyl.classList.add("rotate");
            musicTitle.innerHTML = "Now Playing: Diri 🧘";
            musicTitle.classList.add("moving");
        } else {
            audio.pause();
            vinyl.classList.remove("rotate");
            musicTitle.innerHTML = "Music Paused ☕";
            musicTitle.classList.remove("moving");
        }
    }
}

function generateFloatingEmojis() {
    const container = document.querySelector('.floating-bg');
    if (!container) return;

    // Bersihkan dulu isi 4 buah emoji bawaan HTML agar bisa diganti yang dinamis
    container.innerHTML = ''; 

    // Daftar emoji yang akan disebar acak
    const emojiPool = ['☁️', '⭐', '✨'];
    // Tentukan jumlah total emoji di background (contoh: 35 buah)
    const totalCount = 35; 

    for (let i = 0; i < totalCount; i++) {
        const span = document.createElement('span');
        
        // Pilih emoji secara acak
        span.textContent = emojiPool[Math.floor(Math.random() * emojiPool.length)];
        span.classList.add('shiny-emoji');

        // Atur posisi koordinat X dan Y secara acak di layar
        span.style.left = `${Math.random() * 100}vw`;
        span.style.top = `${Math.random() * 100}vh`;

        // Atur ukuran acak antara 18px hingga 38px agar estetik (ada efek jauh-dekat)
        const randomSize = Math.random() * (38 - 18) + 18;
        span.style.fontSize = `${randomSize}px`;

        // Variasi durasi & delay animasi agar pantulan tidak kompak bersamaan (terlihat natural)
        const bounceDuration = Math.random() * (6 - 3.5) + 3.5; // Antara 3.5s - 6s
        const glowDuration = Math.random() * (2.5 - 1.2) + 1.2;  // Antara 1.2s - 2.5s
        const randomDelay = Math.random() * -5; // Delay minus agar langsung bergerak saat web dibuka

        span.style.animationDuration = `${bounceDuration}s, ${glowDuration}s`;
        span.style.animationDelay = `${randomDelay}s, ${randomDelay}s`;

        // Masukkan emoji ke dalam background
        container.appendChild(span);
    }
}

// Jalankan fungsi generate saat halaman web selesai dimuat
window.addEventListener('DOMContentLoaded', generateFloatingEmojis);