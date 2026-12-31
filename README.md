# Latihan Remedial Imunologi

Aplikasi web statis untuk latihan soal **berbentuk kasus** persiapan remediasi Imunologi. Seluruh soal, pembahasan, gambar slide, dan fitur belajar ada di folder ini — tanpa server, tanpa database, tanpa build tool. Cukup unggah ke GitHub Pages (atau hosting statis lain) lalu bagikan tautannya.

**Tautan aktif:** https://alfanarugm.github.io/imunologi-remed/ · **Repositori:** https://github.com/alfanarugm/imunologi-remed

Disusun dari materi kuliah Imunologi 2026 (Bab 01–06 dan 08–11). Gaya tampilan dan alur belajar mengikuti aplikasi latihan Biologi Manusia, dengan data soal, pembahasan, dan gambar yang baru.

![Tampilan menu](assets/preview-menu.webp)

## Komposisi soal: 40 layar, 50 butir bernilai

| Nomor | Bentuk | Jumlah | Keterangan |
|---|---|---|---|
| 1–25 | Pilihan ganda (5 opsi) | 25 butir | Pembahasan untuk setiap opsi, konsep inti, alur, tips, dan gambar slide pada sebagian soal. |
| 26–30 | Isian singkat | 5 butir | Dinilai otomatis dari kelompok kata kunci; tersedia jawaban model. |
| 31–45 | Menjodohkan | 5 set × 3 pasang = 15 butir | Tiap set punya 5 pilihan (3 jawaban + 2 pengecoh) dan pembahasan per pasangan. |
| 46–50 | Esai kasus | 5 butir | Kata kunci wajib, jawaban model, dan rubrik penilaian 6 poin. |

Total: **25 + 5 + 15 + 5 = 50 butir** dalam **40 layar** (25 layar PG + 5 isian + 5 set menjodohkan + 5 esai).

> Catatan komposisi: permintaan menyebut 50 soal dengan 25 PG, 5 isian, 5 menjodohkan, dan 5 esai. Bila menjodohkan dihitung per set, jumlahnya hanya 40. Karena itu setiap set menjodohkan berisi **3 pasang** yang dinilai masing-masing 1 butir, sehingga totalnya tepat 50 butir. Semua hitungan di aplikasi (jumlah butir, progress, format di menu) dihitung otomatis dari `questions.js`, jadi komposisi bisa diubah tanpa menyentuh `app.js`.

![Contoh pembahasan soal](assets/preview-quiz.webp)

## Fitur

- **Identitas sederhana** — isi nama dan email saat pertama membuka; dapat diubah kapan saja lewat chip nama di kanan atas.
- **Mode belajar** — pembahasan muncul segera setelah menjawab (PG, isian, menjodohkan) atau setelah menekan *Periksa jawaban* (isian, esai, menjodohkan). PG dan menjodohkan langsung dinilai; isian/esai memakai kata kunci.
- **Lanjutkan belajar** — progres tersimpan otomatis per butir di browser (localStorage), termasuk saat halaman ditutup.
- **Ulangi yang salah** — hanya mengerjakan butir yang masih salah.
- **Soal yang ditandai** — tandai soal untuk dikerjakan ulang nanti.
- **Simulasi ujian** — 40 layar (50 butir) diacak, waktu 60 menit, jawaban bisa diubah, pembahasan baru muncul setelah dikumpulkan.
- **Latihan per topik** — 10 topik: Dasar & organ imun, Imun bawaan & inflamasi, Perkembangan limfosit, Presentasi antigen, Aktivasi sel T, Sel B & antibodi, Imun mukosa, Patogen intraseluler, Patogen ekstraseluler, Diagnosis/vaksin/terapi.
- **Daftar nomor** — peta 40 layar dengan status benar / perlu diulang / sudah dijawab / sedang dikerjakan.
- **Hasil lengkap** — nilai total, rincian hasil per topik, riwayat 30 sesi terakhir, dan tombol latih ulang butir yang salah.
- **Tema terang/gelap** + mengikuti preferensi sistem bila belum dipilih.
- **Gambar slide** dapat diketuk untuk diperbesar, lengkap dengan caption dan sumber (file + halaman).
- **Keyboard** — `A`–`E` memilih opsi PG, `←`/`→` pindah soal.
- **Laporan opsional** — kirim ringkasan sesi ke Google Sheet dan/atau WhatsApp (lihat `PANDUAN.md`). Tanpa konfigurasi ini, tidak ada data yang dikirim ke mana pun.

## Isi folder

```text
imunologi-remed/
├─ index.html          # kerangka halaman + window.CONFIG
├─ styles.css          # seluruh gaya tampilan (tema terang/gelap, responsif)
├─ app.js              # logika aplikasi (mesin kuis, penilaian, navigasi, laporan)
├─ questions.js        # bank soal + data gambar (satu-satunya berkas yang perlu diedit untuk mengubah soal)
├─ assets/
│  ├─ figs/*.webp      # 25 gambar slide yang dipakai di pembahasan (±1,6 MB)
│  └─ preview-*.webp   # tangkapan layar untuk README ini
├─ apps-script.gs      # kode pelacak Google Sheet (opsional)
├─ PANDUAN.md          # petunjuk memasang pelacak Google Sheet & WhatsApp
└─ README.md
```

## Mencoba di komputer

Buka `index.html` langsung di browser (klik dua kali) sudah cukup. Bila ingin memakai alamat lokal:

```powershell
# jalankan dari folder imunologi-remed
python -m http.server 8000
# lalu buka http://localhost:8000
```

Tidak ada dependensi, tidak ada proses build. Koneksi internet hanya dipakai untuk memuat font Google Fonts (Plus Jakarta Sans); bila offline, tampilan memakai font sistem.

## Publikasi ke GitHub Pages

Situs ini sudah diterbitkan di **https://alfanarugm.github.io/imunologi-remed/** dari repositori https://github.com/alfanarugm/imunologi-remed (publik, branch `main`, folder root). Untuk memperbarui konten, cukup ubah berkas terkait lalu:

```powershell
git add .
git commit -m "Perbarui soal/UI"
git push
```

GitHub Pages akan memuat ulang dalam 1–2 menit.

### Jika ingin menerbitkan dari nol di akun lain

1. Buat repositori baru di GitHub, misalnya `imunologi-remed` (publik).
2. Dari folder ini, jalankan:

   ```powershell
   git init
   git add .
   git commit -m "Rilis awal: latihan remedial Imunologi"
   git branch -M main
   git remote add origin https://github.com/<username>/imunologi-remed.git
   git push -u origin main
   ```

3. Di GitHub: **Settings > Pages > Source: Deploy from a branch > Branch: `main` > `/ (root)` > Save**.
4. Tunggu 1–2 menit. Situs tersedia di `https://<username>.github.io/imunologi-remed/`.
5. Bagikan tautan tersebut; pengguna tidak perlu mengunduh apa pun.

Alternatif tanpa Git: unggah semua file lewat tombol **Add file > Upload files** di halaman repo (pastikan folder `assets/figs` ikut terunggah), lalu aktifkan Pages seperti langkah 3.

## Pengaturan laporan (opsional)

Di bagian atas `index.html`:

```js
window.CONFIG = {
  submitUrl: "https://script.google.com/macros/s/AKfycb.../exec", // URL Web App Google Apps Script (diakhiri /exec)
  waNumber: "6285155155269",     // nomor WhatsApp tujuan (dari 085155155269); kosongkan untuk menonaktifkan
  app: "imunologi-remed"
};
```

(Saat ini `submitUrl` sudah diisi URL lengkap deployment Apps Script; di atas disingkat.)

- **Google Sheet**: pasang `apps-script.gs` dari dalam Google Sheet (**Ekstensi > Apps Script**), deploy sebagai Web app, lalu tempel URL `/exec` ke `submitUrl`. Lembar **Log**, **Rekap**, dan **Ujian** dibuat otomatis.
- **WhatsApp**: `waNumber` sudah diisi `"6285155155269"`; tombol *Kirim laporan via WhatsApp* muncul di layar hasil dan membuka WhatsApp dengan pesan yang sudah terisi (baru terkirim bila pengguna menekan kirim).
- Detail langkah, isi kolom, dan pemecahan masalah ada di [`PANDUAN.md`](PANDUAN.md).

Tanpa keduanya, aplikasi berjalan sepenuhnya lokal dan tidak mengirim data ke mana pun.

## Cara penilaian

- **Pilihan ganda** — benar bila opsi yang dipilih cocok dengan kunci; 1 butir.
- **Menjodohkan** — setiap pasangan bernilai 1 butir (satu set bernilai 3 butir). Set dianggap benar penuh bila ketiga pasangan tepat.
- **Isian singkat** — jawaban dicocokkan (huruf kecil, tanda baca/spasi dinormalisasi) dengan beberapa kelompok kata kunci; butir benar bila jumlah kelompok yang muncul mencapai ambang `need`. Semua jawaban model yang disediakan lolos pemeriksaan.
- **Esai** — aturan sama dengan isian, ditambah kelompok kata kunci **wajib** (`must`). Bila kata kunci wajib tidak muncul, esai dianggap belum lengkap walaupun ambang tercapai. Karena itu esai **juga** disertai jawaban model dan rubrik 6 poin; di layar hasil dan pembahasan selalu diingatkan bahwa nilai esai otomatis hanyalah perkiraan dan mahasiswa sebaiknya menilai jawabannya sendiri dengan jujur.

Karena penilaian isian/esai memakai kata kunci, jawaban yang benar dengan istilah lain bisa terlewat, dan jawaban asal menyebut kata kunci bisa lolos. Fitur ini dirancang untuk latihan mandiri, bukan ujian resmi ber nilai tinggi.

## Mengubah bank soal

Semua data ada di `questions.js` dalam `window.IMUNO`:

- `topics` — daftar topik: `{ nama: { name, icon, chapter } }`; `icon` merujuk ikon di `app.js` (`layers`, `shield`, `pulse`, `grid`, `target`, `pen`, `droplet`, `flask`, `syringe`).
- `images` — `{ kunci: { src, cap, source } }`.
- `questions` — array soal dengan tipe:

| `type` | Field wajib | Field opsional (pembahasan) |
|---|---|---|
| `mc` | `id`, `no`, `topic`, `q`, `o` (5 opsi), `k` (indeks 0–4), `e` (5 pembahasan) | `c`, `a`, `h`, `i` |
| `short` | `id`, `no`, `topic`, `q`, `keys` (array kelompok kata kunci), `need`, `sample` | `placeholder`, `must`, `c`, `a`, `h`, `i` |
| `match` | `id`, `no`/`nos`, `topic`, `q`, `left` (3), `right` (5), `key`, `exp` | `c`, `h`, `i` |
| `essay` | `id`, `no`, `topic`, `q`, `keys`, `need`, `sample`, `rubrik` | `placeholder`, `must`, `c`, `a`, `h`, `i` |

Keterangan: `no` = nomor butir; untuk `match`, `nos` = tiga nomor butir yang dicakup; `c` = konsep inti; `a` = alur (string dipisah `→`); `h` = tips; `i` = kunci gambar di `images`.

Setelah mengubah `questions.js`:

1. Perbarui nomor butir (`no`/`nos`) agar berurutan 1 sampai total butir. UI menghitung sendiri total butir, layar, dan komposisi.
2. Bila menambah gambar, letakkan berkas `.webp` di `assets/figs/` dan daftarkan di `images` beserta caption dan sumber.
3. Buka halaman di browser untuk memeriksa. Untuk memeriksa cepat seluruh kunci isian/esai terhadap jawaban model, logika penilaian ada di fungsi `norm`, `hasKey`, dan `evalOpen` di `app.js`.

## Catatan dan sumber

- Soal dan pembahasan disusun dari materi kuliah Imunologi 2026 sebagai alat belajar mandiri, **bukan** soal resmi dosen atau ujian.
- Gambar slide diambil dari materi kuliah yang sama; setiap gambar mencantumkan caption, nama berkas PDF, dan nomor halaman. Hak cipta gambar tetap milik pembuat aslinya. Untuk penggunaan terbatas di lingkungan sendiri; bila hendak dipublikasikan lebih luas, periksa ulang izin penggunaan gambar atau ganti dengan gambar berlisensi terbuka.
- Materi PDF ringkasan per bab (12 PDF) dibuat terpisah dan tidak disertakan di repositori ini.
- Tidak ada pelacakan pihak ketiga, iklan, atau cookie. Satu-satunya data yang keluar dari browser adalah yang dikirim lewat Google Sheet/WhatsApp bila `CONFIG` diisi.

## Daftar periksa rilis

- [x] 50 butir (25 PG, 5 isian, 15 pasang menjodohkan, 5 esai), semuanya berbentuk kasus
- [x] Pembahasan tiap opsi PG, pembahasan tiap pasangan, jawaban model + rubrik esai
- [x] 25 gambar slide dengan caption + sumber (berkas dan halaman)
- [x] Mode belajar, ulangi salah, tanda, simulasi ujian 60 menit, latihan per topik, daftar nomor
- [x] Progres tersimpan di browser, riwayat sesi, tema terang/gelap, tampilan ponsel
- [x] Laporan aktif: `submitUrl` berisi deployment Apps Script dosen dan `waNumber` berisi nomor dosen; kosongkan bila tidak diinginkan
- [x] Diuji otomatis di Chrome (semua tipe soal, skor 50/50, simulasi ujian, multi-topik, mode gelap, ponsel 390 px)
