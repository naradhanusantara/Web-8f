// 1. Animasi Spesial ke Instagram
function redirectToIG() {
    const overlay = document.getElementById('transition-overlay');
    
    // Aktifkan layar penutup
    overlay.classList.add('active');
    
    // Tunggu 1.5 detik agar animasi mulus selesai, lalu pindah halaman ke IG Spectrum 8F
    setTimeout(() => {
        window.location.href = "https://www.instagram.com/spectrum.8f/";
    }, 1500); 
}

// 2. Efek Scroll Navbar (Diperbarui untuk Responsif)
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    // Hanya menggunakan toggle class dari CSS agar lebih rapi dan responsif
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 3. Efek Mouse Parallax untuk Teks Neon
document.addEventListener('mousemove', (e) => {
    const text = document.querySelector('.neon-text');
    // Memastikan efek ini tidak membuat error di layar kecil dengan membatasi pergerakan
    if (window.innerWidth > 768) {
        const x = (window.innerWidth / 2 - e.pageX) / 25;
        const y = (window.innerHeight / 2 - e.pageY) / 25;
        text.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    }
});

// 4. Animasi Muncul Saat Scroll (Intersection Observer Setup)
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150; // Jarak trigger elemen

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Jalankan fungsi saat scroll
window.addEventListener("scroll", revealOnScroll);

// Panggil sekali saat load awal untuk mengecek elemen yang langsung terlihat
revealOnScroll();

// 5. Staggered Delay untuk Galeri (Biar munculnya berurutan/satu-satu)
document.addEventListener("DOMContentLoaded", () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.2}s`;
    });
});