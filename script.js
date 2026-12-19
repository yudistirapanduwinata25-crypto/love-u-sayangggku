
/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});


/* =================================
   BACKGROUND MUSIC
   NOTHING - BRUNO MAJOR
================================= */

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");


// Mengatur tampilan tombol
function updateMusicButton() {

    const isPlaying = !music.paused;

    musicLabel.textContent = isPlaying
        ? "♫ Pause Music"
        : "♫ Play Music";

    musicButton.classList.toggle("playing", isPlaying);

}


// Mencoba memutar musik otomatis
async function tryAutoplay() {

    try {

        music.volume = 1.0;

        await music.play();

        updateMusicButton();

        console.log("Musik berhasil diputar otomatis.");

    } catch (error) {

        console.log(
            "Autoplay diblokir Chrome atau file musik bermasalah:",
            error
        );

        updateMusicButton();

    }

}


// Jalankan saat halaman selesai dimuat
window.addEventListener("load", () => {

    tryAutoplay();

});


// Jika autoplay diblokir, coba lagi setelah interaksi pertama
async function startAfterInteraction() {

    if (!music.paused) return;

    try {

        music.volume = 1.0;

        await music.play();

        updateMusicButton();

        document.removeEventListener(
            "click",
            startAfterInteraction
        );

        document.removeEventListener(
            "keydown",
            startAfterInteraction
        );

        console.log("Musik berhasil diputar setelah interaksi.");

    } catch (error) {

        console.log("Musik belum berhasil diputar:", error);

    }

}


// Deteksi klik pertama pengunjung
document.addEventListener(
    "click",
    startAfterInteraction
);


// Deteksi tombol keyboard pertama
document.addEventListener(
    "keydown",
    startAfterInteraction
);


// Tombol Play dan Pause
musicButton.addEventListener("click", async (event) => {

    event.stopPropagation();

    try {

        if (music.paused) {

            await music.play();

        } else {

            music.pause();

        }

        updateMusicButton();

    } catch (error) {

        console.log("Gagal memutar musik:", error);

    }

});


// Update tampilan saat audio berubah
music.addEventListener("play", updateMusicButton);
music.addEventListener("pause", updateMusicButton);


// Menangani jika file musik gagal dimuat
music.addEventListener("error", () => {

    console.error(
        "File music.mp3 tidak ditemukan atau format tidak didukung."
    );

    musicLabel.textContent = "♫ Music unavailable";

});
