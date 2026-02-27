// --- 1. LOGIKA BURGER MENU ---
const burgerMenu = document.getElementById('burger-menu');
const navLinks = document.querySelector('.nav-links');


burgerMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// --- 2. LOGIKA POPUP FORMULIR KONTAK ---
const contactForm = document.getElementById('contactForm');
const popup = document.getElementById('popup');
const closePopupBtn = document.getElementById('close-popup');
const popupMessage = document.getElementById('popup-message');
const popupTitle = document.getElementById('popup-title');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const nama = document.getElementById('nama').value;
    const noHp = document.getElementById('no_hp').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if (nama && noHp && subject && message) {
        popupTitle.innerText = "Berhasil!";
        popupTitle.style.color = "green";
        popupMessage.innerText = `Terima kasih ${nama}, pesan Anda berhasil dikirim!`;
    } else {
        popupTitle.innerText = "Gagal!";
        popupTitle.style.color = "red";
        popupMessage.innerText = "Mohon lengkapi semua bidang formulir.";
    }

    popup.classList.remove('hidden');
});
closePopupBtn.addEventListener('click', function() {
    popup.classList.add('hidden');
    if (popupTitle.innerText === "Berhasil!") {
        contactForm.reset();
    }
});