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
const readlineSync = __importStar(require("readline-sync"));
// Menampilkan judul dan pilihan kategori pembeli.
console.log("=== SISTEM KASIR KANTIN KAMPUS ===");
console.log("Kategori Pembeli:\n1. Mahasiswa\n2. Dosen\n3. Umum");
// Mengambil dan memvalidasi kategori pembeli.
const katInput = Number(readlineSync.question("Pilih Kategori Pembeli (1-3): "));
if (!Number.isInteger(katInput) || katInput < 1 || katInput > 3) {
    console.log("Pilihan kategori tidak valid. Program dihentikan.");
    process.exit(1);
}
// Menampilkan pilihan menu makanan dan minuman.
console.log("\nMenu Kantin:");
console.log("1. Nasi Goreng (Rp 15.000)");
console.log("2. Ayam Geprek (Rp 12.000)");
console.log("3. Es Teh Set (Rp 10.000)");
// Mengambil pilihan menu dan jumlah pembelian dari pengguna.
const menuInput = Number(readlineSync.question("Pilih Kode Menu (1-3): "));
const jumlah = Number(readlineSync.question("Masukkan Jumlah Porsi: "));
// Memastikan jumlah pembelian merupakan bilangan bulat positif.
if (!Number.isInteger(jumlah) || jumlah <= 0) {
    console.log("Jumlah porsi harus berupa bilangan bulat lebih dari 0. Program dihentikan.");
    process.exit(1);
}
// Menyiapkan variabel untuk menyimpan nama dan harga menu yang dipilih.
let namaMenu = "";
let hargaSatuan = 0;
// Menentukan menu berdasarkan kode yang dimasukkan pengguna.
switch (menuInput) {
    case 1:
        namaMenu = "Nasi Goreng";
        hargaSatuan = 15000;
        break;
    case 2:
        namaMenu = "Ayam Geprek";
        hargaSatuan = 12000;
        break;
    case 3:
        namaMenu = "Es Teh Set";
        hargaSatuan = 10000;
        break;
    default:
        console.log("Kode menu tidak tersedia. Program dihentikan.");
        process.exit(1);
}
// Menghitung subtotal berdasarkan harga satuan dan jumlah porsi.
const subtotal = hargaSatuan * jumlah;
let diskonPersen = 0;
let isMember = false;
// Menentukan diskon berdasarkan kategori pembeli dengan percabangan bertingkat.
if (katInput === 1) { // Kategori mahasiswa.
    if (subtotal > 50000) { // Memeriksa apakah subtotal melewati Rp50.000.
        if (jumlah >= 3) { // Nested tingkat ketiga: memeriksa jumlah porsi.
            diskonPersen = 0.20;
        }
        else {
            diskonPersen = 0.15;
        }
    }
    else {
        diskonPersen = 0.05;
    }
}
else if (katInput === 2) { // Kategori dosen.
    // Memeriksa kepemilikan kartu member dosen.
    const jawabanMember = readlineSync.question("Apakah memiliki Kartu Member Dosen? (y/n): ");
    isMember = jawabanMember.toLowerCase() === "y";
    if (isMember) {
        diskonPersen = 0.20;
    }
    else {
        diskonPersen = 0.10;
    }
}
else { // Kategori pembeli umum.
    if (subtotal > 100000) {
        diskonPersen = 0.05;
    }
    else {
        diskonPersen = 0;
    }
}
// Menghitung nominal diskon dan total setelah diskon.
const nominalDiskon = subtotal * diskonPersen;
const totalSetelahDiskon = subtotal - nominalDiskon;
// Menampilkan pilihan metode pembayaran.
console.log("\nMetode Pembayaran:");
console.log("1. Tunai");
console.log("2. QRIS (simulasi)");
console.log("3. Transfer Bank (simulasi)");
// Mengambil pilihan metode pembayaran.
const metodeInput = Number(readlineSync.question("Pilih Metode Pembayaran (1-3): "));
let biayaAdmin = 0;
let namaMetode = "";
// Menentukan biaya administrasi dan metode pembayaran yang dipilih.
switch (metodeInput) {
    case 1:
        namaMetode = "Tunai";
        biayaAdmin = 0;
        break;
    case 2:
        namaMetode = "QRIS (simulasi)";
        biayaAdmin = 1000;
        break;
    case 3:
        namaMetode = "Transfer Bank (simulasi)";
        biayaAdmin = 2000;
        break;
    default:
        console.log("Metode pembayaran tidak valid. Program dihentikan.");
        process.exit(1);
}
// Menghitung total pembayaran menggunakan operator compound.
let totalBayar = totalSetelahDiskon;
totalBayar += biayaAdmin;
// Menampilkan nota transaksi sebelum proses pembayaran.
console.log("\n==================================");
console.log("         NOTA KASIR KANTIN        ");
console.log("==================================");
console.log(`Pesanan          : ${namaMenu} x${jumlah}`);
console.log(`Subtotal         : Rp ${subtotal.toLocaleString("id-ID")}`);
console.log(`Diskon (${diskonPersen * 100}%)   : -Rp ${nominalDiskon.toLocaleString("id-ID")}`);
console.log(`Metode Pembayaran: ${namaMetode}`);
console.log(`Biaya Admin      : Rp ${biayaAdmin.toLocaleString("id-ID")}`);
console.log("----------------------------------");
console.log(`TOTAL BAYAR      : Rp ${totalBayar.toLocaleString("id-ID")}`);
console.log("==================================");
// Memproses pembayaran sesuai metode yang telah dipilih.
if (metodeInput === 1) {
    const uangBayar = Number(readlineSync.question("Masukkan Uang Tunai: "));
    // Memastikan uang yang dibayarkan berupa angka yang valid dan mencukupi.
    if (!Number.isFinite(uangBayar) || uangBayar < totalBayar) {
        console.log("Pembayaran gagal: nominal uang tidak valid atau kurang dari total pembayaran.");
        process.exit(1);
    }
    else {
        const kembalian = uangBayar - totalBayar;
        console.log(`Kembalian        : Rp ${kembalian.toLocaleString("id-ID")}`);
        console.log("Status           : Pembayaran tunai berhasil.");
    }
}
else if (metodeInput === 2) {
    // Menampilkan status simulasi pembayaran QRIS.
    console.log("Status           : Pembayaran QRIS (simulasi) berhasil.");
}
else {
    // Menampilkan status simulasi transfer bank.
    console.log("Status           : Transfer bank (simulasi) berhasil.");
}
// Menampilkan penutup transaksi.
console.log("==================================");
console.log("Terima kasih telah berbelanja.");
//# sourceMappingURL=index_uts_revisi.js.map