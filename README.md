# Sistem Jadwal Kuliah — React Native (Expo)

Tugas Praktikum Pemrograman Mobile — *Handling Lists & Data Rendering*

**Nama:** Muhammad Rizqy Ramadhan
**NPM:** 233510687
**Semester:** 6
**Program Studi:** Teknik Informatika
**Universitas:** Universitas Islam Riau

## Deskripsi

Aplikasi ini menampilkan jadwal kuliah menggunakan tiga teknik rendering list
di React Native, seluruhnya bersumber dari array statis (hardcode):

| Halaman | Teknik | File |
|---|---|---|
| Ringkasan Mata Kuliah | `.map()` | `src/screens/RingkasanScreen.js` |
| Daftar Pertemuan | `FlatList` | `src/screens/PertemuanScreen.js` |
| Jadwal per Hari | `SectionList` | `src/screens/JadwalScreen.js` |

Tema warna: **gold, hitam, putih** (lihat `src/theme/colors.js`).

## Struktur Proyek

```
JadwalKuliahApp/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── components/
    │   └── ProfileHeader.js      # Kartu profil mahasiswa
    ├── data/
    │   ├── mahasiswa.js          # Data profil mahasiswa
    │   ├── matkul.js             # Data statis mata kuliah (.map)
    │   ├── pertemuan.js          # Data statis pertemuan (FlatList)
    │   └── jadwal.js             # Data statis jadwal per hari (SectionList)
    ├── navigation/
    │   └── AppNavigator.js       # Bottom tab navigator
    ├── screens/
    │   ├── RingkasanScreen.js
    │   ├── PertemuanScreen.js
    │   └── JadwalScreen.js
    └── theme/
        └── colors.js             # Palet warna gold/hitam/putih
```

## Fitur Sesuai Ketentuan Tugas

**A. Halaman Ringkasan Mata Kuliah (`.map()`)**
- Menampilkan seluruh mata kuliah semester 6 (nama, kode, SKS, dosen).
- Setiap item memakai `key` unik (`mk.id`).

**B. Halaman Daftar Pertemuan (`FlatList`)**
- 13 item pertemuan dari seluruh mata kuliah.
- `keyExtractor` → key unik per item (`item.id`).
- `ItemSeparatorComponent` → garis pemisah antar item.
- `ListHeaderComponent` → judul halaman + toggle demo.
- `ListEmptyComponent` → tampilan saat data kosong (bisa dicoba lewat toggle
  "Tampilkan data" di halaman ini).

**C. Halaman Jadwal per Hari (`SectionList`)**
- Data dikelompokkan per hari (Senin–Jumat).
- Header seksi (nama hari) memakai latar hitam + aksen gold, berbeda dari
  gaya item biasa (kartu putih).

## Cara Menjalankan

1. Pastikan Node.js dan Expo CLI sudah terpasang.
2. Install dependency:
   ```
   npm install
   ```
3. Jalankan proyek:
   ```
   npx expo start
   ```
4. Scan QR code menggunakan aplikasi **Expo Go** di HP, atau tekan `a` untuk
   membuka di Android emulator.

## Catatan

- Semua data (mahasiswa, mata kuliah, pertemuan, jadwal) bersifat statis dan
  didefinisikan langsung di dalam folder `src/data/`. Silakan sesuaikan nama
  dosen/jadwal jika berbeda dengan KRS masing-masing.
- Navigasi menggunakan `@react-navigation/bottom-tabs` agar ketiga halaman
  mudah diakses dan dinilai.
