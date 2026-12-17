# CPNS Learning Tracker

Aplikasi web belajar pribadi untuk persiapan SKD dan SKB Pranata Komputer Ahli Pertama. Dibuat dengan HTML, CSS, dan JavaScript murni.

## Fitur
- Dashboard statistik belajar dan grafik aktivitas.
- Latihan bank soal bawaan untuk TWK, TIU, TKP, dan SKB teknis.
- Pembahasan jawaban dan pencatatan riwayat.
- Analisis akurasi per kategori dan topik untuk membantu menemukan kelemahan.
- Jadwal mingguan, checklist, dan kegiatan tambahan.
- Catatan belajar.
- Ekspor backup JSON, ekspor riwayat CSV, impor backup, dan impor bank soal JSON.
- Responsive untuk laptop dan ponsel.

## Menjalankan secara lokal
Buka `index.html` di browser modern. Tidak membutuhkan instalasi atau server backend.

## Hosting gratis dengan GitHub Pages
1. Buat repository baru di GitHub, misalnya `cpns-learning-tracker`.
2. Unggah seluruh isi folder proyek ini ke root repository (pastikan `index.html` ada di root).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses publikasi. URL biasanya berbentuk `https://USERNAME.github.io/cpns-learning-tracker/`.

Untuk repository akun pribadi bernama `USERNAME.github.io`, URL biasanya `https://USERNAME.github.io/`.

## Penyimpanan dan privasi
- Data disimpan di `localStorage` browser/perangkat yang digunakan.
- Data tidak otomatis tersinkronisasi antara laptop dan HP atau antar-browser.
- Ekspor backup JSON secara berkala dan impor di perangkat lain jika ingin memindahkan progres.
- Jangan menyimpan informasi pribadi sensitif. Situs GitHub Pages bersifat publik; aplikasi ini tidak memiliki login atau backend.
- Menghapus data browser dapat menghapus progres yang belum dicadangkan.

## Memperbarui bank soal
Pada menu **Backup & Data → Perbarui bank soal**, impor file JSON berupa array objek dengan format:

```json
[
  {
    "id": "SOAL-101",
    "category": "TIU",
    "topic": "Numerik - Persentase",
    "level": "Dasar",
    "question": "Contoh pertanyaan?",
    "options": ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D", "Pilihan E"],
    "answer": 2,
    "explanation": "Pembahasan jawaban."
  }
]
```

Kategori yang disarankan: `TWK`, `TIU`, `TKP`, `SKB`. `answer` adalah indeks pilihan benar/pilihan terbaik dimulai dari 0. Untuk latihan TKP, skor aplikasi ini menyederhanakan pilihan menjadi benar/salah; ini bukan sistem bobot resmi CAT BKN.

## Catatan akurasi
Bank soal bawaan merupakan soal latihan orisinal/contoh untuk belajar, bukan bocoran atau soal resmi BKN/BPS. Materi dan jadwal seleksi dapat berubah; selalu cocokkan dengan pengumuman resmi BKN dan BPS. Aplikasi tidak menghitung passing grade resmi atau memprediksi kelulusan.
