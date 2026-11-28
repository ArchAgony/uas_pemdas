import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function askQuestion(query: string): Promise<string> {
    return new Promise((resolve) => rl.question(query, resolve));
}

async function main() {
    console.log("=== SISTEM KASIR KANTIN KAMPUS ===");
    console.log("Kategori Pembeli:\n1. Mahasiswa\n2. Dosen\n3. Umum");
    const katInput = parseInt(await askQuestion("Pilih Kategori Pembeli (1-3): "));

    console.log("\nMenu Makanan:\n1. Nasi Goreng (Rp 15.000)\n2. Ayam Geprek (Rp 12.000)\n3. Es Teh Set (Rp 10.000)");
    const menuInput = parseInt(await askQuestion("Pilih Kode Menu (1-3): "));
    const jumlah = parseInt(await askQuestion("Masukkan Jumlah Porsi: "));

    let namaMenu = "";
    let hargaSatuan = 0;

    // Operator Switch-Case untuk Penentuan Menu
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
            namaMenu = "Menu Paket Hemat";
            hargaSatuan = 10000;
            break;
    }

    // Ekspresi & Operator Aritmatika
    const subtotal = hargaSatuan * jumlah;
    let diskonPersen = 0;

    // Nested IF (Pemeriksaan Berlapis) Berdasarkan NIM
    if (katInput === 1) { // Mahasiswa
        if (subtotal > 50000) {
            diskonPersen = 0.15; // 15%
        } else {
            diskonPersen = 0.05; // 5%
        }
    } else if (katInput === 2) { // Dosen
        const isMember = await askQuestion("Apakah memiliki Kartu Member Dosen? (y/n): ");
        if (isMember.toLowerCase() === 'y') {
            diskonPersen = 0.20; // 20%
        } else {
            diskonPersen = 0.10; // 10%
        }
    } else { // Umum
        if (subtotal > 100000) {
            diskonPersen = 0.05; // 5%
        } else {
            diskonPersen = 0.0;
        }
    }

    const nominalDiskon = subtotal * diskonPersen;
    const totalSetelahDiskon = subtotal - nominalDiskon;

    console.log("\nMetode Pembayaran:\n1. Tunai\n2. QRIS");
    const metodeInput = parseInt(await askQuestion("Pilih Metode Pembayaran (1-2): "));

    let biayaAdmin = 0;
    // Switch-Case Metode Pembayaran
    switch (metodeInput) {
        case 1:
            biayaAdmin = 0;
            break;
        case 2:
            biayaAdmin = 1000; // Biaya layanan QRIS
            break;
        default:
            biayaAdmin = 0;
            break;
    }

    const totalBayar = totalSetelahDiskon + biayaAdmin;

    // Output Nota
    console.log("\n==================================");
    console.log("         NOTA KASIR KANTIN        ");
    console.log("==================================");
    console.log(`Pesanan          : ${namaMenu} x${jumlah}`);
    console.log(`Subtotal         : Rp ${subtotal.toLocaleString('id-ID')}`);
    console.log(`Diskon (${diskonPersen * 100}%)   : -Rp ${nominalDiskon.toLocaleString('id-ID')}`);
    console.log(`Biaya Admin      : Rp ${biayaAdmin.toLocaleString('id-ID')}`);
    console.log("----------------------------------");
    console.log(`TOTAL BAYAR      : Rp ${totalBayar.toLocaleString('id-ID')}`);
    console.log("==================================");

    if (metodeInput === 1) {
        const uangBayar = parseFloat(await askQuestion("Masukkan Uang Tunai: "));
        if (uangBayar >= totalBayar) {
            console.log(`Kembalian        : Rp ${(uangBayar - totalBayar).toLocaleString('id-ID')}`);
        } else {
            console.log("Peringatan       : Uang tunai kurang!");
        }
    } else {
        console.log("Status           : Pembayaran QRIS Berhasil.");
    }

    rl.close();
}

main();