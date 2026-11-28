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
// Menyiapkan lima data awal sesuai rancangan aplikasi kasir kantin.
const daftarMenu = [
    { id: 1, nama: 'Nasi Goreng', kategori: 'Makanan', harga: 15000, stok: 15 },
    { id: 2, nama: 'Ayam Geprek', kategori: 'Makanan', harga: 12000, stok: 20 },
    { id: 3, nama: 'Es Teh Set', kategori: 'Minuman', harga: 10000, stok: 30 },
    { id: 4, nama: 'Bakso', kategori: 'Makanan', harga: 18000, stok: 12 },
    { id: 5, nama: 'Roti Bakar', kategori: 'Camilan', harga: 14000, stok: 10 }
];
// Menghitung jumlah data yang berhasil ditambahkan selama program berjalan.
let jumlahMenuDitambahkan = 0;
// Meminta teks dan mengulang pertanyaan sampai pengguna mengisi nilai yang tidak kosong.
function inputTeksTidakKosong(pesan) {
    while (true) {
        const jawaban = readlineSync.question(pesan).trim();
        if (jawaban.length === 0) {
            console.log('Input tidak boleh kosong. Silakan masukkan kembali.');
        }
        else {
            return jawaban;
        }
    }
}
// Meminta bilangan bulat yang valid dan tidak lebih kecil dari batas minimum.
function inputAngkaValid(pesan, nilaiMinimum) {
    while (true) {
        const teksInput = readlineSync.question(pesan).trim();
        const angkaInput = Number(teksInput);
        // Memeriksa input kosong, bukan angka, bukan bilangan bulat, atau di bawah batas minimum.
        if (teksInput.length === 0 ||
            !Number.isFinite(angkaInput) ||
            !Number.isInteger(angkaInput) ||
            angkaInput < nilaiMinimum) {
            console.log(`Input harus berupa bilangan bulat dan minimal ${nilaiMinimum}.`);
        }
        else {
            return angkaInput;
        }
    }
}
// Memeriksa apakah ID telah digunakan oleh salah satu objek di dalam array.
function idSudahDigunakan(idDicari) {
    // Menggunakan for...of untuk memeriksa setiap data menu tanpa membuat fitur Read.
    for (const menu of daftarMenu) {
        if (menu.id === idDicari) {
            return true;
        }
    }
    return false;
}
// Meminta kategori menu dan memastikan pilihan sesuai tiga kategori yang disediakan.
function pilihKategoriMenu() {
    while (true) {
        console.log('\nKategori Menu:');
        console.log('1. Makanan');
        console.log('2. Minuman');
        console.log('3. Camilan');
        const pilihanKategori = inputAngkaValid('Pilih kategori (1-3): ', 1);
        // Switch memiliki tiga case dan default untuk menangani pilihan kategori.
        switch (pilihanKategori) {
            case 1:
                return 'Makanan';
            case 2:
                return 'Minuman';
            case 3:
                return 'Camilan';
            default:
                console.log('Kategori tidak tersedia. Pilih angka 1 sampai 3.');
        }
    }
}
// Menghitung nilai persediaan awal berdasarkan harga satuan dikalikan jumlah stok.
function hitungNilaiPersediaan(harga, stok) {
    return harga * stok;
}
// Menjalankan fitur Create: memvalidasi input, membentuk objek, lalu menyimpannya ke array.
function tambahMenu() {
    console.log('\n========== TAMBAH DATA MENU (CREATE) ==========');
    // Meminta ID baru dan mengulang input apabila ID sudah digunakan.
    let idMenu = inputAngkaValid('Masukkan ID menu: ', 1);
    while (idSudahDigunakan(idMenu)) {
        console.log('ID sudah digunakan. Silakan masukkan ID yang berbeda.');
        idMenu = inputAngkaValid('Masukkan ID menu baru: ', 1);
    }
    // Meminta seluruh properti menu dengan validasi dasar.
    const namaMenu = inputTeksTidakKosong('Masukkan nama menu: ');
    const kategoriMenu = pilihKategoriMenu();
    const hargaMenu = inputAngkaValid('Masukkan harga menu (minimal Rp1): ', 1);
    const stokMenu = inputAngkaValid('Masukkan stok awal (minimal 0): ', 0);
    // Pemeriksaan akhir memastikan properti wajib tetap valid sebelum objek disimpan.
    if (namaMenu.trim().length > 0 && hargaMenu > 0 && stokMenu >= 0) {
        const menuBaru = {
            id: idMenu,
            nama: namaMenu,
            kategori: kategoriMenu,
            harga: hargaMenu,
            stok: stokMenu
        };
        // Menambahkan objek baru ke array dan memperbarui penghitung dengan operator compound.
        daftarMenu.push(menuBaru);
        jumlahMenuDitambahkan += 1;
        // Memanggil fungsi perhitungan agar nilai persediaan awal dapat ditampilkan.
        const nilaiPersediaan = hitungNilaiPersediaan(hargaMenu, stokMenu);
        console.log('\nData menu berhasil ditambahkan!');
        // Menyiapkan ringkasan konfirmasi data yang baru dibuat.
        const ringkasanMenu = [
            `ID             : ${menuBaru.id}`,
            `Nama Menu      : ${menuBaru.nama}`,
            `Kategori       : ${menuBaru.kategori}`,
            `Harga          : Rp ${menuBaru.harga.toLocaleString('id-ID')}`,
            `Stok Awal      : ${menuBaru.stok}`,
            `Nilai Stok     : Rp ${nilaiPersediaan.toLocaleString('id-ID')}`
        ];
        // Menggunakan for untuk menampilkan ringkasan data yang baru saja ditambahkan.
        for (let indeks = 0; indeks < ringkasanMenu.length; indeks++) {
            console.log(ringkasanMenu[indeks]);
        }
        console.log(`Jumlah menu yang ditambahkan pada sesi ini: ${jumlahMenuDitambahkan}`);
        console.log(`Total data menu dalam array saat ini: ${daftarMenu.length}`);
    }
    else {
        // Pengaman tambahan apabila ada nilai yang tidak sesuai sebelum proses push.
        console.log('Data belum dapat disimpan. Periksa kembali nama, harga, dan stok menu.');
    }
}
// Menjalankan kembali proses transaksi UTS yang sudah ada sebagai fitur lama.
// Pilihan menu transaksi ini masih mengikuti tiga menu statis dari versi UTS.
function jalankanTransaksiUTS() {
    console.log('\n=== SISTEM KASIR KANTIN KAMPUS ===');
    console.log('Kategori Pembeli:\n1. Mahasiswa\n2. Dosen\n3. Umum');
    // Mengambil kategori pembeli dan memeriksa pilihan yang dimasukkan.
    const katInput = Number(readlineSync.question('Pilih Kategori Pembeli (1-3): '));
    if (!Number.isInteger(katInput) || katInput < 1 || katInput > 3) {
        console.log('Pilihan kategori tidak valid. Kembali ke menu utama.');
        return;
    }
    // Menampilkan daftar transaksi UTS yang masih menggunakan menu statis.
    console.log('\nMenu Kantin:');
    console.log('1. Nasi Goreng (Rp 15.000)');
    console.log('2. Ayam Geprek (Rp 12.000)');
    console.log('3. Es Teh Set (Rp 10.000)');
    // Mengambil pilihan menu dan jumlah porsi.
    const menuInput = Number(readlineSync.question('Pilih Kode Menu (1-3): '));
    const jumlah = Number(readlineSync.question('Masukkan Jumlah Porsi: '));
    // Memastikan jumlah porsi berupa bilangan bulat positif.
    if (!Number.isInteger(jumlah) || jumlah <= 0) {
        console.log('Jumlah porsi harus berupa bilangan bulat lebih dari 0. Kembali ke menu utama.');
        return;
    }
    // Menentukan nama dan harga menu berdasarkan kode yang dipilih.
    let namaMenu = '';
    let hargaSatuan = 0;
    switch (menuInput) {
        case 1:
            namaMenu = 'Nasi Goreng';
            hargaSatuan = 15000;
            break;
        case 2:
            namaMenu = 'Ayam Geprek';
            hargaSatuan = 12000;
            break;
        case 3:
            namaMenu = 'Es Teh Set';
            hargaSatuan = 10000;
            break;
        default:
            console.log('Kode menu tidak tersedia. Kembali ke menu utama.');
            return;
    }
    // Menghitung subtotal dan menyiapkan variabel diskon serta status member.
    const subtotal = hargaSatuan * jumlah;
    let diskonPersen = 0;
    let isMember = false;
    // Menentukan diskon mahasiswa dengan nested if tiga tingkat.
    if (katInput === 1) {
        if (subtotal > 50000) {
            if (jumlah >= 3) {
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
    else if (katInput === 2) {
        // Mengambil jawaban kepemilikan kartu member dosen.
        const jawabanMember = readlineSync.question('Apakah memiliki Kartu Member Dosen? (y/n): ').trim().toLowerCase();
        // Memastikan jawaban hanya berupa y atau n.
        if (jawabanMember !== 'y' && jawabanMember !== 'n') {
            console.log('Jawaban member tidak valid. Kembali ke menu utama.');
            return;
        }
        // Mengubah jawaban pengguna menjadi nilai boolean.
        isMember = jawabanMember === 'y';
        // Menentukan diskon sesuai status member dosen.
        if (isMember) {
            diskonPersen = 0.20;
        }
        else {
            diskonPersen = 0.10;
        }
    }
    else {
        // Menentukan diskon pembeli umum berdasarkan subtotal dan jumlah pembelian.
        if (subtotal > 100000 && jumlah >= 5) {
            diskonPersen = 0.05;
        }
        else {
            diskonPersen = 0;
        }
    }
    // Menghitung nominal diskon dan total transaksi setelah diskon.
    const nominalDiskon = subtotal * diskonPersen;
    const totalSetelahDiskon = subtotal - nominalDiskon;
    // Menampilkan pilihan metode pembayaran dari program UTS.
    console.log('\nMetode Pembayaran:');
    console.log('1. Tunai');
    console.log('2. QRIS');
    console.log('3. Transfer Bank');
    // Mengambil metode pembayaran dan menyiapkan biaya administrasi.
    const metodeInput = Number(readlineSync.question('Pilih Metode Pembayaran (1-3): '));
    let biayaAdmin = 0;
    let namaMetode = '';
    // Menentukan metode pembayaran dan biaya administrasinya.
    switch (metodeInput) {
        case 1:
            namaMetode = 'Tunai';
            biayaAdmin = 0;
            break;
        case 2:
            namaMetode = 'QRIS';
            biayaAdmin = 1000;
            break;
        case 3:
            namaMetode = 'Transfer Bank';
            biayaAdmin = 2000;
            break;
        default:
            console.log('Metode pembayaran tidak valid. Kembali ke menu utama.');
            return;
    }
    // Menghitung total pembayaran dengan operator compound penjumlahan.
    let totalBayar = totalSetelahDiskon;
    totalBayar += biayaAdmin;
    // Menampilkan rincian nota transaksi.
    console.log('\n==================================');
    console.log('         NOTA KASIR KANTIN        ');
    console.log('==================================');
    console.log(`Pesanan          : ${namaMenu} x${jumlah}`);
    console.log(`Subtotal         : Rp ${subtotal.toLocaleString('id-ID')}`);
    console.log(`Diskon (${diskonPersen * 100}%)   : -Rp ${nominalDiskon.toLocaleString('id-ID')}`);
    console.log(`Metode Pembayaran: ${namaMetode}`);
    console.log(`Biaya Admin      : Rp ${biayaAdmin.toLocaleString('id-ID')}`);
    console.log('----------------------------------');
    console.log(`TOTAL BAYAR      : Rp ${totalBayar.toLocaleString('id-ID')}`);
    console.log('==================================');
    // Memproses pembayaran sesuai metode yang dipilih.
    if (metodeInput === 1) {
        // Mengambil nominal uang dan memeriksa kecukupannya.
        const uangBayar = Number(readlineSync.question('Masukkan Uang Tunai: '));
        if (!Number.isFinite(uangBayar) || uangBayar < totalBayar) {
            console.log('Pembayaran gagal: nominal uang tidak valid atau kurang. Kembali ke menu utama.');
            return;
        }
        else {
            // Menghitung kembalian jika uang tunai mencukupi.
            const kembalian = uangBayar - totalBayar;
            console.log(`Kembalian        : Rp ${kembalian.toLocaleString('id-ID')}`);
            console.log('Status           : Pembayaran tunai berhasil.');
        }
    }
    else if (metodeInput === 2) {
        // Menampilkan status pembayaran QRIS sebagai simulasi.
        console.log('Status           : Pembayaran QRIS berhasil.');
    }
    else {
        // Menampilkan status transfer bank sebagai simulasi.
        console.log('Status           : Transfer bank berhasil.');
    }
    // Menampilkan pesan penutup setelah transaksi UTS selesai.
    console.log('==================================');
    console.log('Terima kasih telah berbelanja.');
}
// Menampilkan menu utama dan menangani pilihan pengguna secara berulang.
function main() {
    let programBerjalan = true;
    while (programBerjalan) {
        console.log('\n==================================');
        console.log('       APLIKASI KASIR KANTIN      ');
        console.log('==================================');
        console.log('1. Tambah Menu (Create)');
        console.log('2. Transaksi Kasir (fitur UTS)');
        console.log('3. Keluar');
        // Mengambil pilihan menu utama.
        const pilihan = Number(readlineSync.question('Pilih menu (1-3): '));
        // Memeriksa pilihan menu. Operator logika dan perbandingan dipakai untuk validasi.
        if (!Number.isInteger(pilihan) || pilihan < 1 || pilihan > 3) {
            console.log('Pilihan tidak valid. Masukkan angka 1, 2, atau 3.');
        }
        else if (pilihan === 1) {
            // Menjalankan satu-satunya fitur UAS baru pada Progress 3.
            tambahMenu();
        }
        else if (pilihan === 2) {
            // Mempertahankan alur transaksi dari program UTS.
            jalankanTransaksiUTS();
        }
        else if (pilihan === 3) {
            // Menghentikan pengulangan jika pengguna memilih keluar.
            programBerjalan = false;
            console.log('Program selesai. Terima kasih.');
        }
    }
}
// Menjalankan aplikasi dari fungsi utama.
main();
//# sourceMappingURL=index_uas.js.map