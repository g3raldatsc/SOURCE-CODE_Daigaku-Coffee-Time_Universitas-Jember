# 0_REGISTRI_DATA

Dear Dewan Juri dan Pengoreksi,

File ini adalah **ringkasan dataset** yang kami gunakan dalam proyek ini. Rincian setiap sumber (tautan akses/unduh, periode, jumlah data, variabel utama, dan kegunaannya) ada di file **1_SUMBER_DATA**.

Metode pengumpulan dapat diverifikasi pada notebook `2_data_collecting.ipynb` dan proses pembersihannya pada `3_data_preparation.ipynb` di GitHub kami:
https://github.com/g3raldatsc/SOURCE-CODE_Daigaku-Coffee-Time_Universitas-Jember

Drive ini berisi 5 folder:

### 1. Dataset Lampung, Penduduk, dan Sebagainya
| Berkas | Isi |
|---|---|
| `bnpb_lampung_ekstrak_2010_2026.csv` | Ekstrak 821 catatan kejadian bencana di 15 kabupaten/kota Lampung (Jan 2010 – Des 2026) dari Geoportal BNPB. Kolom identitas penginput dan narasi sudah dikeluarkan. |
| `jumlah-kejadian-bencana-menurut-kabupaten-tahun-2010-2024.xlsx` | Rekap resmi BNPB: jumlah kejadian bencana per kabupaten/kota se-Indonesia per tahun, 2010–2024. Dipakai untuk triangulasi data geoportal. |
| `wilayah_lampung_osm.geojson` | Poligon batas administratif 15 kabupaten/kota Lampung (OpenStreetMap, disederhanakan) untuk peta dashboard. |
| `wilayah_lampung_titik.csv` | Titik koordinat (lintang, bujur) 15 kabupaten/kota, dipakai sebagai titik penarikan data hujan. |
| `data_pertumbuhan_penduduk_distribusi_kepadatan_dll.xlsx` | BPS: penduduk, laju pertumbuhan, distribusi persentase, kepadatan, dan rasio jenis kelamin per kabupaten/kota (tabel tahun 2026). |
| `persentase_penduduk_miskin_lampung.xlsx` | BPS: persentase penduduk miskin per kabupaten/kota (tabel tahun 2026). |

### 2. geoportal_bulanan
204 file JSON bulanan (`bnpb_YYYY_MM.json`, Jan 2010 – Des 2026): data mentah kejadian bencana seluruh Indonesia dari Geoportal BNPB, disimpan apa adanya (53.829 baris, 99 kolom).

### 3. open_meteo
255 file curah hujan per jam (15 wilayah × 17 tahun; 1 Jan 2010 – 4 Des 2026; 2.225.520 baris) dari Open-Meteo Historical Weather API (model ERA5).

### 4. prakiraan_arsip
Arsip prakiraan curah hujan harian hingga 16 hari ke depan dari Open-Meteo Forecast API, yang digunakan untuk peringatan dini pada dashboard.

### 5. Bersih
Data hasil pengolahan `3_data_preparation.ipynb`, siap untuk EDA, modeling, dan dashboard:
- `kejadian_lampung_bersih.csv`: kejadian Lampung setelah pembersihan dan deduplikasi (818 baris)
- `zona_hujan.csv`: pemetaan 15 kabupaten/kota ke 11 zona hujan
- `bps_wilayah_bersih.csv`: data BPS 15 kabupaten/kota yang sudah digabung
- `panel_analisis.csv.gz`: tabel analisis wilayah-hari (92.730 baris, 24 kolom)

Terima kasih atas perhatiannya.

~ Daigaku Coffee Time