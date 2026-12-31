# Panduan Laporan Latihan (Google Sheet & WhatsApp)

Dua fitur di bawah ini **opsional**. Tanpa keduanya, aplikasi tetap berjalan penuh secara offline: progres tersimpan di browser masing-masing pengguna dan tidak ada data yang dikirim ke mana pun.

Isi `window.CONFIG` di bagian atas `index.html`:

```js
window.CONFIG = {
  submitUrl: "",   // URL Web App Google Apps Script yang diakhiri /exec
  waNumber: "",    // nomor WhatsApp tujuan, contoh "6281234567890"
  app: "imunologi-remed"
};
```

Isi salah satu, keduanya, atau biarkan kosong.

---

## A. Pelacak Google Sheet (opsional)

Aplikasi mengirim tiga jenis kejadian ke Google Sheet:

| Kejadian | Kapan dikirim | Isi |
|---|---|---|
| `akses` | Saat pengguna pertama kali mengisi nama + email, atau membuka halaman berikutnya di sesi browser yang sama | Nama, email |
| `identitas` | Saat pengguna mengganti nama/email | Nama, email |
| `selesai` | Setiap kali satu sesi latihan atau simulasi ujian diselesaikan | Nama, email, mode, topik, jumlah benar, total, nilai, durasi, nomor/opsi jawaban, progres total |

Jika pengiriman gagal (offline), laporan masuk antrean di browser dan dikirim ulang saat aplikasi dibuka kembali ketika online.

### Cara memasang (sekali saja, gratis)

1. Buka https://sheets.new untuk membuat spreadsheet baru, beri nama misalnya "Rekap Imunologi".
2. Di spreadsheet, klik **Ekstensi > Apps Script**.
3. Hapus kode bawaan, tempel seluruh isi file `apps-script.gs`, lalu simpan (Ctrl+S).
4. Klik **Deploy > Deployment baru**, pilih jenis **Web app**:
   - Description: bebas, misalnya "Pelacak Imunologi".
   - Execute as: **Me**.
   - Who has access: **Anyone**.
5. Klik **Deploy**, lalu **Authorize access**. Pilih akun Google kamu, klik **Advanced > Go to project (unsafe) > Allow** (izin standar untuk skrip buatan sendiri).
6. Salin **Web app URL** yang berakhiran `/exec`.
7. Buka `index.html`, tempel URL tersebut ke `submitUrl`, simpan, lalu unggah ulang ke hosting.

> **Penting:** pasang skrip dari dalam Google Sheet lewat menu **Ekstensi > Apps Script**, bukan membuat proyek baru di script.google.com. Proyek mandiri tidak terhubung ke spreadsheet. Jika terpaksa memakai proyek mandiri, isi `SPREADSHEET_ID` di bagian atas `apps-script.gs` dengan ID spreadsheet (bagian di antara `/d/` dan `/edit` pada URL Google Sheet).

### Lembar yang dibuat otomatis

- **Log** — satu baris per kejadian.
  Kolom: Waktu, Nama, Email, Peristiwa, Mode, Topik, Benar, Total, Nilai (%), Durasi (detik), Detail.
- **Rekap** — satu baris per mahasiswa (nama + email).
  Kolom: Nama, Email, Akses pertama, Akses terakhir, Jumlah akses, Sesi selesai, Nilai terakhir (%), Nilai terbaik (%), Progres benar, Progres dikerjakan, Total soal, Status, Ujian terakhir (%), Ujian terbaik (%), Jumlah ujian, Waktu ujian terakhir.
  - Kolom G–H mencakup semua sesi (belajar, ulangi salah, dan ujian).
  - Kolom M–P khusus **Simulasi ujian**.
- **Ujian** — satu baris setiap kali pengguna menyelesaikan **Simulasi ujian** (50 butir, 60 menit).
  Kolom: Waktu, Nama, Email, Benar, Total, Nilai (%), Durasi (detik), Tidak dijawab, Jawaban (nomor:opsi). Untuk soal menjodohkan, detail berisi pasangan huruf yang dipilih; untuk esai/isian berisi `diisi`.

Catatan: `Benar`, `Total`, dan `Nilai` dihitung **per butir bernilai** (50 butir), bukan per layar. Soal menjodohkan tiap pasangnya bernilai 1 butir.

### Cek cepat laporan

Buka `URL_APPS_SCRIPT/exec` di browser. Harus muncul:

```json
{"ok":true,"msg":"Pelacak Imunologi aktif"}
```

Jika di layar hasil muncul "Laporan belum terkirim", tunggu sebentar lalu tekan **Kirim ulang**. Pengiriman bisa memakan waktu sampai sekitar 25 detik. Bila terus gagal, periksa izin deployment dan pastikan skrip terpasang dari dalam Google Sheet.

---

## B. Kirim laporan via WhatsApp (opsional, tanpa Google Sheet)

waNumber saat ini diisi `"6285155155269"` (dari nomor `085155155269`; angka 0 di depan diganti kode negara 62). Tombol **Kirim laporan via WhatsApp** muncul di layar hasil dan membuka WhatsApp dengan pesan laporan yang sudah terisi (nama, email, mode, waktu, hasil, progres, daftar nomor yang perlu diulang). Pengguna tinggal menekan kirim. Pesan **tidak** terkirim otomatis dan tidak ada data yang dikirim sebelum pengguna menekan tombol tersebut dan mengirim pesannya.

Kamu bisa memakai Google Sheet, WhatsApp, keduanya, atau tidak sama sekali.

---

## Batasan yang perlu diketahui

- Ini **bukan sistem login**. Pengguna mengetik nama dan emailnya sendiri (aplikasi hanya memeriksa format email), jadi nama/email palsu tetap mungkin terjadi. Untuk kelas kecil biasanya cukup; untuk ujian resmi tetap perlu pengawasan.
- Kemajuan belajar tersimpan di browser masing-masing perangkat (localStorage). Jika pengguna berganti perangkat atau menghapus data browser, progresnya mulai dari awal; laporan yang sudah terkirim tetap ada di Sheet.
- Nama, email, dan hasil latihan dikirim ke Google Sheet milik penyelenggara. Sampaikan hal ini kepada pengguna bila diperlukan. Jangan mengisi data pribadi sensitif di spreadsheet karena URL Web App dapat diakses siapa pun yang mengetahui alamatnya.
- Skrip Apps Script dan WhatsApp hanya mengirim data ringkas; jawaban esai panjang (teks lengkap) tidak dikirim ke Sheet, hanya status `diisi` dan skor.
