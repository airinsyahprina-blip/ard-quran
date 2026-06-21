// ============================================
// BAGIAN 1: ELEMEN HTML
// ============================================
const ALAMAT_API_DAFTAR = "https://equran.id/api/v2/surat";

const kotakSurahGrid = document.getElementById("surahGrid");
const teksLoading = document.getElementById("loadingText");
const modalAyat = document.getElementById("modalAyat");
const modalJudul = document.getElementById("modalJudul");
const modalIsiAyat = document.getElementById("modalIsiAyat");
const tombolTutup = document.getElementById("tombolTutup");

const menuQuran = document.getElementById("menuQuran");
const menuSalat = document.getElementById("menuSalat");
const menuKiblat = document.getElementById("menuKiblat");
const menuKuis = document.getElementById("menuKuis");

const halamanQuran = document.getElementById("surahGrid").closest("main");
const halamanSalat = document.getElementById("halamanSalat");
const halamanKiblat = document.getElementById("halamanKiblat");
const halamanKuis = document.getElementById("halamanKuis");
const halamanSoalKuis = document.getElementById("halamanSoalKuis");
const halamanSkorKuis = document.getElementById("halamanSkorKuis");

const kotakDaftarKuis = document.getElementById("daftarSuratKuis");
let semuaSurat = [];

const tombolKeluarKuis = document.getElementById("tombolKeluarKuis");
const nomorSoalEl = document.getElementById("nomorSoal");
const tipeSoalEl = document.getElementById("tipeSoal");
const teksSoalEl = document.getElementById("teksSoal");
const kotakPilihanJawaban = document.getElementById("pilihanJawaban");

const namaSuratSkorEl = document.getElementById("namaSuratSkor");
const skorBenarEl = document.getElementById("skorBenar");
const skorTotalEl = document.getElementById("skorTotal");
const tombolUlangKuis = document.getElementById("tombolUlangKuis");

// Variabel penyimpan kondisi kuis yang sedang berjalan
let daftarSoalKuis = [];
let nomorSoalSekarang = 0;
let jumlahJawabanBenar = 0;
let namaSuratSedangDiuji = "";

// ============================================
// BAGIAN 2: AMBIL DAFTAR 114 SURAT
// ============================================
async function ambilDataSurat() {
  const response = await fetch(ALAMAT_API_DAFTAR);
  const hasil = await response.json();
  const daftarSurat = hasil.data;
  semuaSurat = daftarSurat;
  tampilkanKartuSurat(daftarSurat);
}

// ============================================
// BAGIAN 3: TAMPILKAN 114 KARTU SURAT
// ============================================
function tampilkanKartuSurat(daftarSurat) {
  teksLoading.classList.add("hidden");

  daftarSurat.forEach((surat) => {
    const kartu = document.createElement("div");
    kartu.className = "bg-white rounded-xl shadow p-4 hover:shadow-lg transition cursor-pointer";
    kartu.innerHTML = `
      <div class="flex items-center justify-between mb-2">
        <span class="bg-emerald-600 text-white text-sm font-bold w-8 h-8 flex items-center justify-center rounded-full">${surat.nomor}</span>
        <span class="text-2xl text-emerald-800">${surat.nama}</span>
      </div>
      <h3 class="font-bold text-slate-800">${surat.namaLatin}</h3>
      <p class="text-sm text-slate-500">${surat.arti} &middot; ${surat.jumlahAyat} Ayat</p>
      <p class="text-xs text-slate-400">${surat.tempatTurun}</p>
    `;
    kartu.addEventListener("click", () => { bukaModal(surat.nomor, surat.namaLatin); });
    kotakSurahGrid.appendChild(kartu);
  });
}

// ============================================
// BAGIAN 4: MODAL DETAIL AYAT
// ============================================
async function bukaModal(nomorSurat, namaSurat) {
  modalAyat.classList.remove("hidden");
  modalJudul.textContent = namaSurat;
  modalIsiAyat.innerHTML = `<p class="text-center text-emerald-700">Memuat ayat...</p>`;
  const response = await fetch(`https://equran.id/api/v2/surat/${nomorSurat}`);
  const hasil = await response.json();
  tampilkanAyat(hasil.data.ayat);
}

function tampilkanAyat(daftarAyat) {
  modalIsiAyat.innerHTML = "";
  daftarAyat.forEach((ayat) => {
    const itemAyat = document.createElement("div");
    itemAyat.className = "border-b pb-3";
    itemAyat.innerHTML = `
      <p class="text-right text-2xl [font-family:'Amiri',serif] leading-loose">${ayat.teksArab}</p>
      <p class="text-sm text-slate-500 mt-2">${ayat.teksIndonesia}</p>
    `;
    modalIsiAyat.appendChild(itemAyat);
  });
}

tombolTutup.addEventListener("click", () => { modalAyat.classList.add("hidden"); });

// ============================================
// BAGIAN 5: NAVIGASI ANTAR HALAMAN
// ============================================
function pindahHalaman(halamanYangDitampilkan, tombolYangAktif) {
  halamanQuran.classList.add("hidden");
  halamanSalat.classList.add("hidden");
  halamanKiblat.classList.add("hidden");
  halamanKuis.classList.add("hidden");
  halamanSoalKuis.classList.add("hidden");
  halamanSkorKuis.classList.add("hidden");

  halamanYangDitampilkan.classList.remove("hidden");

  menuQuran.classList.remove("underline");
  menuSalat.classList.remove("underline");
  menuKiblat.classList.remove("underline");
  menuKuis.classList.remove("underline");

  if (tombolYangAktif) tombolYangAktif.classList.add("underline");
}

menuQuran.addEventListener("click", () => { pindahHalaman(halamanQuran, menuQuran); });

menuSalat.addEventListener("click", () => {
  pindahHalaman(halamanSalat, menuSalat);
  mulaiAmbilJadwalSalat();
});

menuKiblat.addEventListener("click", () => { pindahHalaman(halamanKiblat, menuKiblat); });

menuKuis.addEventListener("click", () => {
  pindahHalaman(halamanKuis, menuKuis);
  tampilkanDaftarSuratKuis();
});

// ============================================
// BAGIAN 6: DAFTAR SURAT UNTUK DIPILIH SEBAGAI KUIS
// ============================================
function tampilkanDaftarSuratKuis() {
  if (kotakDaftarKuis.children.length > 0) return;

  semuaSurat.forEach((surat) => {
    const itemSurat = document.createElement("button");
    itemSurat.className = "bg-white rounded-xl shadow p-4 text-left hover:shadow-lg transition flex items-center gap-3";
    itemSurat.innerHTML = `
      <span class="bg-rose-500 text-white text-sm font-bold w-8 h-8 flex items-center justify-center rounded-full shrink-0">${surat.nomor}</span>
      <div>
        <p class="font-bold text-slate-800">${surat.namaLatin}</p>
        <p class="text-xs text-slate-400">${surat.jumlahAyat} Ayat</p>
      </div>
    `;
    itemSurat.addEventListener("click", () => { mulaiKuis(surat); });
    kotakDaftarKuis.appendChild(itemSurat);
  });
}

// ============================================
// BAGIAN 7: MULAI KUIS - AMBIL AYAT & BUAT SOAL
// ============================================
async function mulaiKuis(surat) {
  namaSuratSedangDiuji = surat.namaLatin;

  pindahHalaman(halamanSoalKuis, null);
  teksSoalEl.textContent = "Menyiapkan soal...";
  kotakPilihanJawaban.innerHTML = "";

  const response = await fetch(`https://equran.id/api/v2/surat/${surat.nomor}`);
  const hasil = await response.json();
  const daftarAyat = hasil.data.ayat;

  daftarSoalKuis = buatSoalDariAyat(daftarAyat);
  nomorSoalSekarang = 0;
  jumlahJawabanBenar = 0;

  tampilkanSoal();
}

function acakArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function buatSoalDariAyat(daftarAyat) {
  const jumlahSoal = Math.min(10, daftarAyat.length);
  const ayatTerpilih = acakArray(daftarAyat).slice(0, jumlahSoal);

  const soalSoal = ayatTerpilih.map((ayat) => {
    const jenisSoal = Math.random() < 0.5 ? "lanjutan" : "arti";

    if (jenisSoal === "arti") {
      const pengecoh = acakArray(
        daftarAyat.filter((a) => a.nomorAyat !== ayat.nomorAyat)
      ).slice(0, 3).map((a) => a.teksIndonesia);

      const semuaPilihan = acakArray([ayat.teksIndonesia, ...pengecoh]);

      return {
        tipe: "Tebak Arti Ayat",
        pertanyaan: ayat.teksArab,
        pilihan: semuaPilihan,
        jawabanBenar: ayat.teksIndonesia,
      };
    } else {
      const ayatBerikutnya = daftarAyat.find((a) => a.nomorAyat === ayat.nomorAyat + 1);

      if (!ayatBerikutnya) {
        const pengecoh = acakArray(
          daftarAyat.filter((a) => a.nomorAyat !== ayat.nomorAyat)
        ).slice(0, 3).map((a) => a.teksIndonesia);
        const semuaPilihan = acakArray([ayat.teksIndonesia, ...pengecoh]);
        return {
          tipe: "Tebak Arti Ayat",
          pertanyaan: ayat.teksArab,
          pilihan: semuaPilihan,
          jawabanBenar: ayat.teksIndonesia,
        };
      }

      const pengecoh = acakArray(
        daftarAyat.filter((a) => a.nomorAyat !== ayatBerikutnya.nomorAyat)
      ).slice(0, 3).map((a) => a.teksArab);

      const semuaPilihan = acakArray([ayatBerikutnya.teksArab, ...pengecoh]);

      return {
        tipe: "Lanjutkan Ayat",
        pertanyaan: ayat.teksArab,
        pilihan: semuaPilihan,
        jawabanBenar: ayatBerikutnya.teksArab,
      };
    }
  });

  return soalSoal;
}

// ============================================
// BAGIAN 8: TAMPILKAN 1 SOAL DI LAYAR
// ============================================
function tampilkanSoal() {
  const soal = daftarSoalKuis[nomorSoalSekarang];

  nomorSoalEl.textContent = `Soal ${nomorSoalSekarang + 1} dari ${daftarSoalKuis.length}`;
  tipeSoalEl.textContent = soal.tipe;
  teksSoalEl.textContent = soal.pertanyaan;

  kotakPilihanJawaban.innerHTML = "";

  soal.pilihan.forEach((pilihanJawaban) => {
    const tombolPilihan = document.createElement("button");
    tombolPilihan.className = "w-full bg-white rounded-xl shadow p-4 text-right [font-family:'Amiri',serif] text-lg hover:bg-emerald-50 transition";
    tombolPilihan.textContent = pilihanJawaban;

    tombolPilihan.addEventListener("click", () => {
      cekJawaban(pilihanJawaban, soal.jawabanBenar, tombolPilihan);
    });

    kotakPilihanJawaban.appendChild(tombolPilihan);
  });
}

// ============================================
// BAGIAN 9: CEK JAWABAN & LANJUT SOAL BERIKUTNYA
// ============================================
function cekJawaban(jawabanDipilih, jawabanBenar, tombolYangDiklik) {
  const semuaTombol = kotakPilihanJawaban.querySelectorAll("button");
  semuaTombol.forEach((tombol) => (tombol.disabled = true));

  if (jawabanDipilih === jawabanBenar) {
    tombolYangDiklik.className = "w-full bg-emerald-200 rounded-xl shadow p-4 text-right [font-family:'Amiri',serif] text-lg";
    jumlahJawabanBenar++;
  } else {
    tombolYangDiklik.className = "w-full bg-rose-200 rounded-xl shadow p-4 text-right [font-family:'Amiri',serif] text-lg";

    semuaTombol.forEach((tombol) => {
      if (tombol.textContent === jawabanBenar) {
        tombol.className = "w-full bg-emerald-200 rounded-xl shadow p-4 text-right [font-family:'Amiri',serif] text-lg";
      }
    });
  }

  setTimeout(() => {
    nomorSoalSekarang++;
    if (nomorSoalSekarang < daftarSoalKuis.length) {
      tampilkanSoal();
    } else {
      tampilkanSkor();
    }
  }, 1200);
}

// ============================================
// BAGIAN 10: TAMPILKAN SKOR AKHIR
// ============================================
function tampilkanSkor() {
  pindahHalaman(halamanSkorKuis, null);
  namaSuratSkorEl.textContent = namaSuratSedangDiuji;
  skorBenarEl.textContent = jumlahJawabanBenar;
  skorTotalEl.textContent = daftarSoalKuis.length;
}

tombolUlangKuis.addEventListener("click", () => {
  pindahHalaman(halamanKuis, menuKuis);
});

tombolKeluarKuis.addEventListener("click", () => {
  pindahHalaman(halamanKuis, menuKuis);
});

// ============================================
// BAGIAN 11: JADWAL SALAT DENGAN LOKASI GPS
// ============================================
const lokasiSalatEl = document.getElementById("lokasiSalat");
const kotakJadwalSalat = document.getElementById("kotakJadwalSalat");
const tombolCobaLagiLokasi = document.getElementById("tombolCobaLagiLokasi");

let jadwalSalatSudahDiambil = false;

function mulaiAmbilJadwalSalat() {
  if (jadwalSalatSudahDiambil) return;

  lokasiSalatEl.textContent = "Mendeteksi lokasi kamu...";
  tombolCobaLagiLokasi.classList.add("hidden");
  kotakJadwalSalat.innerHTML = `<p class="col-span-3 sm:col-span-6 text-emerald-700 text-sm">Memuat jadwal salat...</p>`;

  if (!navigator.geolocation) {
    tampilkanErrorLokasi("Browser kamu tidak mendukung fitur deteksi lokasi.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (posisi) => {
      const lat = posisi.coords.latitude;
      const lon = posisi.coords.longitude;
      ambilJadwalSalatDariAPI(lat, lon);
    },
    (error) => {
      tampilkanErrorLokasi("Izin lokasi ditolak atau gagal dideteksi. Pastikan kamu mengizinkan akses lokasi di browser.");
    }
  );
}

async function ambilJadwalSalatDariAPI(lat, lon) {
  try {
    const tanggalHariIni = new Date();
    const tgl = String(tanggalHariIni.getDate()).padStart(2, "0");
    const bln = String(tanggalHariIni.getMonth() + 1).padStart(2, "0");
    const thn = tanggalHariIni.getFullYear();
    const formatTanggal = `${tgl}-${bln}-${thn}`;

    const alamatAPI = `https://api.aladhan.com/v1/timings/${formatTanggal}?latitude=${lat}&longitude=${lon}&method=20`;

    const response = await fetch(alamatAPI);
    const hasil = await response.json();

    if (hasil.code !== 200) {
      tampilkanErrorLokasi("Gagal mengambil data jadwal salat dari server.");
      return;
    }

    const waktu = hasil.data.timings;

    lokasiSalatEl.textContent = `Koordinat: ${lat.toFixed(2)}, ${lon.toFixed(2)}`;

    kotakJadwalSalat.innerHTML = `
      <div><p class="text-xs text-slate-400">Imsak</p><p class="font-bold text-emerald-700">${waktu.Imsak}</p></div>
      <div><p class="text-xs text-slate-400">Subuh</p><p class="font-bold text-emerald-700">${waktu.Fajr}</p></div>
      <div><p class="text-xs text-slate-400">Dzuhur</p><p class="font-bold text-emerald-700">${waktu.Dhuhr}</p></div>
      <div><p class="text-xs text-slate-400">Ashar</p><p class="font-bold text-emerald-700">${waktu.Asr}</p></div>
      <div><p class="text-xs text-slate-400">Maghrib</p><p class="font-bold text-emerald-700">${waktu.Maghrib}</p></div>
      <div><p class="text-xs text-slate-400">Isya</p><p class="font-bold text-emerald-700">${waktu.Isha}</p></div>
    `;

    jadwalSalatSudahDiambil = true;
  } catch (error) {
    tampilkanErrorLokasi("Terjadi kesalahan saat mengambil jadwal salat.");
  }
}

function tampilkanErrorLokasi(pesan) {
  lokasiSalatEl.textContent = pesan;
  kotakJadwalSalat.innerHTML = "";
  tombolCobaLagiLokasi.classList.remove("hidden");
}

tombolCobaLagiLokasi.addEventListener("click", () => {
  mulaiAmbilJadwalSalat();
});

// ============================================
// BAGIAN 12: JALANKAN SAAT HALAMAN DIBUKA
// ============================================
ambilDataSurat();