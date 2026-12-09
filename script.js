// 1. DATA OBJECT: Katalog Lengkap 6 Paket Fotografi
const photographyPackages = [
  {
    id: "pkg-wisuda",
    name: "Paket Wisuda & Portrait",
    category: "personal",
    categoryLabel: "Wisuda & Personal",
    price: 350000,
    duration: "2 Jam Sesi",
    editedCount: "25 Foto Edit",
    features: [
      "Unlimited shoot (1 lokasi pilihan)",
      "25 foto edit tone natural high-res",
      "Semua file mentah via Google Drive"
    ]
  },
  {
    id: "pkg-keluarga",
    name: "Paket Studio Keluarga",
    category: "personal",
    categoryLabel: "Wisuda & Personal",
    price: 500000,
    duration: "2 Jam Studio",
    editedCount: "35 Foto Edit",
    features: [
      "Maksimal 8 anggota keluarga",
      "35 foto edit + 2 background studio",
      "Gratis 2 cetak ukuran 10R + bingkai"
    ]
  },
  {
    id: "pkg-prewed",
    name: "Paket Prewedding Outdoor",
    category: "couple",
    categoryLabel: "Prewedding & Lamaran",
    price: 1250000,
    duration: "4 Jam Sesi",
    editedCount: "60 Foto Edit",
    features: [
      "2 lokasi outdoor pilihan klien",
      "60 foto edit sinematik",
      "Gratis 1 video teaser reels 30 detik"
    ]
  },
  {
    id: "pkg-engagement",
    name: "Paket Lamaran / Tunangan",
    category: "couple",
    categoryLabel: "Prewedding & Lamaran",
    price: 950000,
    duration: "3 Jam Acara",
    editedCount: "50 Foto Edit",
    features: [
      "Liputan penuh rangkaian acara lamaran",
      "50 foto edit pilihan",
      "Semua file disimpan dalam Flashdisk 32GB"
    ]
  },
  {
    id: "pkg-produk",
    name: "Paket Katalog Produk UMKM",
    category: "commercial",
    categoryLabel: "Produk & Event",
    price: 450000,
    duration: "Maks. 15 Produk",
    editedCount: "30 Foto Edit",
    features: [
      "Konsep clean background & lifestyle",
      "30 foto siap upload e-commerce",
      "Gratis properti studio & revisi 2x"
    ]
  },
  {
    id: "pkg-event",
    name: "Paket Dokumentasi Event",
    category: "commercial",
    categoryLabel: "Produk & Event",
    price: 1100000,
    duration: "4 Jam Liputan",
    editedCount: "80+ Foto Edit",
    features: [
      "Seminar, ulang tahun, atau gathering",
      "80+ foto dokumentasi terkurasi",
      "Pengiriman cepat maksimal H+1"
    ]
  }
];

const timeSlots = [
  "08:00 - 10:00",
  "10:30 - 12:30",
  "13:30 - 15:30",
  "16:00 - 18:00"
];

const STORAGE_KEY = "lensakala_bookings_v1";

// Data Contoh Awal
const initialSampleBookings = [
  {
    id: "BK-1001",
    clientName: "Aulia Rahma",
    clientPhone: "081294551201",
    packageName: "Paket Wisuda & Portrait",
    price: 350000,
    shootDate: "2026-12-14",
    shootTime: "08:00 - 10:00",
    shootLocation: "Taman Kota BSD",
    notes: "Bawa toga & buket bunga biru",
    status: "Terkonfirmasi"
  },
  {
    id: "BK-1002",
    clientName: "Fajar Nugroho",
    clientPhone: "085711209834",
    packageName: "Paket Katalog Produk UMKM",
    price: 450000,
    shootDate: "2026-12-15",
    shootTime: "10:30 - 12:30",
    shootLocation: "Studio LensaKala Cikupa",
    notes: "12 varian kemasan kopi arabika",
    status: "Terkonfirmasi"
  },
  {
    id: "BK-1003",
    clientName: "Rizky & Dinda",
    clientPhone: "082144509912",
    packageName: "Paket Prewedding Outdoor",
    price: 1250000,
    shootDate: "2026-12-18",
    shootTime: "16:00 - 18:00",
    shootLocation: "Pantai Tanjung Kait",
    notes: "Konsep casual putih & biru langit",
    status: "Menunggu DP"
  }
];

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function getBookings() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSampleBookings));
    return [...initialSampleBookings];
  }
  return JSON.parse(raw);
}

function saveBookings(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// 2. ANIMASI SCROLL RINGAN (IntersectionObserver — Anti Lag)
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  elements.forEach((el) => observer.observe(el));
}

// 3. HALAMAN PAKET, TABEL PERBANDINGAN & KALKULATOR (paket.html)
function initPackagePage() {
  const container = document.getElementById("packageContainer");
  const comparisonBody = document.getElementById("comparisonTableBody");
  const calcSelect = document.getElementById("calcPackage");
  if (!container) return;

  photographyPackages.forEach((pkg) => {
    const listItems = pkg.features.map((f) => `<li>✓ ${f}</li>`).join("");
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="badge">${pkg.duration}</span>
      <h3>${pkg.name}</h3>
      <div class="pkg-price">${formatRupiah(pkg.price)}</div>
      <ul class="pkg-list">${listItems}</ul>
      <a href="booking.html?paket=${pkg.id}" class="btn btn-primary btn-block">Pilih Paket Ini</a>
    `;
    container.appendChild(card);
  });

  if (comparisonBody) {
    photographyPackages.forEach((pkg) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${pkg.name}</strong></td>
        <td>${pkg.categoryLabel}</td>
        <td>${pkg.duration}</td>
        <td>${pkg.editedCount}</td>
        <td><strong>${formatRupiah(pkg.price)}</strong></td>
      `;
      comparisonBody.appendChild(tr);
    });
  }

  if (calcSelect) {
    photographyPackages.forEach((pkg) => {
      const opt = document.createElement("option");
      opt.value = pkg.id;
      opt.dataset.price = pkg.price;
      opt.textContent = `${pkg.name} (${formatRupiah(pkg.price)})`;
      calcSelect.appendChild(opt);
    });

    const extraHours = document.getElementById("extraHours");
    const addAlbum = document.getElementById("addAlbum");
    const addVideo = document.getElementById("addVideo");
    const totalEl = document.getElementById("estimatedTotal");
    const proceedBtn = document.getElementById("proceedBookingBtn");

    function updateEstimate() {
      const selectedOption = calcSelect.options[calcSelect.selectedIndex];
      const base = Number(selectedOption.dataset.price) || 0;
      const hours = Math.max(0, Number(extraHours.value) || 0);
      const albumCost = addAlbum.checked ? 250000 : 0;
      const videoCost = addVideo.checked ? 300000 : 0;
      const total = base + hours * 150000 + albumCost + videoCost;

      totalEl.textContent = formatRupiah(total);
      proceedBtn.href = `booking.html?paket=${calcSelect.value}`;
    }

    calcSelect.addEventListener("change", updateEstimate);
    extraHours.addEventListener("input", updateEstimate);
    addAlbum.addEventListener("change", updateEstimate);
    addVideo.addEventListener("change", updateEstimate);
    updateEstimate();
  }
}

// 4. HALAMAN BOOKING, CEK SLOT JAM, VALIDASI FORM & MANAJEMEN DATA (booking.html)
function initBookingPage() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  const serviceSelect = document.getElementById("serviceType");
  const priceDisplay = document.getElementById("bookingPriceDisplay");
  const dateInput = document.getElementById("shootDate");
  const searchInput = document.getElementById("searchBooking");
  const statusFilter = document.getElementById("filterStatus");
  const slotBadges = document.getElementById("slotBadges");

  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);

  serviceSelect.innerHTML = `<option value="">-- Pilih Paket Fotografi --</option>`;
  photographyPackages.forEach((pkg) => {
    const opt = document.createElement("option");
    opt.value = pkg.id;
    opt.textContent = `${pkg.name} - ${formatRupiah(pkg.price)}`;
    serviceSelect.appendChild(opt);
  });

  const params = new URLSearchParams(window.location.search);
  const preselectedPkg = params.get("paket");
  if (preselectedPkg) {
    serviceSelect.value = preselectedPkg;
  }

  function updateSelectedPrice() {
    const selected = photographyPackages.find((p) => p.id === serviceSelect.value);
    priceDisplay.textContent = selected ? formatRupiah(selected.price) : "Rp 0";
  }

  // Render indikator ketersediaan slot jam pada tanggal tertentu
  function renderSlotAvailability(selectedDate) {
    slotBadges.innerHTML = "";
    if (!selectedDate) {
      timeSlots.forEach((slot) => {
        slotBadges.innerHTML += `<span class="slot-tag slot-free">${slot}</span>`;
      });
      return;
    }

    const bookings = getBookings();
    timeSlots.forEach((slot) => {
      const taken = bookings.some(
        (b) => b.shootDate === selectedDate && b.shootTime === slot
      );
      const cls = taken ? "slot-booked" : "slot-free";
      const label = taken ? `${slot} (Penuh)` : `${slot} (Kosong)`;
      slotBadges.innerHTML += `<span class="slot-tag ${cls}">${label}</span>`;
    });
  }

  dateInput.addEventListener("change", () => renderSlotAvailability(dateInput.value));
  serviceSelect.addEventListener("change", updateSelectedPrice);
  updateSelectedPrice();
  renderSlotAvailability("");

  function updateStats(bookings) {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === "Menunggu DP").length;
    const confirmed = bookings.filter((b) => b.status === "Terkonfirmasi").length;
    const revenue = bookings.reduce((sum, item) => sum + Number(item.price || 0), 0);

    document.getElementById("statTotal").textContent = total;
    document.getElementById("statPending").textContent = pending;
    document.getElementById("statConfirmed").textContent = confirmed;
    document.getElementById("statRevenue").textContent = formatRupiah(revenue);
  }

  function renderBookingTable() {
    const tbody = document.getElementById("bookingTableBody");
    const emptyState = document.getElementById("emptyState");
    const summary = document.getElementById("bookingSummary");
    const bookings = getBookings();

    updateStats(bookings);

    const keyword = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;

    const filtered = bookings.filter((item) => {
      const matchKeyword =
        item.clientName.toLowerCase().includes(keyword) ||
        item.packageName.toLowerCase().includes(keyword) ||
        item.shootLocation.toLowerCase().includes(keyword);
      const matchStatus = selectedStatus === "all" || item.status === selectedStatus;
      return matchKeyword && matchStatus;
    });

    summary.textContent = `Menampilkan ${filtered.length} dari ${bookings.length} pesanan`;
    tbody.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.style.display = "block";
      return;
    }

    emptyState.style.display = "none";

    filtered.forEach((item) => {
      const tr = document.createElement("tr");
      const statusClass = item.status === "Terkonfirmasi" ? "status-confirmed" : "status-pending";

      tr.innerHTML = `
        <td>
          <strong>${item.clientName}</strong><br/>
          <span class="muted">${item.clientPhone}</span>
        </td>
        <td>
          <strong>${item.packageName}</strong><br/>
          <span class="muted">📅 ${item.shootDate} • ${item.shootTime}</span><br/>
          <span class="muted">📍 ${item.shootLocation}</span>
        </td>
        <td><span class="status-pill ${statusClass}">${item.status}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-sm btn-detail" data-id="${item.id}" title="Lihat Nota">📄</button>
            <button class="btn-sm btn-confirm" data-id="${item.id}" title="Ubah Status">✓</button>
            <button class="btn-sm btn-delete" data-id="${item.id}" title="Hapus">✕</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Validasi & Submit Form Pemesanan
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const clientName = document.getElementById("clientName").value.trim();
    const clientPhone = document.getElementById("clientPhone").value.trim();
    const serviceId = serviceSelect.value;
    const shootDate = dateInput.value;
    const shootTime = document.getElementById("shootTime").value;
    const shootLocation = document.getElementById("shootLocation").value.trim();
    const notes = document.getElementById("notes").value.trim();

    document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));
    let isValid = true;

    if (clientName.length < 3) {
      document.getElementById("errName").textContent = "Nama minimal 3 karakter.";
      isValid = false;
    }

    if (!/^[0-9]{10,14}$/.test(clientPhone)) {
      document.getElementById("errPhone").textContent = "Nomor WA harus 10–14 digit angka.";
      isValid = false;
    }

    if (!serviceId) {
      document.getElementById("errService").textContent = "Silakan pilih jenis layanan fotografi.";
      isValid = false;
    }

    if (!shootDate) {
      document.getElementById("errDate").textContent = "Tanggal pemotretan wajib diisi.";
      isValid = false;
    }

    if (!shootTime) {
      document.getElementById("errTime").textContent = "Pilih sesi jam pemotretan.";
      isValid = false;
    }

    if (shootLocation.length < 3) {
      document.getElementById("errLocation").textContent = "Masukkan lokasi pemotretan.";
      isValid = false;
    }

    if (!isValid) return;

    const existingBookings = getBookings();
    const isConflict = existingBookings.some(
      (b) => b.shootDate === shootDate && b.shootTime === shootTime
    );

    if (isConflict) {
      document.getElementById("errTime").textContent = "Slot jam pada tanggal ini sudah terisi.";
      showToast("Gagal: Jadwal bentrok dengan pesanan lain!");
      return;
    }

    const chosenPkg = photographyPackages.find((p) => p.id === serviceId);

    const newBooking = {
      id: "BK-" + Math.floor(1000 + Math.random() * 9000),
      clientName,
      clientPhone,
      packageName: chosenPkg.name,
      price: chosenPkg.price,
      shootDate,
      shootTime,
      shootLocation,
      notes,
      status: "Menunggu DP"
    };

    existingBookings.unshift(newBooking);
    saveBookings(existingBookings);

    form.reset();
    updateSelectedPrice();
    renderSlotAvailability("");
    renderBookingTable();
    showToast("Jadwal pemesanan berhasil dicatat!");
  });

  // Event Delegation: Nota Detail, Konfirmasi Status & Hapus
  const receiptModal = document.getElementById("receiptModal");
  const receiptContent = document.getElementById("receiptContent");

  document.getElementById("bookingTableBody").addEventListener("click", (e) => {
    const id = e.target.getAttribute("data-id");
    if (!id) return;

    let bookings = getBookings();

    if (e.target.classList.contains("btn-detail")) {
      const item = bookings.find((b) => b.id === id);
      if (item) {
        receiptContent.innerHTML = `
          <p><span>Kode Booking</span><strong>${item.id}</strong></p>
          <p><span>Nama Klien</span><strong>${item.clientName}</strong></p>
          <p><span>WhatsApp</span><strong>${item.clientPhone}</strong></p>
          <p><span>Paket Layanan</span><strong>${item.packageName}</strong></p>
          <p><span>Tanggal & Jam</span><strong>${item.shootDate} (${item.shootTime})</strong></p>
          <p><span>Lokasi</span><strong>${item.shootLocation}</strong></p>
          <p><span>Catatan</span><strong>${item.notes || "-"}</strong></p>
          <p><span>Status</span><strong>${item.status}</strong></p>
          <p><span>Total Biaya</span><strong>${formatRupiah(item.price)}</strong></p>
        `;
        receiptModal.classList.add("active");
      }
    }

    if (e.target.classList.contains("btn-confirm")) {
      bookings = bookings.map((item) => {
        if (item.id === id) {
          item.status = item.status === "Menunggu DP" ? "Terkonfirmasi" : "Menunggu DP";
        }
        return item;
      });
      saveBookings(bookings);
      renderBookingTable();
      showToast("Status pemesanan diperbarui.");
    }

    if (e.target.classList.contains("btn-delete")) {
      bookings = bookings.filter((item) => item.id !== id);
      saveBookings(bookings);
      renderSlotAvailability(dateInput.value);
      renderBookingTable();
      showToast("Data pemesanan dihapus.");
    }
  });

  $("#closeReceipt, #closeReceiptBtn").on("click", function () {
    receiptModal.classList.remove("active");
  });

  document.getElementById("resetSampleBtn").addEventListener("click", () => {
    saveBookings(initialSampleBookings);
    renderSlotAvailability(dateInput.value);
    renderBookingTable();
    showToast("Data contoh awal dipulihkan.");
  });

  searchInput.addEventListener("input", renderBookingTable);
  statusFilter.addEventListener("change", renderBookingTable);

  renderBookingTable();
}

// 5. IMPLEMENTASI JQUERY (Menu Mobile, Lightbox Galeri, Filter Kategori & FAQ Accordion)
$(document).ready(function () {
  $("#navToggle").on("click", function () {
    $("#navLinks").toggleClass("open");
  });

  // Lightbox Galeri di index.html
  $(".gallery-item").on("click", function () {
    const imgSrc = $(this).find("img").attr("src");
    const caption = $(this).data("caption");
    $("#lightboxImg").attr("src", imgSrc);
    $("#lightboxCaption").text(caption);
    $("#lightboxModal").addClass("active");
  });

  $("#closeLightbox, #lightboxModal").on("click", function (e) {
    if (e.target === this) {
      $("#lightboxModal").removeClass("active");
    }
  });

  // Accordion FAQ di index.html
  $(".faq-question").on("click", function () {
    const $answer = $(this).next(".faq-answer");
    const $symbol = $(this).find("span");

    $(".faq-answer").not($answer).slideUp(200);
    $(".faq-question span").not($symbol).text("+");

    $answer.slideToggle(200);
    $symbol.text($symbol.text() === "+" ? "−" : "+");
  });

  // Filter kategori paket di paket.html
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    const selectedCategory = $(this).data("filter");
    const $container = $("#packageContainer");

    $container.fadeOut(140, function () {
      $container.empty();
      photographyPackages.forEach(function (pkg) {
        if (selectedCategory === "all" || pkg.category === selectedCategory) {
          const listItems = pkg.features.map((f) => `<li>✓ ${f}</li>`).join("");
          $container.append(`
            <article class="card">
              <span class="badge">${pkg.duration}</span>
              <h3>${pkg.name}</h3>
              <div class="pkg-price">${formatRupiah(pkg.price)}</div>
              <ul class="pkg-list">${listItems}</ul>
              <a href="booking.html?paket=${pkg.id}" class="btn btn-primary btn-block">Pilih Paket Ini</a>
            </article>
          `);
        }
      });
      $container.fadeIn(180);
    });
  });

  initScrollReveal();
  initPackagePage();
  initBookingPage();
});