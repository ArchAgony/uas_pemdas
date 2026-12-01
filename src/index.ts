// Menggunakan input terminal sinkron seperti pada program awal.
import * as readlineSync from 'readline-sync';

// Menentukan tipe data, kategori, dan lima data awal di memori.
type KategoriMenu = 'Makanan' | 'Minuman' | 'Camilan';
interface Menu {
    id: number;
    nama: string;
    kategori: KategoriMenu;
    harga: number;
    stok: number;
}
const kategoriMenu: KategoriMenu[] = ['Makanan', 'Minuman', 'Camilan'];
const daftarMenu: Menu[] = [
    { id: 1, nama: 'Nasi Goreng', kategori: 'Makanan', harga: 15000, stok: 15 },
    { id: 2, nama: 'Ayam Geprek', kategori: 'Makanan', harga: 12000, stok: 20 },
    { id: 3, nama: 'Es Teh Set', kategori: 'Minuman', harga: 10000, stok: 30 },
    { id: 4, nama: 'Bakso', kategori: 'Makanan', harga: 18000, stok: 12 },
    { id: 5, nama: 'Roti Bakar', kategori: 'Camilan', harga: 14000, stok: 10 }
];
let jumlahMenuDitambahkan: number = 0;

// Mengulang input teks kosong; pada Update, Enter mempertahankan nilai lama.
function inputTeks(pesan: string, nilaiLama?: string): string {
    while (true) {
        const teks: string = readlineSync.question(pesan).trim();
        if (teks.length > 0) return teks;
        if (nilaiLama !== undefined) return nilaiLama;
        console.log('Input tidak boleh kosong.');
    }
}

// Memvalidasi bilangan bulat, batas nilai, dan input kosong; % memeriksa pecahan.
function inputAngka(pesan: string, minimum: number, nilaiLama?: number,
    maksimum: number = Number.MAX_SAFE_INTEGER): number {
    while (true) {
        const teks: string = readlineSync.question(pesan).trim();
        if (teks === '' && nilaiLama !== undefined) return nilaiLama;
        const angka: number = Number(teks);
        if (teks === '' || !Number.isFinite(angka) || angka % 1 !== 0 ||
            angka < minimum || angka > maksimum) {
            console.log(`Isi bilangan bulat antara ${minimum} dan ${maksimum}, tanpa pemisah ribuan.`);
        } else {
            return angka;
        }
    }
}

// Menampilkan pilihan kategori dengan for; nilai lama hanya tersedia saat Update.
function pilihKategori(nilaiLama?: KategoriMenu): KategoriMenu {
    for (let i: number = 0; i < kategoriMenu.length; i++) {
        console.log(`${i + 1}. ${kategoriMenu[i]}`);
    }
    const pilihanLama: number | undefined = nilaiLama === undefined
        ? undefined : kategoriMenu.indexOf(nilaiLama) + 1;

    // Memeriksa hasil akses array agar aman saat noUncheckedIndexedAccess aktif.
    while (true) {
        const pilihan: number = inputAngka('Kategori (1-3): ', 1, pilihanLama, 3);
        const kategori: KategoriMenu | undefined = kategoriMenu[pilihan - 1];
        if (kategori !== undefined) {
            return kategori;
        }
        console.log('Kategori tidak tersedia. Silakan pilih kembali.');
    }
}

// Memastikan konfirmasi hanya menerima Y atau N, tanpa membedakan kapital.
function konfirmasi(pesan: string): boolean {
    while (true) {
        const jawaban: string = readlineSync.question(pesan).trim().toUpperCase();
        if (jawaban !== 'Y' && jawaban !== 'N') {
            console.log('Jawab Y atau N.');
        } else {
            return jawaban === 'Y';
        }
    }
}

// Memformat rupiah dan mengembalikan hasil hitung nilai persediaan.
function rupiah(nilai: number): string {
    return `Rp ${nilai.toLocaleString('id-ID', { maximumFractionDigits: 2 })}`;
}
function hitungNilaiPersediaan(harga: number, stok: number): number {
    return harga * stok;
}

// Menampilkan tabel serta menjumlahkan nilai persediaan melalui for...of.
function tampilkanMenu(data: Menu[]): void {
    if (data.length === 0) {
        console.log('Data menu kosong.');
        return;
    }
    console.table(data.map(menu => ({ ...menu, harga: rupiah(menu.harga) })));
    let totalNilai: number = 0;
    for (const menu of data) {
        totalNilai += hitungNilaiPersediaan(menu.harga, menu.stok);
    }
    console.log(`Jumlah data: ${data.length} | Nilai persediaan: ${rupiah(totalNilai)}`);
}

// Menampilkan seluruh properti satu menu dan nilai stoknya secara rinci.
function tampilkanDetail(menu: Menu): void {
    console.log(`\nID: ${menu.id}\nNama: ${menu.nama}\nKategori: ${menu.kategori}
Harga: ${rupiah(menu.harga)}\nStok: ${menu.stok}
Nilai stok: ${rupiah(hitungNilaiPersediaan(menu.harga, menu.stok))}`);
}

// Memusatkan pemilihan ID untuk Read, Update, Delete, dan transaksi.
function cariMenu(): Menu | undefined {
    if (daftarMenu.length === 0) {
        console.log('Data menu kosong.');
        return;
    }
    const id: number = inputAngka('ID menu (0 = kembali): ', 0);
    if (id === 0) return;
    const menu: Menu | undefined = daftarMenu.find(item => item.id === id);
    if (!menu) console.log('ID tidak ditemukan.');
    return menu;
}

// Memakai formulir yang sama pada Create dan Update; ID tidak diubah saat Update.
function isiDataMenu(id: number, lama?: Menu): Menu {
    return {
        id,
        nama: inputTeks('Nama menu: ', lama?.nama),
        kategori: pilihKategori(lama?.kategori),
        harga: inputAngka('Harga (minimal Rp1): ', 1, lama?.harga),
        stok: inputAngka('Stok (minimal 0): ', 0, lama?.stok)
    };
}

// CREATE: menolak ID duplikat, menyimpan data, dan memperbarui penghitung sesi.
function tambahMenu(): void {
    let id: number = inputAngka('ID menu baru: ', 1);
    while (daftarMenu.find(menu => menu.id === id)) {
        console.log('ID sudah digunakan. Masukkan ID lain.');
        id = inputAngka('ID menu baru: ', 1);
    }
    const menu: Menu = isiDataMenu(id);
    daftarMenu.push(menu);
    jumlahMenuDitambahkan += 1;
    console.log('Data berhasil ditambahkan.');
    tampilkanDetail(menu);
    console.log(`Ditambahkan pada sesi ini: ${jumlahMenuDitambahkan} | Total data: ${daftarMenu.length}`);
}

// READ: menampilkan semua data, kemudian menawarkan detail berdasarkan ID.
function bacaMenu(): void {
    tampilkanMenu(daftarMenu);
    if (daftarMenu.length === 0) return;
    const menu: Menu | undefined = cariMenu();
    if (menu) tampilkanDetail(menu);
}

// UPDATE: menampilkan nilai lama dan menyimpan perubahan setelah semua input valid.
function ubahMenu(): void {
    const menu: Menu | undefined = cariMenu();
    if (!menu) return;
    tampilkanDetail(menu);
    console.log('Tekan Enter pada kolom yang ingin dipertahankan.');
    Object.assign(menu, isiDataMenu(menu.id, menu));
    console.log('Data berhasil diperbarui.');
    tampilkanDetail(menu);
}

// DELETE: menampilkan target dan menghapusnya hanya setelah konfirmasi Y.
function hapusMenu(): void {
    const menu: Menu | undefined = cariMenu();
    if (!menu) return;
    tampilkanDetail(menu);
    if (konfirmasi('Hapus menu ini? (Y/N): ')) {
        daftarMenu.splice(daftarMenu.indexOf(menu), 1);
        console.log('Data berhasil dihapus.');
    } else {
        console.log('Penghapusan dibatalkan.');
    }
}

// SEARCH: menggabungkan kata kunci nama yang tidak peka kapital dengan filter kategori.
function cariBerdasarkanKataKunci(): void {
    if (daftarMenu.length === 0) {
        console.log('Data menu kosong.');
        return;
    }
    const kata: string = readlineSync.question('Kata kunci nama (Enter = semua): ').trim().toLowerCase();
    console.log('Filter: 0. Semua | 1. Makanan | 2. Minuman | 3. Camilan');
    const kategori: number = inputAngka('Pilih filter (0-3): ', 0, undefined, 3);
    const hasil: Menu[] = daftarMenu.filter(menu =>
        menu.nama.toLowerCase().includes(kata) &&
        (kategori === 0 || menu.kategori === kategoriMenu[kategori - 1]));
    console.log(`Jumlah hasil pencarian: ${hasil.length}`);
    if (hasil.length === 0) console.log('Tidak ada menu yang sesuai.');
    else tampilkanMenu(hasil);
}

// Mempertahankan aturan diskon UTS; jalur mahasiswa memakai nested if tiga tingkat.
function hitungDiskon(kategori: number, subtotal: number, jumlah: number, member: boolean): number {
    if (kategori === 1) {
        if (subtotal > 50000) {
            if (jumlah >= 3) {
                return 20;
            } else {
                return 15;
            }
        } else {
            return 5;
        }
    } else if (kategori === 2) {
        return member ? 20 : 10;
    } else {
        if (subtotal > 100000 && jumlah >= 5) return 5;
        return 0;
    }
}

// Melakukan transaksi memakai data terbaru dari array, termasuk menu hasil Create/Update.
function jalankanTransaksiUTS(): void {
    tampilkanMenu(daftarMenu);
    if (daftarMenu.length === 0) return;
    console.log('Pembeli: 1. Mahasiswa | 2. Dosen | 3. Umum');
    const kategori: number = inputAngka('Kategori pembeli (1-3): ', 1, undefined, 3);
    const menu: Menu | undefined = cariMenu();
    if (!menu) return;
    if (menu.stok <= 0) {
        console.log('Stok menu habis.');
        return;
    }
    const jumlah: number = inputAngka('Jumlah porsi: ', 1);
    if (jumlah > menu.stok) {
        console.log(`Stok tidak cukup. Stok tersedia: ${menu.stok}.`);
        return;
    }
    const subtotal: number = menu.harga * jumlah;
    if (!Number.isSafeInteger(subtotal)) {
        console.log('Nilai transaksi terlalu besar untuk dihitung secara akurat.');
        return;
    }
    // Pertanyaan member hanya muncul bagi dosen; diskon dibulatkan ke rupiah terdekat.
    const member: boolean = kategori === 2 && konfirmasi('Memiliki kartu member dosen? (Y/N): ');
    const diskonPersen: number = hitungDiskon(kategori, subtotal, jumlah, member);
    let nominalDiskon: number = subtotal;
    nominalDiskon /= 100;
    nominalDiskon *= diskonPersen;
    nominalDiskon = Math.round(nominalDiskon);

    // Memilih pembayaran dan biaya administrasi sesuai aturan pada kode awal.
    console.log('Pembayaran: 1. Tunai | 2. QRIS | 3. Transfer Bank');
    const metode: number = inputAngka('Metode pembayaran (1-3): ', 1, undefined, 3);
    const namaMetode: string[] = ['Tunai', 'QRIS', 'Transfer Bank'];
    const biayaAdmin: number = (metode - 1) * 1000;
    let totalBayar: number = subtotal;
    totalBayar -= nominalDiskon;
    totalBayar += biayaAdmin;
    if (!Number.isSafeInteger(totalBayar)) {
        console.log('Total pembayaran terlalu besar untuk dihitung secara akurat.');
        return;
    }

    // Menampilkan nota serta rata-rata pembayaran per porsi menggunakan operator /.
    console.log(`\n========== NOTA KASIR KANTIN ==========
Pesanan: ${menu.nama} x${jumlah}\nSubtotal: ${rupiah(subtotal)}
Diskon (${diskonPersen}%): ${rupiah(nominalDiskon)}\nMetode: ${namaMetode[metode - 1]}
Biaya admin: ${rupiah(biayaAdmin)}\nTOTAL BAYAR: ${rupiah(totalBayar)}
Rata-rata per porsi (termasuk admin): ${rupiah(totalBayar / jumlah)}`);

    // Pembayaran tunai yang kurang membatalkan transaksi tanpa mengurangi stok.
    if (metode === 1) {
        const uangBayar: number = inputAngka('Uang tunai: ', 0);
        if (uangBayar < totalBayar) {
            console.log('Pembayaran gagal: uang tunai kurang.');
            return;
        }
        console.log(`Kembalian: ${rupiah(uangBayar - totalBayar)}`);
    } else {
        console.log(`Pembayaran ${namaMetode[metode - 1]} berhasil (simulasi).`);
    }
    menu.stok -= jumlah;
    console.log(`Transaksi berhasil. Sisa stok: ${menu.stok}. Terima kasih.`);
}

// Mengulang menu utama; switch memiliki lebih dari tiga case, break, dan default.
function main(): void {
    let berjalan: boolean = true;
    while (berjalan) {
        console.log('\n=== KASIR KANTIN ===\n1. Tambah (Create)\n2. Lihat (Read)\n3. Ubah (Update)');
        console.log('4. Hapus (Delete)\n5. Cari (Search)\n6. Transaksi Kasir\n7. Keluar');
        const pilihan: string = readlineSync.question('Pilih menu (1-7): ').trim();
        switch (pilihan) {
            case '1': tambahMenu(); break;
            case '2': bacaMenu(); break;
            case '3': ubahMenu(); break;
            case '4': hapusMenu(); break;
            case '5': cariBerdasarkanKataKunci(); break;
            case '6': jalankanTransaksiUTS(); break;
            case '7': berjalan = false; console.log('Program selesai.'); break;
            default: console.log('Pilihan tidak valid. Masukkan angka 1 sampai 7.');
        }
    }
}

// Menjalankan aplikasi; data akan kembali ke seed ketika program dibuka ulang.
main();
