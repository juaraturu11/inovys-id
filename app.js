const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  }));
}
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#service-select");
    if (select) select.value = link.dataset.service;
  });
});
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector("#booking-form");
if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [
      "Halo Inovy's.id, saya ingin konsultasi/booking.",
      "",
      "Nama: " + data.get("name"),
      "WhatsApp: " + data.get("phone"),
      "Layanan: " + data.get("service"),
      "Tanggal acara: " + (data.get("date") || "Belum ditentukan"),
      "Detail: " + (data.get("notes") || "-")
    ].join("\n");
    // Ganti nomor di bawah dengan nomor WhatsApp bisnis Inovy's.id sebelum dipublikasikan.
    const whatsappBusinessNumber = "";
    if (!whatsappBusinessNumber) {
      alert("Tampilan formulir sudah berfungsi. Nomor WhatsApp bisnis perlu ditambahkan oleh admin sebelum pesan dapat dikirim.");
      return;
    }
    window.open("https://wa.me/" + whatsappBusinessNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  });
}