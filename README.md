# MoneyMate

Aplikasi web pengelolaan keuangan mahasiswa — catat transaksi, atur budget sendiri per kategori, pantau target tabungan, dan lihat semuanya lewat grafik. Dibuat untuk tugas SBM Snapshot, Administrasi Bisnis Unpad.

## Fitur

- **Onboarding cepat** — input pemasukan bulanan sekali di awal, bisa di-reset kapan saja
- **Custom budget allocation** — atur sendiri persentase tiap kategori pakai slider (kos, makan, transport, kuliah, hiburan, lainnya), total harus 100%
- **Catat transaksi** — pemasukan & pengeluaran dengan kategori dan catatan
- **Target nabung (goal saving)** — buat target, tambah tabungan bertahap, lihat progres
- **Grafik & chart** — donut chart pengeluaran per kategori, bar chart tren pemasukan vs pengeluaran 6 bulan terakhir
- **Tema pastel** — pink, biru, dan ungu muda
- **Data tersimpan otomatis** di browser (localStorage) — tidak hilang saat refresh

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Build untuk produksi

```bash
npm run build
```

## Deploy gratis ke Vercel

1. Push folder ini ke repository GitHub (disarankan pakai GitHub Desktop supaya struktur folder ikut utuh)
2. Buka vercel.com, login dengan akun GitHub
3. Add New -> Project, pilih repo MoneyMate
4. Biarkan default, klik Deploy
5. Setelah deploy, cek Settings -> Deployment Protection -> matikan "Require Log In" supaya link bisa diakses publik tanpa login

## Struktur project

```
src/
  components/
    Sidebar.jsx          -> navigasi (Ringkasan, Transaksi, Target nabung, Grafik, Pengaturan)
    Dashboard.jsx         -> ringkasan & progress budget
    Transactions.jsx      -> input & riwayat transaksi
    Goals.jsx              -> target tabungan
    Charts.jsx              -> donut chart & bar chart (recharts)
    BudgetSettings.jsx     -> slider atur persentase + reset pemasukan
    Onboarding.jsx          -> layar pertama isi pemasukan bulanan
  lib/
    finance.js              -> logic kategori, custom budget %, helper chart data, format Rupiah
    useLocalStorage.js      -> hook penyimpanan data di browser
  App.jsx                   -> routing antar halaman & state utama
  App.css                   -> semua styling (tema pastel pink/biru/ungu)
  index.css                 -> design tokens & reset dasar
```

## Catatan pengembangan lanjutan

Data tersimpan di localStorage browser (per perangkat, tidak sinkron antar device). Untuk versi lebih lengkap, bisa ditambahkan backend (Supabase/Firebase) agar data tersimpan di cloud dan bisa diakses dari HP & laptop sekaligus.
