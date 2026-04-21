// controller.mjs
import users from "./data.mjs";

// Menampilkan semua data
const index = () => {
  console.log("===== DAFTAR USERS =====");
  users.map((user, i) => {
    console.log(`${i + 1}. Nama   : ${user.nama}`);
    console.log(`   Umur   : ${user.umur} tahun`);
    console.log(`   Alamat : ${user.alamat}`);
    console.log(`   Email  : ${user.email}`);
    console.log("------------------------");
  });
  console.log(`Total data: ${users.length}`);
};

// Menambahkan data baru
const store = (user) => {
  users.push(user);
  console.log(`✅ Data "${user.nama}" berhasil ditambahkan!`);
};

// Menghapus data berdasarkan nama
const destroy = (nama) => {
  const index = users.findIndex((user) => user.nama === nama);
  if (index !== -1) {
    const deleted = users.splice(index, 1);
    console.log(`🗑️  Data "${deleted[0].nama}" berhasil dihapus!`);
  } else {
    console.log(`❌ Data dengan nama "${nama}" tidak ditemukan.`);
  }
};

export { index, store, destroy };