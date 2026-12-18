const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backTop = document.getElementById("backTop");

// Menu navigasi HP
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Tutup menu setelah memilih halaman
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Tahun otomatis
document.getElementById("year").textContent =
  new Date().getFullYear();

// Tombol kembali ke atas
window.addEventListener("scroll", () => {
  if (window.scrollY > 350) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});

backTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});