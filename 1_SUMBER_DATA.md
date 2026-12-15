# 1_SUMBER_DATA

File ini memuat **sumber data, periode, jumlah data, variabel utama, dan kegunaannya**, lengkap dengan tautan akses dan unduh. Ringkasan isi Drive ada di **0_REGISTRI_DATA**. Seluruh sumber diakses/diproses pada **02 Desember - 10 Desember 2026**.

## Ringkasan

| Kode | Sumber | Peran dalam proyek |
|---|---|---|
| P1 | Geoportal Data Bencana BNPB | Label hari kejadian banjir/longsor |
| P2 | Rekap Kejadian Bencana BNPB | Triangulasi/validasi P1 |
| P3 | BPS: kependudukan | Keterpaparan |
| P4 | BPS: kemiskinan | Kerentanan |
| P5 | Open-Meteo Historical (ERA5) | Prediktor curah hujan |
| P6 | OpenStreetMap (Nominatim) | Titik dan batas wilayah |
| P7 | Open-Meteo Forecast API | Peringatan dini langsung di dashboard |

## P1. Geoportal Data Bencana BNPB
- **Akses:** https://gis.bnpb.go.id/databencana/tabel/pencarian.php (data ditarik via endpoint `https://gis.bnpb.go.id/databencana/src/index.php`, format GeoJSON per bulan)
- **Periode:** Januari 2010 – Desember 2026
- **Jumlah data:** 53.829 baris nasional (99 kolom); 821 baris Lampung, menjadi 818 setelah deduplikasi
- **Variabel utama:** kabupaten/kota, jenis kejadian, tanggal kejadian (direkonstruksi dari tahun, bulan, dan tanggal), lokasi, korban (meninggal, terluka, hilang, menderita, mengungsi), rumah terendam, rumah rusak
- **Kegunaan:** membentuk label hari kejadian banjir dan tanah longsor (415 hari unik di 15 kabupaten/kota), serta analisis pola ruang dan waktu dan dampak
- **Ketentuan:** data publik pemerintah, sumber dicantumkan

## P2. Rekap Jumlah Kejadian Bencana menurut Kabupaten (BNPB)
- **Akses/unduh:** https://data.bnpb.go.id/dataset/data-bencana-indonesia/resource/21044ffd-c397-4b3c-acbd-5adaa03d79e3 (XLSX)
- **Periode:** 2010–2024 (tahunan)
- **Jumlah data:** 510 baris kabupaten/kota nasional, 15 di antaranya Lampung
- **Variabel utama:** kode wilayah, nama kabupaten/kota, koordinat, jumlah kejadian per tahun
- **Kegunaan:** triangulasi P1. Sebanyak 222 dari 225 sel kabupaten/kota × tahun cocok persis (98,7%)

## P3. BPS Lampung: Penduduk, Laju Pertumbuhan, Kepadatan, Rasio Jenis Kelamin
- **Akses/unduh:** https://lampung.bps.go.id/id/statistics-table/3/V1ZSbFRUY3lTbFpEYTNsVWNGcDZjek53YkhsNFFUMDkjMyMxODAw/jumlah-penduduk--laju-pertumbuhan-penduduk--distribusi-persentase-penduduk--kepadatan-penduduk--rasio-jenis-kelamin-penduduk-menurut-kabupaten-kota-di-provinsi-lampung.html?year=2026 (XLSX)
- **Periode:** tabel tahun 2026 (menurut judul tabel di situs BPS)
- **Jumlah data:** 15 kabupaten/kota
- **Variabel utama:** jumlah penduduk (ribu jiwa), laju pertumbuhan (%), distribusi persentase penduduk, kepadatan (jiwa/km²), rasio jenis kelamin
- **Kegunaan:** komponen keterpaparan pada indeks risiko komposit

## P4. BPS Lampung: Persentase Penduduk Miskin
- **Akses/unduh:** https://lampung.bps.go.id/id/statistics-table/2/MzYjMg==/persentase-penduduk-miskin--persen-.html (XLSX)
- **Periode:** tabel tahun 2026 (menurut judul tabel di situs BPS)
- **Jumlah data:** 15 kabupaten/kota
- **Variabel utama:** persentase penduduk miskin (%)
- **Kegunaan:** komponen kerentanan sosial pada indeks risiko komposit

## P5. Open-Meteo Historical Weather API (ERA5, per jam)
- **Akses:** https://archive-api.open-meteo.com/v1/archive (dokumentasi: https://open-meteo.com/en/docs/historical-weather-api)
- **Periode:** 1 Januari 2010 – 4 Desember 2026
- **Jumlah data:** 2.225.520 baris jam-wilayah (15 titik × 148.368 jam), tanpa jam kosong
- **Variabel utama:** curah hujan per jam (mm), diolah menjadi hujan harian, hujan maksimum per jam, jumlah jam berhujan, dan hujan kumulatif 2–30 hari
- **Kegunaan:** variabel prediktor untuk ambang kritis, korelasi, dan model prediktif
- **Ketentuan:** CC BY 4.0, non-komersial, atribusi Open-Meteo.com

## P6. OpenStreetMap via Nominatim
- **Akses:** https://nominatim.openstreetmap.org/search (hak cipta: https://www.openstreetmap.org/copyright)
- **Periode:** versi saat akses
- **Jumlah data:** 15 titik dan 15 poligon batas kabupaten/kota
- **Variabel utama:** nama wilayah, lintang, bujur, geometri batas
- **Kegunaan:** titik penarikan hujan dan peta pada dashboard
- **Ketentuan:** ODbL, atribusi © OpenStreetMap contributors

## P7. Open-Meteo Forecast API
- **Akses:** https://api.open-meteo.com/v1/forecast (dokumentasi: https://open-meteo.com/en/docs)
- **Periode:** prakiraan hingga 16 hari ke depan (diperbarui saat dashboard dibuka)
- **Variabel utama:** prakiraan curah hujan harian per titik kabupaten/kota
- **Kegunaan:** status siaga langsung per kabupaten/kota pada dashboard
- **Ketentuan:** CC BY 4.0, non-komersial, atribusi Open-Meteo.com

## Sumber yang dievaluasi tetapi tidak dipakai
- **Open-Meteo ERA5-Land, ECMWF IFS, dan NASA POWER** (https://power.larc.nasa.gov/): diuji pada 8 kejadian (1 Mar – 30 Apr 2026) dan tidak dipilih. ERA5-Land mengembalikan nilai kosong, dan selisih ECMWF IFS dengan ERA5 terlalu kecil untuk mengubah pilihan.
- **DIBI BNPB** (https://dibi.bnpb.go.id/xdibi2): tidak dapat diakses, digantikan P1.

## Catatan
- Data bersifat publik dan tidak memuat data pribadi. Kolom identitas penginput dan narasi dikeluarkan dari data yang dipublikasikan.
- Data BNPB berbasis laporan kejadian, sehingga tidak menjamin seluruh kejadian tercatat. Hujan ERA5 adalah reanalisis berbasis grid, bukan pengamatan stasiun.
- Seluruh pengumpulan dan pembersihan dapat direproduksi pada notebook 2 dan 3 di GitHub.

Terima kasih.

~ Daigaku Coffee Time