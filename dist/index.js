"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// Menggunakan input terminal sinkron seperti pada program awal.
const readlineSync = __importStar(require("readline-sync"));
const kategoriMenu = ['Makanan', 'Minuman', 'Camilan'];
const daftarMenu = [
    { id: 1, nama: 'Nasi Goreng', kategori: 'Makanan', harga: 15000, stok: 15 },
    { id: 2, nama: 'Ayam Geprek', kategori: 'Makanan', harga: 12000, stok: 20 },
    { id: 3, nama: 'Es Teh Set', kategori: 'Minuman', harga: 10000, stok: 30 },
    { id: 4, nama: 'Bakso', kategori: 'Makanan', harga: 18000, stok: 12 },
    { id: 5, nama: 'Roti Bakar', kategori: 'Camilan', harga: 14000, stok: 10 }
];
let jumlahMenuDitambahkan = 0;
// Mengulang input teks kosong; pada Update, Enter mempertahankan nilai lama.
function inputTeks(pesan, nilaiLama) {
    while (true) {
        const teks = readlineSync.question(pesan).trim();
        if (teks.length > 0)
            return teks;
        if (nilaiLama !== undefined)
            return nilaiLama;
        console.log('Input tidak boleh kosong.');
    }
}
// Memvalidasi bilangan bulat, batas nilai, dan input kosong; % memeriksa pecahan.
function inputAngka(pesan, minimum, nilaiLama, maksimum = Number.MAX_SAFE_INTEGER) {
    while (true) {
        const teks = readlineSync.question(pesan).trim();
        if (teks === '' && nilaiLama !== undefined)
            return nilaiLama;
        const angka = Number(teks);
        if (teks === '' || !Number.isFinite(angka) || angka % 1 !== 0 ||
            angka < minimum || angka > maksimum) {
            console.log(`Isi bilangan bulat antara ${minimum} dan ${maksimum}, tanpa pemisah ribuan.`);
        }
        else {
            return angka;
        }
    }
}
// Menampilkan pilihan kategori dengan for; nilai lama hanya tersedia saat Update.
function pilihKategori(nilaiLama) {
    for (let i = 0; i < kategoriMenu.length; i++) {
        console.log(`${i + 1}. ${kategoriMenu[i]}`);
    }
    const pilihanLama = nilaiLama === undefined
        ? undefined : kategoriMenu.indexOf(nilaiLama) + 1;
    // Memeriksa hasil akses array agar aman saat noUncheckedIndexedAccess aktif.
    while (true) {
        const pilihan = inputAngka('Kategori (1-3): ', 1, pilihanLama, 3);
        const kategori = kategoriMenu[pilihan - 1];
        if (kategori !== undefined) {
            return kategori;
        }
        console.log('Kategori tidak tersedia. Silakan pilih kembali.');
    }
}
// Memastikan konfirmasi hanya menerima Y atau N, tanpa membedakan kapital.
function konfirmasi(pesan) {
    while (true) {
        const jawaban = readlineSync.question(pesan).trim().toUpperCase();
        if (jawaban !== 'Y' && jawaban !== 'N') {
            console.log('Jawab Y atau N.');
        }
        else {
            return jawaban === 'Y';
        }
    }
}
// Memformat rupiah dan mengembalikan hasil hitung nilai persediaan.
function rupiah(nilai) {
    return `Rp ${nilai.toLocaleString('id-ID', { maximumFractionDigits: 2 })}`;
}
function hitungNilaiPersediaan(harga, stok) {
    return harga * stok;
}
// Menampilkan tabel serta menjumlahkan nilai persediaan melalui for...of.
function tampilkanMenu(data) {
    if (data.length === 0) {
        console.log('Data menu kosong.');
        return;
    }
    console.table(data.map(menu => ({ ...menu, harga: rupiah(menu.harga) })));
    let totalNilai = 0;
    for (const menu of data) {
        totalNilai += hitungNilaiPersediaan(menu.harga, menu.stok);
    }
    console.log(`Jumlah data: ${data.length} | Nilai persediaan: ${rupiah(totalNilai)}`);
}
// Menampilkan seluruh properti satu menu dan nilai stoknya secara rinci.
function tampilkanDetail(menu) {
    console.log(`\nID: ${menu.id}\nNama: ${menu.nama}\nKategori: ${menu.kategori}
Harga: ${rupiah(menu.harga)}\nStok: ${menu.stok}
Nilai stok: ${rupiah(hitungNilaiPersediaan(menu.harga, menu.stok))}`);
}
// Memusatkan pemilihan ID untuk Read, Update, Delete, dan transaksi.
function cariMenu() {
    if (daftarMenu.length === 0) {
        console.log('Data menu kosong.');
        return;
    }
    const id = inputAngka('ID menu (0 = kembali): ', 0);
    if (id === 0)
        return;
    const menu = daftarMenu.find(item => item.id === id);
    if (!menu)
        console.log('ID tidak ditemukan.');
    return menu;
}
// Memakai formulir yang sama pada Create dan Update; ID tidak diubah saat Update.
function isiDataMenu(id, lama) {
    return {
        id,
        nama: inputTeks('Nama menu: ', lama?.nama),
        kategori: pilihKategori(lama?.kategori),
        harga: inputAngka('Harga (minimal Rp1): ', 1, lama?.harga),
        stok: inputAngka('Stok (minimal 0): ', 0, lama?.stok)
    };
}
// CREATE: menolak ID duplikat, menyimpan data, dan memperbarui penghitung sesi.
function tambahMenu() {
    let id = inputAngka('ID menu baru: ', 1);
    while (daftarMenu.find(menu => menu.id === id)) {
        console.log('ID sudah digunakan. Masukkan ID lain.');
        id = inputAngka('ID menu baru: ', 1);
    }
    const menu = isiDataMenu(id);
    daftarMenu.push(menu);
    jumlahMenuDitambahkan += 1;
    console.log('Data berhasil ditambahkan.');
    tampilkanDetail(menu);
    console.log(`Ditambahkan pada sesi ini: ${jumlahMenuDitambahkan} | Total data: ${daftarMenu.length}`);
}
// READ: menampilkan semua data, kemudian menawarkan detail berdasarkan ID.
function bacaMenu() {
    tampilkanMenu(daftarMenu);
    if (daftarMenu.length === 0)
        return;
    const menu = cariMenu();
    if (menu)
        tampilkanDetail(menu);
}
// UPDATE: menampilkan nilai lama dan menyimpan perubahan setelah semua input valid.
function ubahMenu() {
    const menu = cariMenu();
    if (!menu)
        return;
    tampilkanDetail(menu);
    console.log('Tekan Enter pada kolom yang ingin dipertahankan.');
    Object.assign(menu, isiDataMenu(menu.id, menu));
    console.log('Data berhasil diperbarui.');
    tampilkanDetail(menu);
}
// Mengulang menu utama; switch memiliki lebih dari tiga case, break, dan default.
function main() {
    let berjalan = true;
    while (berjalan) {
        console.log('\n=== KASIR KANTIN ===\n1. Tambah (Create)\n2. Lihat (Read)\n3. Ubah (Update)');
        console.log('4. Hapus (Delete)\n5. Cari (Search)\n6. Transaksi Kasir\n7. Keluar');
        const pilihan = readlineSync.question('Pilih menu (1-7): ').trim();
        switch (pilihan) {
            case '1':
                tambahMenu();
                break;
            case '2':
                bacaMenu();
                break;
            case '3':
                ubahMenu();
                break;
            case '7':
                berjalan = false;
                console.log('Program selesai.');
                break;
            default: console.log('Pilihan tidak valid. Masukkan angka 1 sampai 7.');
        }
    }
}
// Menjalankan aplikasi; data akan kembali ke seed ketika program dibuka ulang.
main();
//# sourceMappingURL=index.js.map