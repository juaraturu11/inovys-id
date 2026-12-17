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

const serviceSelect = document.querySelector("#service-select");
const seserahanFields = document.querySelector("#seserahan-fields");
const maharFields = document.querySelector("#mahar-fields");

function updateServiceFields() {
  const service = serviceSelect?.value || "";
  if (seserahanFields) seserahanFields.hidden = !(service === "Seserahan" || service === "Seserahan & Mahar");
  if (maharFields) maharFields.hidden = !(service === "Mahar" || service === "Seserahan & Mahar");
}
if (serviceSelect) {
  serviceSelect.addEventListener("change", updateServiceFields);
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      serviceSelect.value = link.dataset.service;
      updateServiceFields();
    });
  });
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector("#booking-form");
if (form) {
  form.addEventListener("submit", async event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const whatsappWindow = window.open("about:blank", "_blank");

    if (whatsappWindow) {
      whatsappWindow.document.write("<p style='font-family:sans-serif;padding:30px'>Sedang memproses booking Inovy's.id...</p>");
    }
    const data = new FormData(form);
    const value = name => (data.get(name) || "").toString().trim();
    const lines = [
      "Halo Inovy's.id, saya ingin melakukan booking.",
      "",
      "DATA PELANGGAN",
      "Nama: " + value("name"),
      "WhatsApp: " + value("phone"),
      "Layanan: " + value("service"),
      "",
      "DETAIL PESANAN"
    ];
    const service = value("service");
    if (service === "Seserahan" || service === "Seserahan & Mahar") {
      lines.push(
        "— SESERAHAN —",
        "Tipe box: " + (value("boxType") || "-"),
        "Jumlah box: " + (value("boxQty") || "-"),
        "Warna bunga: " + (value("flowerColor") || "-"),
        "Daftar barang: " + (value("items") || "-"),
        "Request: " + (value("seserahanRequest") || "-"),
        "Deadline: " + (value("seserahanDeadline") || "-"),
        "Perkiraan budget: " + (value("seserahanBudget") ? "Rp " + value("seserahanBudget") : "-"),
        ""
      );
    }
    if (service === "Mahar" || service === "Seserahan & Mahar") {
      lines.push(
        "— MAHAR —",
        "Tipe figura: " + (value("frameType") || "-"),
        "Nama calon pengantin: " + (value("coupleNames") || "-"),
        "Tanggal pernikahan: " + (value("weddingDate") || "-"),
        "Nominal mahar: " + (value("nominal") ? "Rp " + value("nominal") : "-"),
        "Request desain: " + (value("maharRequest") || "-"),
        "Deadline: " + (value("maharDeadline") || "-"),
        "Perkiraan budget: " + (value("maharBudget") ? "Rp " + value("maharBudget") : "-")
      );
    }
    lines.push("", "Mohon informasi ketersediaan jadwal dan estimasi harga. Terima kasih.");
    const whatsappBusinessNumber = "6285643017352";
const url = "https://wa.me/" + whatsappBusinessNumber + "?text=" + encodeURIComponent(lines.join("\n"));

if (whatsappWindow) {
  whatsappWindow.location.href = url;
} else {
  const whatsappFallback = document.querySelector("#booking-whatsapp-fallback");

  if (whatsappFallback) {
    whatsappFallback.href = url;
    whatsappFallback.hidden = false;
  } else {
    window.location.href = url;
  }
}
