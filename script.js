
const WHATSAPP_NUMBER = "6281234567890";
// Ganti dengan nomor WhatsApp klinik tanpa tanda + atau spasi.

const services = [
  {
    name: "Dental Check Up",
    description: "Pemeriksaan kondisi gigi dan mulut secara menyeluruh.",
    price: 100000,
    icon: "fa-solid fa-tooth"
  },
  {
    name: "Scaling Gigi",
    description: "Membersihkan karang gigi dan menjaga kesehatan gusi.",
    price: 250000,
    icon: "fa-solid fa-wand-magic-sparkles"
  },
  {
    name: "Dental Filling",
    description: "Perawatan tambal gigi untuk mengatasi gigi berlubang.",
    price: 200000,
    icon: "fa-solid fa-shield-heart"
  },
  {
    name: "Teeth Whitening",
    description: "Perawatan estetika untuk membantu mencerahkan gigi.",
    price: 750000,
    icon: "fa-solid fa-star"
  },
  {
    name: "Tooth Extraction",
    description: "Tindakan pencabutan gigi sesuai indikasi dokter.",
    price: 300000,
    icon: "fa-solid fa-hand-sparkles"
  },
  {
    name: "Braces Consultation",
    description: "Konsultasi awal untuk perawatan ortodonti.",
    price: 150000,
    icon: "fa-solid fa-face-smile"
  }
];

const doctors = [
  {
    name: "drg. Amanda Putri",
    specialty: "General Dentist",
    experience: "5 tahun pengalaman",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "drg. Michael Adrian",
    specialty: "Aesthetic Dentist",
    experience: "7 tahun pengalaman",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "drg. Sarah Anjani",
    specialty: "Orthodontist",
    experience: "6 tahun pengalaman",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=80"
  }
];

const serviceGrid = document.getElementById("serviceGrid");
const doctorGrid = document.getElementById("doctorGrid");
const serviceSelect = document.getElementById("service");
const doctorSelect = document.getElementById("doctor");
const estimatedPrice = document.getElementById("estimatedPrice");
const bookingForm = document.getElementById("bookingForm");
const dateInput = document.getElementById("date");
const toast = document.getElementById("toast");

// Format harga Rupiah
const formatRupiah = value =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

// Render layanan
function renderServices() {
  serviceGrid.innerHTML = services.map((service, index) => `
    <article class="service-card">
      <div class="service-icon">
        <i class="${service.icon}"></i>
      </div>
      <h3>${service.name}</h3>
      <p>${service.description}</p>
      <div class="service-bottom">
        <strong>${formatRupiah(service.price)}</strong>
        <a href="#booking" data-service="${index}">
          Book Now <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </article>
  `).join("");

  serviceSelect.innerHTML = `
    <option value="">Pilih layanan</option>
    ${services.map((service, index) =>
      `<option value="${index}">${service.name}</option>`
    ).join("")}
  `;
}

// Render dokter
function renderDoctors() {
  doctorGrid.innerHTML = doctors.map(doctor => `
    <article class="doctor-card">
      <img src="${doctor.image}" alt="${doctor.name}" loading="lazy">
      <div class="doctor-info">
        <h3>${doctor.name}</h3>
        <span>${doctor.specialty}</span>
        <p>${doctor.experience}</p>
      </div>
    </article>
  `).join("");

  doctorSelect.innerHTML = `
    <option value="">Pilih dokter</option>
    ${doctors.map((doctor, index) =>
      `<option value="${index}">${doctor.name}</option>`
    ).join("")}
  `;
}

// Tampilkan estimasi biaya
serviceSelect.addEventListener("change", () => {
  const selected = services[serviceSelect.value];

  estimatedPrice.textContent = selected
    ? formatRupiah(selected.price)
    : "Pilih layanan terlebih dahulu";
});

// Tombol booking pada kartu layanan
serviceGrid.addEventListener("click", event => {
  const link = event.target.closest("[data-service]");
  if (!link) return;

  serviceSelect.value = link.dataset.service;
  serviceSelect.dispatchEvent(new Event("change"));
});

// Atur tanggal minimum hari ini
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  const icon = menuToggle.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.querySelector("i").className = "fa-solid fa-bars";
  });
});

// Notifikasi sederhana
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Booking form
bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const serviceIndex = serviceSelect.value;
  const doctorIndex = doctorSelect.value;
  const date = dateInput.value;
  const time = document.getElementById("time").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !serviceIndex || !doctorIndex || !date || !time) {
    showToast("Mohon lengkapi semua informasi booking.");
    return;
  }

  const phoneDigits = phone.replace(/\D/g, "");

  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    showToast("Periksa kembali nomor WhatsApp kamu.");
    return;
  }

  if (date < localToday) {
    showToast("Tanggal booking tidak boleh di masa lalu.");
    return;
  }

  const selectedService = services[serviceIndex];
  const selectedDoctor = doctors[doctorIndex];

  const bookingMessage = `
Halo SENYUM DENTAL, saya ingin mengajukan booking konsultasi.

*DATA PASIEN*
Nama: ${name}
Nomor WhatsApp: ${phone}

*DETAIL BOOKING*
Layanan: ${selectedService.name}
Dokter: ${selectedDoctor.name}
Tanggal: ${date}
Jam: ${time}
Estimasi biaya: ${formatRupiah(selectedService.price)}

Catatan:
${message || "-"}

Mohon informasi ketersediaan jadwal dan konfirmasinya. Terima kasih.
  `.trim();

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bookingMessage)}`;

  if (WHATSAPP_NUMBER === "6281234567890") {
    showToast("Ganti nomor WhatsApp demo di script.js terlebih dahulu.");
    return;
  }

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// Jalankan aplikasi
renderServices();
renderDoctors();
