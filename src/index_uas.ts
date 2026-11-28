import * as readlineSync from 'readline-sync';

// Menentukan pilihan kategori yang boleh digunakan pada data menu.
type KategoriMenu = 'Makanan' | 'Minuman' | 'Camilan';

// Menentukan bentuk setiap objek menu yang disimpan di dalam array.
interface Menu {
    id: number;
    nama: string;
    kategori: KategoriMenu;
    harga: number;
    stok: number;
}

// Menyiapkan lima data awal sesuai rancangan aplikasi kasir kantin.
const daftarMenu: Menu[] = [
    { id: 1, nama: 'Nasi Goreng', kategori: 'Makanan', harga: 15000, stok: 15 },
    { id: 2, nama: 'Ayam Geprek', kategori: 'Makanan', harga: 12000, stok: 20 },
    { id: 3, nama: 'Es Teh Set', kategori: 'Minuman', harga: 10000, stok: 30 },
    { id: 4, nama: 'Bakso', kategori: 'Makanan', harga: 18000, stok: 12 },
    { id: 5, nama: 'Roti Bakar', kategori: 'Camilan', harga: 14000, stok: 10 }
];

// Menghitung jumlah data yang berhasil ditambahkan selama program berjalan.
let jumlahMenuDitambahkan: number = 0;

// Meminta teks dan mengulang pertanyaan sampai pengguna mengisi nilai yang tidak kosong.
function inputTeksTidakKosong(pesan: string): string {
    while (true) {
        const jawaban: string = readlineSync.question(pesan).trim();

        if (jawaban.length === 0) {
            console.log('Input tidak boleh kosong. Silakan masukkan kembali.');
        } else {
            return jawaban;
        }
    }
}

// Meminta bilangan bulat yang valid dan tidak lebih kecil dari batas minimum.
function inputAngkaValid(pesan: string, nilaiMinimum: number): number {
    while (true) {
        const teksInput: string = readlineSync.question(pesan).trim();
        const angkaInput: number = Number(teksInput);

        // Memeriksa input kosong, bukan angka, bukan bilangan bulat, atau di bawah batas minimum.
        if (
            teksInput.length === 0 ||
            !Number.isFinite(angkaInput) ||
            !Number.isInteger(angkaInput) ||
            angkaInput < nilaiMinimum
        ) {
            console.log(`Input harus berupa bilangan bulat dan minimal ${nilaiMinimum}.`);
        } else {
            return angkaInput;
        }
    }
}

// Memeriksa apakah ID telah digunakan oleh salah satu objek di dalam array.
function idSudahDigunakan(idDicari: number): boolean {
    // Menggunakan for...of untuk memeriksa setiap data menu tanpa membuat fitur Read.
    for (const menu of daftarMenu) {
        if (menu.id === idDicari) {
            return true;
        }
    }

    return false;
}

// Meminta kategori menu dan memastikan pilihan sesuai tiga kategori yang disediakan.
function pilihKategoriMenu(): KategoriMenu {
    while (true) {
        console.log('\nKategori Menu:');
        console.log('1. Makanan');
        console.log('2. Minuman');
        console.log('3. Camilan');

        const pilihanKategori: number = inputAngkaValid('Pilih kategori (1-3): ', 1);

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
function hitungNilaiPersediaan(harga: number, stok: number): number {
    return harga * stok;
}

// Menjalankan fitur Create: memvalidasi input, membentuk objek, lalu menyimpannya ke array.
function tambahMenu(): void {
    console.log('\n========== TAMBAH DATA MENU (CREATE) ==========');

    // Meminta ID baru dan mengulang input apabila ID sudah digunakan.
    let idMenu: number = inputAngkaValid('Masukkan ID menu: ', 1);
    while (idSudahDigunakan(idMenu)) {
        console.log('ID sudah digunakan. Silakan masukkan ID yang berbeda.');
        idMenu = inputAngkaValid('Masukkan ID menu baru: ', 1);
    }

    // Meminta seluruh properti menu dengan validasi dasar.
    const namaMenu: string = inputTeksTidakKosong('Masukkan nama menu: ');
    const kategoriMenu: KategoriMenu = pilihKategoriMenu();
    const hargaMenu: number = inputAngkaValid('Masukkan harga menu (minimal Rp1): ', 1);
    const stokMenu: number = inputAngkaValid('Masukkan stok awal (minimal 0): ', 0);

    // Pemeriksaan akhir memastikan properti wajib tetap valid sebelum objek disimpan.
    if (namaMenu.trim().length > 0 && hargaMenu > 0 && stokMenu >= 0) {
        const menuBaru: Menu = {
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
        const nilaiPersediaan: number = hitungNilaiPersediaan(hargaMenu, stokMenu);

        console.log('\nData menu berhasil ditambahkan!');

        // Menyiapkan ringkasan konfirmasi data yang baru dibuat.
        const ringkasanMenu: string[] = [
            `ID             : ${menuBaru.id}`,
            `Nama Menu      : ${menuBaru.nama}`,
            `Kategori       : ${menuBaru.kategori}`,
            `Harga          : Rp ${menuBaru.harga.toLocaleString('id-ID')}`,
            `Stok Awal      : ${menuBaru.stok}`,
            `Nilai Stok     : Rp ${nilaiPersediaan.toLocaleString('id-ID')}`
        ];

        // Menggunakan for untuk menampilkan ringkasan data yang baru saja ditambahkan.
        for (let indeks: number = 0; indeks < ringkasanMenu.length; indeks++) {
            console.log(ringkasanMenu[indeks]);
        }

        console.log(`Jumlah menu yang ditambahkan pada sesi ini: ${jumlahMenuDitambahkan}`);
        console.log(`Total data menu dalam array saat ini: ${daftarMenu.length}`);
    } else {
        // Pengaman tambahan apabila ada nilai yang tidak sesuai sebelum proses push.
        console.log('Data belum dapat disimpan. Periksa kembali nama, harga, dan stok menu.');
    }
}
