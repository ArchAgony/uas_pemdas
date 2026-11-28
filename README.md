# KantinKu – Aplikasi Kasir Kantin Berbasis Console

KantinKu adalah aplikasi kasir kantin sederhana berbasis terminal yang dikembangkan menggunakan **TypeScript** untuk proyek tim Ujian Akhir Semester (UAS) mata kuliah Pemrograman Dasar, Program Studi Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya.

Aplikasi ini dikembangkan dari program kasir UTS dan ditujukan untuk mengelola data menu kantin serta proses transaksi. Pengembangan dilakukan secara bertahap sesuai progress UAS.

> **Status pengembangan:** versi saat ini mencakup kerangka menu utama, data awal menu, fitur **Create**, dan simulasi transaksi dari program UTS. Fitur Read, Update, Delete, dan Search masih berada dalam tahap perencanaan/pengembangan dan belum dinyatakan selesai.

## Fitur

### Fitur yang sudah tersedia

- **Menu utama interaktif** yang terus ditampilkan sampai pengguna memilih keluar.
- **Data awal menu (seed data)** sebanyak lima menu: Nasi Goreng, Ayam Geprek, Es Teh Set, Bakso, dan Roti Bakar.
- **Create menu**, yaitu menambahkan menu baru ke dalam array.
- **Pembuatan ID unik** dengan memeriksa apakah ID sudah digunakan.
- **Validasi input**, meliputi nama yang tidak boleh kosong, angka yang harus valid dan berupa bilangan bulat, harga minimal Rp1, serta stok minimal 0.
- **Pemilihan kategori menu**, yaitu Makanan, Minuman, atau Camilan.
- **Simulasi transaksi dari program UTS**, meliputi kategori pembeli, perhitungan diskon, metode pembayaran, biaya administrasi, dan kembalian untuk pembayaran tunai.

### Fitur yang direncanakan

Fitur berikut akan ditambahkan secara bertahap mengikuti jadwal progress proyek:

- **Read:** menampilkan seluruh menu dan detail menu berdasarkan ID.
- **Update:** mengubah data menu berdasarkan ID dengan tetap memvalidasi input; kolom yang tidak ingin diubah dapat dilewati.
- **Delete:** menghapus menu berdasarkan ID setelah konfirmasi Y/N.
- **Search:** mencari menu menggunakan kata kunci yang tidak membedakan huruf besar/kecil serta filter tambahan, seperti kategori.

## Teknologi yang Digunakan

- **TypeScript** – bahasa pemrograman utama.
- **Node.js** – lingkungan untuk menjalankan program.
- **readline-sync** – menerima input pengguna melalui terminal.
- **Array dan interface** – menyimpan data menu beserta propertinya.

## Struktur Data Menu

Setiap data menu menggunakan struktur `Menu` dengan properti berikut:

| Properti | Tipe | Keterangan |
|---|---|---|
| `id` | `number` | Identitas unik menu |
| `nama` | `string` | Nama makanan atau minuman |
| `kategori` | `KategoriMenu` | Makanan, Minuman, atau Camilan |
| `harga` | `number` | Harga satuan menu |
| `stok` | `number` | Jumlah stok menu |

Data menu disimpan pada array `daftarMenu`. Pada versi saat ini, penyimpanan masih menggunakan memori selama program berjalan. **Data yang ditambahkan tidak tersimpan secara permanen** dan akan kembali ke data awal ketika program dijalankan ulang.

## Persyaratan

Pastikan perangkat sudah memiliki:

- Node.js dan npm.
- Git (untuk mengambil repository dan berkontribusi melalui GitHub).

## Instalasi dan Cara Menjalankan

1. Clone repository:

   ```bash
   git clone <URL_REPOSITORY>
   ```

2. Masuk ke folder proyek:

   ```bash
   cd KantinKu
   ```

3. Jika dependency belum tercantum di `package.json`, pasang dependency yang diperlukan:

   ```bash
   npm install readline-sync
   npm install --save-dev typescript ts-node @types/node
   ```

   Untuk instalasi berikutnya, setelah dependency tercatat di `package.json`, cukup jalankan:

   ```bash
   npm install
   ```

4. Pastikan file program utama berada di `src/index.ts`.

5. Jalankan aplikasi:

   ```bash
   npx ts-node src/index.ts
   ```

## Gambaran Menu Saat Ini

Menu utama pada versi saat ini menyediakan pilihan:

| Pilihan | Keterangan | Status |
|---|---|---|
| 1 | Tambah Menu (Create) | Tersedia |
| 2 | Transaksi Kasir | Tersedia sebagai simulasi dari program UTS |
| 3 | Keluar | Tersedia |

Susunan menu akan dikembangkan ketika fitur Read, Update, Delete, dan Search mulai diintegrasikan.

## Rencana Pengembangan

| Tahap | Target | Status |
|---|---|---|
| Progress 1 | Setup repository, proposal, dan pembagian tugas | Sesuaikan dengan progres tim |
| Progress 2 | Flowchart, struktur data, fungsi, materi dasar, dan kerangka menu | Fondasi program tersedia; dokumentasi perlu disesuaikan dengan hasil tim |
| Progress 3 | Implementasi Create dan validasi input | Dikerjakan |
| Progress 4 | Implementasi Read | Belum dikerjakan |
| Progress 5 | Implementasi Update dan Delete | Belum dikerjakan |
| Progress 6 | Implementasi Search dan integrasi materi | Belum dikerjakan |
| Progress 7 | Pengujian, finalisasi kode, laporan, dan dokumentasi | Belum dikerjakan |

> Perbarui tabel status ini setiap kali ada fitur yang selesai dan sudah diuji. Jangan menandai fitur sebagai selesai sebelum implementasinya tersedia pada branch utama (`main`).

## Kontribusi Anggota Tim

Isi tabel berikut sesuai identitas dan kontribusi masing-masing anggota. Tambahkan baris bila diperlukan.

| Nama | NIM | Akun GitHub | Bagian yang Dikerjakan | Pull Request |
|---|---|---|---|---|
| Dava Ari A. | 263140707111064 | @ArchAgony | Search dan Kode Dasar | Tautan PR |
| Ghilbran Ghazali | 263140707111063 | @ghilbran01-lgtm | Create dan Read | Tautan PR |
| Mochammad Zandra N. | 263140707111070 | @zdra7983-creator | Update dan Delete | Tautan PR |

## Alur Kolaborasi Git

Repository dikerjakan bersama menggunakan branch agar perubahan setiap anggota dapat ditinjau sebelum digabungkan.

- `main` – branch utama yang dijaga agar selalu berisi versi program yang dapat dijalankan.
- `develop` – branch integrasi untuk menggabungkan pekerjaan fitur.
- `feature/<nama-fitur>` – branch untuk mengerjakan satu fitur, misalnya `feature/create-data`.

Setiap anggota menggunakan akun GitHub masing-masing, membuat commit yang bermakna, dan mengajukan Pull Request ke `develop` untuk ditinjau anggota tim lain. Setelah tahap progress selesai, perubahan yang telah diperiksa diintegrasikan ke `main`.

Contoh format pesan commit:

```text
feat: tambah fitur create menu
fix: perbaiki validasi harga
docs: perbarui README
```

## Catatan Pengembangan

- Jaga agar kode pada `src/index.ts` dikelompokkan berdasarkan bagian, seperti tipe data, data awal, fungsi validasi, fungsi fitur, dan `main()`.
- Gunakan kembali fungsi validasi apabila sesuai agar kode tidak berulang.
- Pastikan komentar berbahasa Indonesia menjelaskan setiap blok kode penting.
- Perbarui README, tabel kontribusi, dan status fitur seiring perkembangan proyek.
- Pastikan setiap anggota memahami bagian kode yang dikerjakan agar dapat menjelaskannya saat presentasi dan demo.

---

**Proyek UAS Pemrograman Dasar – Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya**
