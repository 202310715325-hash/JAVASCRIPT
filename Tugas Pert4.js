// ==========================================
// CLASS KENDARAAN (Base Class)
// ==========================================
class Kendaraan {
    constructor(id, nama, jenis, tarifPerHari) {
        this.id = id;
        this.nama = nama;
        this.jenis = jenis;
        this.tarifPerHari = tarifPerHari;
        this.tersedia = true;
    }

    getInfo() {
        return `${this.nama} (${this.jenis}) - Rp ${this.tarifPerHari.toLocaleString('id-ID')}/hari`;
    }
}

// ==========================================
// SUBCLASS KENDARAAN
// ==========================================
class Mobil extends Kendaraan {
    constructor(id, nama, tarifPerHari, jumlahPintu) {
        super(id, nama, 'Mobil', tarifPerHari);
        this.jumlahPintu = jumlahPintu;
    }

    getInfo() {
        return `${super.getInfo()} - ${this.jumlahPintu} pintu`;
    }
}

class Motor extends Kendaraan {
    constructor(id, nama, tarifPerHari, cc) {
        super(id, nama, 'Motor', tarifPerHari);
        this.cc = cc;
    }

    getInfo() {
        return `${super.getInfo()} - ${this.cc}cc`;
    }
}

class Bus extends Kendaraan {
    constructor(id, nama, tarifPerHari, kapasitas) {
        super(id, nama, 'Bus', tarifPerHari);
        this.kapasitas = kapasitas;
    }

    getInfo() {
        return `${super.getInfo()} - Kapasitas ${this.kapasitas} orang`;
    }
}

// ==========================================
// CLASS PELANGGAN
// ==========================================
class Pelanggan {
    constructor(nama, nomorTelepon) {
        this.nama = nama;
        this.nomorTelepon = nomorTelepon;
        this.kendaraanDisewa = null;
        this.tanggalSewa = null;
        this.lamaSewa = 0;
    }

    // Metode untuk mendapatkan info pelanggan
    getInfo() {
        let info = `Nama: ${this.nama} | Telp: ${this.nomorTelepon}`;
        if (this.kendaraanDisewa) {
            info += `\n   └─ Menyewa: ${this.kendaraanDisewa.getInfo()}`;
            info += `\n   └─ Lama Sewa: ${this.lamaSewa} hari`;
            info += `\n   └─ Total Biaya: Rp ${this.hitungTotalBiaya().toLocaleString('id-ID')}`;
        }
        return info;
    }

    // Metode untuk menghitung total biaya sewa
    hitungTotalBiaya() {
        if (!this.kendaraanDisewa) return 0;
        return this.kendaraanDisewa.tarifPerHari * this.lamaSewa;
    }

    // Metode untuk mengecek apakah sedang menyewa
    sedangMenyewa() {
        return this.kendaraanDisewa !== null;
    }
}

// ==========================================
// CLASS SISTEM MANAJEMEN TRANSPORTASI
// ==========================================
class SistemManajemenTransportasi {
    constructor() {
        this.daftarKendaraan = [];
        this.daftarPelanggan = [];
        this.riwayatTransaksi = [];
    }

    // Menambah kendaraan ke sistem
    tambahKendaraan(kendaraan) {
        this.daftarKendaraan.push(kendaraan);
        console.log(`✓ Kendaraan "${kendaraan.nama}" berhasil ditambahkan.`);
    }

    // Menambah pelanggan ke sistem
    tambahPelanggan(pelanggan) {
        this.daftarPelanggan.push(pelanggan);
        console.log(`✓ Pelanggan "${pelanggan.nama}" berhasil didaftarkan.`);
    }

    // Mencatat transaksi penyewaan kendaraan
    sewaKendaraan(pelanggan, kendaraan, lamaSewa) {
        // Validasi: cek apakah pelanggan sudah menyewa
        if (pelanggan.sedangMenyewa()) {
            console.log(`✗ Gagal: ${pelanggan.nama} masih menyewa kendaraan lain.`);
            return false;
        }

        // Validasi: cek ketersediaan kendaraan
        if (!kendaraan.tersedia) {
            console.log(`✗ Gagal: ${kendaraan.nama} tidak tersedia.`);
            return false;
        }

        // Proses penyewaan
        pelanggan.kendaraanDisewa = kendaraan;
        pelanggan.tanggalSewa = new Date();
        pelanggan.lamaSewa = lamaSewa;
        kendaraan.tersedia = false;

        // Catat transaksi
        const transaksi = {
            id: this.riwayatTransaksi.length + 1,
            pelanggan: pelanggan.nama,
            kendaraan: kendaraan.nama,
            tanggal: pelanggan.tanggalSewa,
            lamaSewa: lamaSewa,
            totalBiaya: pelanggan.hitungTotalBiaya(),
            status: 'AKTIF'
        };
        this.riwayatTransaksi.push(transaksi);

        console.log(`\n${'═'.repeat(50)}`);
        console.log(`   TRANSAKSI PENYEWAAN BERHASIL`);
        console.log(`${'═'.repeat(50)}`);
        console.log(`   ID Transaksi : #${transaksi.id}`);
        console.log(`   Pelanggan    : ${pelanggan.nama}`);
        console.log(`   Kendaraan    : ${kendaraan.nama}`);
        console.log(`   Lama Sewa    : ${lamaSewa} hari`);
        console.log(`   Total Biaya  : Rp ${transaksi.totalBiaya.toLocaleString('id-ID')}`);
        console.log(`${'═'.repeat(50)}\n`);

        return true;
    }

    // Mengembalikan kendaraan
    kembalikanKendaraan(pelanggan) {
        if (!pelanggan.sedangMenyewa()) {
            console.log(`✗ ${pelanggan.nama} tidak sedang menyewa kendaraan.`);
            return false;
        }

        const kendaraan = pelanggan.kendaraanDisewa;
        kendaraan.tersedia = true;

        // Update status transaksi
        const transaksi = this.riwayatTransaksi.find(
            t => t.pelanggan === pelanggan.nama && t.status === 'AKTIF'
        );
        if (transaksi) {
            transaksi.status = 'SELESAI';
        }

        console.log(`✓ ${pelanggan.nama} telah mengembalikan ${kendaraan.nama}.`);

        // Reset data sewa pelanggan
        pelanggan.kendaraanDisewa = null;
        pelanggan.tanggalSewa = null;
        pelanggan.lamaSewa = 0;

        return true;
    }

    // Menampilkan daftar pelanggan yang sedang menyewa
    tampilkanPelangganAktif() {
        const pelangganAktif = this.daftarPelanggan.filter(p => p.sedangMenyewa());

        console.log(`\n${'═'.repeat(60)}`);
        console.log(`   DAFTAR PELANGGAN YANG SEDANG MENYEWA KENDARAAN`);
        console.log(`${'═'.repeat(60)}`);

        if (pelangganAktif.length === 0) {
            console.log(`   Tidak ada pelanggan yang sedang menyewa.`);
        } else {
            console.log(`   Total: ${pelangganAktif.length} pelanggan aktif\n`);
            pelangganAktif.forEach((pelanggan, index) => {
                console.log(`   ${index + 1}. ${pelanggan.getInfo()}`);
                console.log('');
            });
        }
        console.log(`${'═'.repeat(60)}\n`);

        return pelangganAktif;
    }

    // Menampilkan semua kendaraan
    tampilkanSemuaKendaraan() {
        console.log(`\n${'═'.repeat(60)}`);
        console.log(`   DAFTAR KENDARAAN`);
        console.log(`${'═'.repeat(60)}`);
        
        this.daftarKendaraan.forEach((kendaraan, index) => {
            const status = kendaraan.tersedia ? '🟢 Tersedia' : '🔴 Disewa';
            console.log(`   ${index + 1}. ${kendaraan.getInfo()}`);
            console.log(`      Status: ${status}`);
        });
        
        console.log(`${'═'.repeat(60)}\n`);
    }

    // Menampilkan riwayat transaksi
    tampilkanRiwayatTransaksi() {
        console.log(`\n${'═'.repeat(70)}`);
        console.log(`   RIWAYAT TRANSAKSI`);
        console.log(`${'═'.repeat(70)}`);

        if (this.riwayatTransaksi.length === 0) {
            console.log(`   Belum ada transaksi.`);
        } else {
            this.riwayatTransaksi.forEach(t => {
                const statusIcon = t.status === 'AKTIF' ? '🔵' : '✅';
                console.log(`   ${statusIcon} #${t.id} | ${t.pelanggan} | ${t.kendaraan} | ${t.lamaSewa} hari | Rp ${t.totalBiaya.toLocaleString('id-ID')} | ${t.status}`);
            });
        }
        console.log(`${'═'.repeat(70)}\n`);
    }
}

// ==========================================
// DEMO PENGGUNAAN SISTEM
// ==========================================
console.log('\n🚗 SISTEM MANAJEMEN TRANSPORTASI - RENTAL KENDARAAN 🚗\n');

// Inisialisasi sistem
const sistem = new SistemManajemenTransportasi();

// Tambah kendaraan
console.log('--- Menambahkan Kendaraan ---');
const mobil1 = new Mobil('M001', 'Toyota Avanza', 350000, 4);
const mobil2 = new Mobil('M002', 'Honda Jazz', 400000, 4);
const motor1 = new Motor('MT001', 'Honda Vario', 75000, 125);
const motor2 = new Motor('MT002', 'Yamaha NMAX', 100000, 155);
const bus1 = new Bus('B001', 'Mercedes Travego', 2500000, 50);

sistem.tambahKendaraan(mobil1);
sistem.tambahKendaraan(mobil2);
sistem.tambahKendaraan(motor1);
sistem.tambahKendaraan(motor2);
sistem.tambahKendaraan(bus1);

// Tambah pelanggan
console.log('\n--- Mendaftarkan Pelanggan ---');
const pelanggan1 = new Pelanggan('Budi Santoso', '081234567890');
const pelanggan2 = new Pelanggan('Ani Wijaya', '082345678901');
const pelanggan3 = new Pelanggan('Candra Pratama', '083456789012');
const pelanggan4 = new Pelanggan('Dewi Lestari', '084567890123');

sistem.tambahPelanggan(pelanggan1);
sistem.tambahPelanggan(pelanggan2);
sistem.tambahPelanggan(pelanggan3);
sistem.tambahPelanggan(pelanggan4);

// Tampilkan semua kendaraan
sistem.tampilkanSemuaKendaraan();

// Proses penyewaan
console.log('--- Proses Penyewaan ---');
sistem.sewaKendaraan(pelanggan1, mobil1, 3);
sistem.sewaKendaraan(pelanggan2, motor1, 2);
sistem.sewaKendaraan(pelanggan3, bus1, 1);

// Coba sewa kendaraan yang sudah disewa
sistem.sewaKendaraan(pelanggan4, mobil1, 2);

// Tampilkan pelanggan aktif
sistem.tampilkanPelangganAktif();

// Tampilkan status kendaraan setelah penyewaan
sistem.tampilkanSemuaKendaraan();

// Proses pengembalian
console.log('--- Proses Pengembalian ---');
sistem.kembalikanKendaraan(pelanggan2);

// Tampilkan pelanggan aktif setelah pengembalian
sistem.tampilkanPelangganAktif();

// Tampilkan riwayat transaksi
sistem.tampilkanRiwayatTransaksi();

// ==========================================
// WEB SERVER MENGGUNAKAN EXPRESS
// ==========================================
const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    // Data kendaraan untuk ditampilkan
    const vehicles = sistem.daftarKendaraan.map(kendaraan => ({
        id: kendaraan.id,
        name: kendaraan.nama,
        type: kendaraan.jenis,
        tarif: kendaraan.tarifPerHari,
        tersedia: kendaraan.tersedia,
        image: getVehicleImage(kendaraan.nama)
    }));

    const vehicleCards = vehicles.map(vehicle => `
        <div class="vehicle-card">
            <img src="${vehicle.image}" alt="${vehicle.name}" style="max-width: 200px; height: 150px; object-fit: cover;">
            <h3>${vehicle.name}</h3>
            <p><strong>Tipe:</strong> ${vehicle.type}</p>
            <p><strong>Tarif:</strong> Rp ${vehicle.tarif.toLocaleString('id-ID')}/hari</p>
            <p><strong>Status:</strong> <span style="color: ${vehicle.tersedia ? 'green' : 'red'};">${vehicle.tersedia ? 'Tersedia' : 'Disewa'}</span></p>
        </div>
    `).join('');

    res.send(`
        <!DOCTYPE html>
        <html lang="id">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Sistem Manajemen Transportasi</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background-color: #f5f5f5;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    padding: 20px;
                    border-radius: 10px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                h1 {
                    text-align: center;
                    color: #333;
                    margin-bottom: 30px;
                }
                .vehicle-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }
                .vehicle-card {
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    padding: 15px;
                    background: white;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                    transition: transform 0.2s;
                }
                .vehicle-card:hover {
                    transform: translateY(-5px);
                }
                .vehicle-card img {
                    width: 100%;
                    border-radius: 5px;
                    margin-bottom: 10px;
                }
                .vehicle-card h3 {
                    margin: 10px 0;
                    color: #2c3e50;
                }
                .vehicle-card p {
                    margin: 5px 0;
                    color: #555;
                }
                .status {
                    font-weight: bold;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🚗 Sistem Manajemen Transportasi - Rental Kendaraan</h1>
                <p>Selamat datang di sistem rental kendaraan kami. Berikut adalah daftar kendaraan yang tersedia:</p>
                <div class="vehicle-grid">
                    ${vehicleCards}
                </div>
            </div>
        </body>
        </html>
    `);
});

// Fungsi untuk mendapatkan gambar kendaraan (placeholder)
function getVehicleImage(vehicleName) {
    const images = {
        'Toyota Avanza': 'https://images.unsplash.com/photo-1549399735-cef2e2c3f638?w=400&h=300&fit=crop',
        'Honda Jazz': 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop',
        'Honda Vario': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        'Yamaha NMAX': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
        'Mercedes Travego': 'https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=400&h=300&fit=crop'
    };
    return images[vehicleName] || 'https://via.placeholder.com/400x300?text=Kendaraan';
}

// Jalankan server
app.listen(port, () => {
    console.log('🚀 Server web berjalan di http://localhost:' + port);
    console.log('Buka browser dan akses URL di atas untuk melihat aplikasi dengan gambar!');
});
