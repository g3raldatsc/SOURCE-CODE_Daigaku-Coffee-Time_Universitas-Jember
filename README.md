# L-FEWS: Sistem Peringatan Dini Banjir dan Tanah Longsor Provinsi Lampung Berbasis Ambang Curah Hujan

Tautan Dashboard : https://g3raldatsc.github.io/DASHBOARD_Daigaku-Coffee-Time_Universitas-Jember/

**Subtema:** Lingkungan (irisan Isu Lokal Provinsi Lampung)

**Kompetisi:** AI & Coding Dashboard Challenge, Festival & Expo Sains Data Nasional 2026

---

## 1. Permasalahan

Bencana hidrometeorologi mendominasi kejadian bencana di Indonesia. BNPB mencatat 2.236 kejadian hingga 29 Oktober 2026, dan 99,19 persen di antaranya hidrometeorologi. Di Lampung, hujan lebat berulang kali memicu banjir dan tanah longsor, misalnya banjir 6 sampai 7 Maret 2026 di Kota Bandar Lampung dan Lampung Selatan, serta hujan deras 14 April 2026 yang merendam 16 kecamatan di Kota Bandar Lampung dan menelan satu korban jiwa.

Peringatan yang kami temukan umumnya berupa imbauan kewaspadaan tanpa nilai curah hujan kritis untuk setiap kabupaten/kota, padahal kerawanan antarwilayah berbeda. Pengambil keputusan daerah membutuhkan angka ambang yang dapat dibandingkan langsung dengan prakiraan hujan.

## 2. Tujuan

1. Mengumpulkan dan mengintegrasikan catatan kejadian banjir dan tanah longsor dengan data curah hujan untuk 15 kabupaten/kota di Provinsi Lampung.
2. Menurunkan ambang curah hujan kritis untuk setiap kabupaten/kota.
3. Membandingkan ambang sederhana dengan model prediktif menggunakan validasi berbasis waktu.
4. Menyusun indeks risiko yang menggabungkan bahaya, keterpaparan, dan kerentanan sosial.
5. Membangun dashboard interaktif yang memuat peta risiko, simulator, dan peringatan dini berbasis prakiraan hujan 16 hari.

## 3. Ideasi

- **Dari hujan menjadi angka yang bisa dipakai.** Curah hujan diubah menjadi ambang tiga tingkat (Waspada, Siaga, Awas) per wilayah, sehingga prakiraan hujan dapat langsung dibandingkan dengan angka kritis.
- **Pengujian yang jujur.** Ambang diturunkan dari data 2010 sampai 2023 dan diuji pada 2024 sampai September 2026, dibandingkan dengan model yang lebih kompleks, dan seluruh keterbatasannya ditampilkan.
- **Risiko bukan hanya hujan.** Indeks risiko menggabungkan bahaya, keterpaparan penduduk, dan kerentanan sosial agar prioritas wilayah tidak hanya bergantung pada curah hujan.
- **Dashboard yang langsung bekerja.** Situs statis tanpa server yang menarik prakiraan hujan 16 hari langsung dari Open-Meteo, dilengkapi pola kejadian, simulator, dan kinerja uji.

## 4. Dataset yang Digunakan

| Data | Sumber | Periode | Jumlah |
|---|---|---|---|
| Kejadian bencana | Geoportal Data Bencana BNPB | 2010 - 2026 | 53.829 baris nasional, 821 baris Lampung (818 setelah deduplikasi), 415 hari kejadian banjir atau tanah longsor |
| Rekap kejadian per kabupaten | BNPB (Satu Data Bencana) | 2010 - 2024 | 510 baris nasional, 15 baris Lampung (untuk triangulasi) |
| Jumlah penduduk dan kepadatan | BPS Provinsi Lampung | Tabel 2026 | 15 kabupaten/kota |
| Persentase penduduk miskin | BPS Provinsi Lampung | Tabel 2026 | 15 kabupaten/kota |
| Curah hujan per jam (ERA5) | Open-Meteo Historical Weather API | 2010 - 2026 | 2.225.520 baris, 15 titik |
| Prakiraan curah hujan | Open-Meteo Forecast API | 16 hari ke depan | Dipanggil langsung oleh dashboard |
| Batas wilayah | OpenStreetMap | Akses 10 Desember 2026 | 15 kabupaten/kota |

Seluruh data bersifat publik, tidak memuat data pribadi, dan tidak ada data sintetik. Rincian tautan akses, periode, variabel, dan kegunaan setiap sumber ada pada [1_SUMBER_DATA](1_SUMBER_DATA.md).

---

## Panduan Membaca Repositori

### 1. Alur CRISP-DM

Proyek ini mengikuti kerangka **CRISP-DM**. Bacalah repositori secara berurutan dari **Notebook 1 sampai Notebook 7**:

| Notebook | Tahap CRISP-DM | Isi |
|---|---|---|
| `1_problem_understanding` | Business Understanding | Latar belakang, rumusan masalah, tujuan, ruang lingkup, dan uji kelayakan akses data |
| `2_data_collecting` | Data Understanding | Pengumpulan data BNPB, Open-Meteo, BPS, dan OpenStreetMap, serta triangulasi dengan rekap resmi |
| `3_data_preparation` | Data Preparation | Pembersihan, deduplikasi, pembentukan zona hujan, label hari kejadian, dan tabel analisis |
| `4_eda` | Data Understanding (eksplorasi) | Pola ruang dan waktu, hubungan hujan dengan kejadian, dan pemeriksaan kelengkapan pencatatan |
| `5_modeling` | Modeling | Ambang tiga tingkat, regresi logistik, dan gradient boosting dengan validasi berbasis waktu |
| `6_evaluation` | Evaluation | Pengujian pada data uji, kalibrasi ambang prakiraan, indeks risiko, insight, dan rekomendasi |
| `7_deployment` | Deployment | Penyiapan data kinerja uji dan simulator untuk dashboard |

Seluruh notebook memakai seed 42 dan jalur berkas relatif terhadap folder proyek, sehingga dapat dijalankan ulang dengan hasil yang sama.

### 2. Dataset mentah

Dataset mentah dapat diakses di Google Drive: https://drive.google.com/drive/folders/1csJ56H8qGpqcmWIDAtbA8HrF-ROQ5RKK?usp=drive_link

### 3. Dataset bersih

Dataset bersih hasil `3_data_preparation` dan tahap berikutnya sudah tersedia di repositori pada folder `Data/Bersih`. Keluaran `7_deployment` untuk dashboard ada pada folder `Data/Dashboard`.

### 4. Berkas dokumentasi data

| Berkas | Fungsi |
|---|---|
| [0_REGISTRI_DATA](0_REGISTRI_DATA.md) | Ringkasan dataset yang digunakan, beserta isi setiap folder pada Drive |
| [1_SUMBER_DATA](1_SUMBER_DATA.md) | Sumber data, periode, jumlah data, variabel utama dan kegunaannya, lengkap dengan tautan akses dan unduh (BNPB, BPS, Open-Meteo, OpenStreetMap) |

### 5. Mengakses dan menggunakan dashboard

Buka https://g3raldatsc.github.io/DASHBOARD_Daigaku-Coffee-Time_Universitas-Jember/ pada peramban modern. Dashboard tidak memerlukan akun atau izin khusus, tetapi memerlukan koneksi internet karena prakiraan hujan dimuat langsung dari Open-Meteo.

| Menu | Kegunaan |
|---|---|
| **Peringatan Dini** | Peta status Normal, Waspada, Siaga, dan Awas untuk 15 kabupaten/kota dari prakiraan 16 hari. Pilih tanggal pada deret kolom, tekan **Putar** untuk melihat perkembangan harian, gunakan tombol status sebagai filter, dan klik wilayah pada peta atau peringkat untuk melihat detailnya terhadap ambang. |
| **Pola Kejadian** | Tren tahunan, pola bulanan, dan sebaran hari kejadian menurut wilayah. |
| **Ambang dan Risiko** | Peta indeks risiko, peringkat risiko, dan tabel ambang Waspada, Siaga, dan Awas tiap wilayah. |
| **Simulator** | Geser curah hujan (mm/hari) dan pilih bulan untuk melihat status 15 wilayah serta frekuensi kejadian historis pada hujan sebesar itu. |
| **Kinerja Uji** | Recall, presisi, dan lift ambang pada data uji, rincian per tahun, bias prakiraan, dan estimasi operasional. |
| **Insight** | Tujuh insight dan lima rekomendasi, dengan catatan kehati-hatian berwarna merah dan bukti yang dapat dibuka. |
| **Tentang** | Penjelasan proyek, arti status, sumber data, keterbatasan, dan atribusi. |

Arahkan kursor ke peta atau grafik untuk melihat rincian angka. Hari ke-4 dan seterusnya pada prakiraan bersifat indikatif karena ambang dikalibrasi pada prakiraan jarak pendek.

---

Terima kasih atas perhatiannya :3

![Daigaku Coffee Time](App/img/logo.png)

~ Daigaku Coffee Time

**Anggota tim**

- Gerald Jepedro Sitorus
- Kelly Daniella Winoto
- Muhammad Fathor Rossi