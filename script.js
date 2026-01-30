/* ============================
      HAMBURGER MENU
============================ */
function toggleMenu() {
    document.getElementById("mobileMenu").classList.toggle("show");
}



/* ============================
      SLIDER AYARLARI
============================ */

let slideIndex = 0;
let slides = document.querySelectorAll(".slide");
let autoSlideInterval;

/* İlk slide'ı göster */
showSlide(slideIndex);

/* Slide gösterme fonksiyonu */
function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

/* Sonraki slide */
function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
}

/* Önceki slide */
function prevSlide() {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
}

/* Otomatik geçiş başlat */
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 4000); // 4 saniyede bir geçiş
}

/* Otomatik geçiş durdur */
function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

/* Mouse slider üzerindeyken durdur */
document.querySelector(".slider-container").addEventListener("mouseover", stopAutoSlide);

/* Mouse çekilince tekrar başlat */
document.querySelector(".slider-container").addEventListener("mouseout", startAutoSlide);

/* Sayfa yüklenince otomatik slider başlasın */
window.onload = function () {
    startAutoSlide();
};