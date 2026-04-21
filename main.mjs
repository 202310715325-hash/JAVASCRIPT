// main.mjs
import { index, store, destroy } from "./controller.mjs";

const main = () => {
  // Tambah dua data baru
  store({ nama: 'Fajar Nugroho', umur: 25, alamat: 'Jl. Cempaka No. 11', email: 'fajar@email.com' });
  store({ nama: 'Laila Fitriani', umur: 23, alamat: 'Jl. Melati No. 12', email: 'laila@email.com' });

  // Tampilkan semua data
  index();

  // Hapus satu data
  destroy('Maya Sari');

  // Tampilkan data setelah dihapus
  console.log("\n===== DATA SETELAH DIHAPUS =====");
  index();
};

main();