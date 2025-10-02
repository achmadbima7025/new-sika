# Dokumentasi Sistem HRIS (Human Resources Information System)

## 1. Pendahuluan

Sistem HRIS (Human Resources Information System) adalah aplikasi yang dirancang untuk mengelola data dan proses terkait sumber daya manusia dalam suatu organisasi. Sistem ini mencakup berbagai aspek manajemen SDM seperti data karyawan, penggajian, kehadiran, cuti, struktur organisasi, dan otentikasi pengguna.

## 2. Struktur Database

### 2.1 Tabel `departemens` (Departemen)
Tabel ini menyimpan informasi tentang struktur organisasi perusahaan.

**Deskripsi:** Informasi departemen dalam organisasi

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `nama` - Nama departemen (string)
- `kode` - Kode unik departemen (string, unique)
- `deskripsi` - Deskripsi departemen (text, nullable)
- `kepala_departemen_id` - Foreign key ke karyawan yang menjabat sebagai kepala departemen (bigInteger, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `kepalaDepartemen()` - belongsTo ke Karyawan
- `jabatans()` - hasMany ke Jabatan
- `karyawans()` - hasMany ke Karyawan

### 2.2 Tabel `jabatans` (Jabatan)
Tabel ini menyimpan informasi tentang berbagai jabatan yang tersedia dalam organisasi.

**Deskripsi:** Informasi jabatan dalam organisasi

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `nama` - Nama jabatan (string)
- `kode` - Kode unik jabatan (string, unique)
- `deskripsi` - Deskripsi jabatan (text, nullable)
- `gaji_pokok` - Gaji pokok standar untuk jabatan ini (decimal:15,2, default 0)
- `departemen_id` - Foreign key ke departemen (bigInteger)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `departemen()` - belongsTo ke Departemen
- `karyawans()` - hasMany ke Karyawan

### 2.3 Tabel `karyawans` (Karyawan)
Tabel utama yang menyimpan informasi profil karyawan.

**Deskripsi:** Informasi profil dan data dasar karyawan

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `user_id` - Foreign key ke users (nullable, jika karyawan juga memiliki akun login)
- `nip` - Nomor Induk Pegawai (string, unique)
- `nik` - Nomor Induk Kependudukan (string, unique)
- `nama` - Nama lengkap karyawan (string)
- `jenis_kelamin` - Jenis kelamin (enum: L/P, nullable)
- `tempat_lahir` - Tempat lahir (string, nullable)
- `tgl_lahir` - Tanggal lahir (date, nullable)
- `agama` - Agama (string, nullable)
- `status_pernikahan` - Status pernikahan (enum: Belum Kawin, Kawin, Cerai Hidup, Cerai Mati, default Belum Kawin)
- `alamat` - Alamat lengkap (text, nullable)
- `telp` - Nomor telepon (string, nullable)
- `email_pribadi` - Email pribadi (string, nullable)
- `foto` - Path ke file foto profil (string, nullable)
- `status_karyawan` - Status kepegawaian (enum: Aktif, Tidak Aktif, Kontrak, Magang, Probation, default Aktif)
- `tanggal_masuk` - Tanggal masuk bekerja (date)
- `tanggal_keluar` - Tanggal keluar (date, nullable)
- `departemen_id` - Foreign key ke departemen (bigInteger)
- `jabatan_id` - Foreign key ke jabatan (bigInteger)
- `atasan_langsung_id` - Foreign key ke karyawan lain (bigInteger, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `user()` - belongsTo ke User
- `departemen()` - belongsTo ke Departemen
- `jabatan()` - belongsTo ke Jabatan
- `atasanLangsung()` - belongsTo ke Karyawan
- `bawahan()` - hasMany ke Karyawan
- `kontraks()` - hasMany ke Kontrak
- `gajis()` - hasMany ke Gaji
- `kehadirans()` - hasMany ke Kehadiran
- `cutis()` - hasMany ke Cuti
- `keluargas()` - hasMany ke Keluarga
- `pendidikans()` - hasMany ke Pendidikan

### 2.4 Tabel `kontraks` (Kontrak)
Tabel yang menyimpan informasi kontrak kerja karyawan.

**Deskripsi:** Informasi kontrak kerja karyawan

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `karyawan_id` - Foreign key ke karyawan (bigInteger)
- `jenis_kontrak` - Jenis kontrak (enum: PKWT, PKWTT, Magang, Freelance, default PKWT)
- `nomor_kontrak` - Nomor unik kontrak (string, unique)
- `tanggal_mulai` - Tanggal mulai kontrak (date)
- `tanggal_selesai` - Tanggal selesai kontrak (date, nullable)
- `status` - Status kontrak (enum: Aktif, Selesai, Perpanjang, Diperpanjang, default Aktif)
- `file_kontrak` - Path ke file dokumen kontrak (string, nullable)
- `keterangan` - Keterangan tambahan (text, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `karyawan()` - belongsTo ke Karyawan

### 2.5 Tabel `gajis` (Gaji)
Tabel yang menyimpan informasi gaji dan komponen-komponennya.

**Deskripsi:** Informasi gaji dan komponen pembayaran karyawan

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `karyawan_id` - Foreign key ke karyawan (bigInteger)
- `periode` - Periode gaji dalam format bulan/tahun (string, contoh: 2023-12)
- `gaji_pokok` - Gaji pokok (decimal:15,2, default 0)
- `tunjangan_jabatan` - Tunjangan jabatan (decimal:15,2, default 0)
- `tunjangan_transport` - Tunjangan transport (decimal:15,2, default 0)
- `tunjangan_makan` - Tunjangan makan (decimal:15,2, default 0)
- `tunjangan_lain` - Tunjangan tambahan (decimal:15,2, default 0)
- `lembur` - Total pembayaran lembur (decimal:15,2, default 0)
- `pajak` - Pajak PPh 21 (decimal:15,2, default 0)
- `bpjs_kesehatan` - Iuran BPJS kesehatan (decimal:15,2, default 0)
- `bpjs_ketenagakerjaan` - Iuran BPJS ketenagakerjaan (decimal:15,2, default 0)
- `potongan_lain` - Potongan lainnya (decimal:15,2, default 0)
- `total_gaji` - Total gaji diterima (decimal:15,2, default 0)
- `status_pembayaran` - Status pembayaran gaji (enum: Dibayar, Pending, Gagal, default Pending)
- `tanggal_pembayaran` - Tanggal pembayaran gaji (date, nullable)
- `keterangan` - Keterangan tambahan (text, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `karyawan()` - belongsTo ke Karyawan

### 2.6 Tabel `kehadirans` (Kehadiran)
Tabel yang mencatat kehadiran dan jam kerja karyawan.

**Deskripsi:** Data kehadiran dan absensi karyawan

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `karyawan_id` - Foreign key ke karyawan (bigInteger)
- `tanggal` - Tanggal kehadiran (date)
- `jam_masuk` - Jam masuk kerja (time, nullable)
- `jam_keluar` - Jam pulang kerja (time, nullable)
- `status_kehadiran` - Status kehadiran (enum: Hadir, Izin, Sakit, Alpa, Cuti, default Alpa)
- `keterangan` - Keterangan tambahan (text, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `karyawan()` - belongsTo ke Karyawan

### 2.7 Tabel `cuti` (Cuti)
Tabel yang menyimpan informasi permohonan cuti karyawan.

**Deskripsi:** Informasi permohonan dan pengajuan cuti karyawan

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `karyawan_id` - Foreign key ke karyawan (bigInteger)
- `jenis_cuti` - Jenis cuti yang diambil (enum: Tahunan, Sakit, Hamil/Melahirkan, Besar, Kecil, Keagamaan, Lainnya, default Tahunan)
- `tanggal_mulai` - Tanggal awal cuti (date)
- `tanggal_selesai` - Tanggal akhir cuti (date)
- `lama_cuti` - Lama cuti dalam hari (integer)
- `keterangan` - Keterangan permohonan cuti (text)
- `status` - Status permohonan (enum: Diajukan, Disetujui, Ditolak, Dibatalkan, default Diajukan)
- `tanggal_pengajuan` - Tanggal permohonan diajukan (date)
- `disetujui_oleh` - Foreign key ke karyawan yang menyetujui (bigInteger, nullable)
- `catatan_penolakan` - Catatan jika permohonan ditolak (text, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `karyawan()` - belongsTo ke Karyawan
- `perequest()` - belongsTo ke Karyawan (yang menyetujui)

### 2.8 Tabel `keluargas` (Keluarga)
Tabel yang menyimpan informasi keluarga karyawan.

**Deskripsi:** Data keluarga karyawan

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `karyawan_id` - Foreign key ke karyawan (bigInteger)
- `nama` - Nama anggota keluarga (string)
- `hubungan` - Hubungan keluarga (enum: Istri, Suami, Anak, Ayah, Ibu, Saudara, default Anak)
- `tgl_lahir` - Tanggal lahir anggota keluarga (date, nullable)
- `pekerjaan` - Pekerjaan anggota keluarga (string, nullable)
- `status_tanggungan` - Status sebagai tanggungan untuk pajak (boolean, default false)
- `file_ktp` - Path ke file KTP anggota keluarga (string, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `karyawan()` - belongsTo ke Karyawan

### 2.8 Tabel `pendidikans` (Pendidikan)
Tabel yang menyimpan riwayat pendidikan karyawan.

**Deskripsi:** Riwayat pendidikan karyawan

**Kolom:**
- `id` - Primary key (integer, auto increment)
- `karyawan_id` - Foreign key ke karyawan (bigInteger)
- `tingkat` - Tingkat pendidikan (enum: SD, SMP, SMA, D3, S1, S2, S3, default SMA)
- `nama_sekolah` - Nama institusi pendidikan (string)
- `jurusan` - Jurusan (string, nullable)
- `tahun_masuk` - Tahun masuk sekolah (year)
- `tahun_lulus` - Tahun lulus (year)
- `nilai` - IPK atau nilai akhir (decimal:5,2, nullable)
- `file_ijazah` - Path ke file ijazah (string, nullable)
- `file_transkrip` - Path ke file transkrip nilai (string, nullable)
- `created_at`, `updated_at` - Timestamps (datetime)

**Relasi:**
- `karyawan()` - belongsTo ke Karyawan

## 3. Logika Bisnis Aplikasi HRIS

### 3.1 Manajemen Karyawan
- Menyimpan informasi data pribadi karyawan secara lengkap
- Mengelola struktur organisasi (departemen dan jabatan)
- Melacak status kepegawaian (aktif, kontrak, magang, dll)
- Memungkinkan pengelolaan hierarki organisasi melalui relasi atasan-bawahan

### 3.2 Sistem Kontrak
- Mencatat jenis kontrak (PKWT, PKWTT, Magang, Freelance)
- Menyimpan nomor dan dokumen kontrak
- Melacak status kontrak (aktif, selesai, perpanjang)
- Mencatat tanggal mulai dan selesai kontrak

### 3.3 Sistem Penggajian
- Menghitung komponen gaji seperti gaji pokok dan tunjangan
- Mengelola potongan seperti pajak dan BPJS
- Mencatat status pembayaran gaji
- Menyimpan histori pembayaran gaji per periode

### 3.4 Sistem Kehadiran
- Mencatat jam masuk dan pulang kerja
- Mengelola status kehadiran (hadir, izin, sakit, alpa)
- Menyediakan laporan kehadiran
- Integrasi dengan sistem cuti

### 3.5 Sistem Cuti
- Mengelola berbagai jenis cuti (tahunan, sakit, hamil/melahirkan, dll)
- Proses pengajuan cuti dengan persetujuan
- Melacak lama dan status permohonan cuti
- Menyediakan fitur persetujuan oleh atasan

### 3.6 Manajemen Data Keluarga
- Menyimpan informasi anggota keluarga karyawan
- Mencatat status tanggungan untuk keperluan pajak
- Menyimpan dokumen pendukung seperti KTP

### 3.7 Riwayat Pendidikan
- Mencatat seluruh riwayat pendidikan karyawan
- Menyimpan dokumen pendidikan seperti ijazah dan transkrip
- Mengelola informasi tentang jurusan dan nilai

### 3.8 Sistem Otentikasi dan Otorisasi
- Memungkinkan karyawan untuk login ke sistem melalui akun terkait
- Relasi antara karyawan dan user untuk mengakses sistem
- Manajemen hak akses berdasarkan peran dalam organisasi
- Integrasi dengan sistem otentikasi Laravel Fortify

## 4. Fitur-fitur Utama

### 4.1 Sistem Otentikasi
- Login karyawan melalui akun terkait
- Integrasi dengan sistem otentikasi Laravel
- Hak akses berdasarkan peran dan posisi

### 4.2 Dashboard
- Ringkasan data karyawan
- Informasi karyawan aktif, cuti, dan kehadiran
- Grafik dan statistik penting

### 4.3 Manajemen Karyawan
- CRUD karyawan
- Upload dokumen
- Pencarian dan filter karyawan
- Ekspor data karyawan

### 4.4 Penggajian
- Perhitungan gaji otomatis
- Cetak slip gaji
- Pengelolaan komponen gaji
- Laporan penggajian

### 4.5 Absensi
- Pencatatan kehadiran harian
- Laporan kehadiran
- Pengelolaan jam lembur
- Cuti dan izin

### 4.6 Laporan
- Laporan kehadiran bulanan
- Laporan gaji
- Laporan cuti
- Laporan struktur organisasi

## 5. Implementasi Teknis

### 5.1 Arsitektur
- Laravel Framework versi 12
- Database MySQL/PostgreSQL
- Eloquent ORM untuk query database
- Migration dan Seeder untuk struktur database

### 5.2 Security
- Otentikasi pengguna melalui sistem login berbasis Laravel Fortify
- Relasi antara karyawan dan user untuk mengakses sistem
- Hak akses berdasarkan role dan posisi organisasi
- Validasi input data
- Perlindungan terhadap SQL injection dan XSS

### 5.3 Performansi
- Indexing pada kolom-kolom yang sering digunakan dalam query
- Eager loading untuk menghindari N+1 problem
- Caching untuk data statis

## 6. Catatan Implementasi

Dalam proses implementasi sistem HRIS ini, terdapat beberapa tantangan teknis yang dihadapi dan solusi yang diterapkan:

### 6.1 Masalah Foreign Key Constraint
Saat migrasi awal dijalankan, terjadi error `errno: 150 "Foreign key constraint is incorrectly formed"` karena adanya circular dependency antara tabel-tabel yang saling merujuk satu sama lain.

**Solusi:**
- Membagi proses migrasi menjadi dua tahap:
  1. Tahap pertama: Membuat struktur tabel tanpa foreign key constraint
  2. Tahap kedua: Menambahkan foreign key constraint setelah semua tabel dibuat
- Menggunakan migrasi terpisah (`add_foreign_keys_to_tables`) untuk menambahkan constraint
- Menggunakan fungsi pengecekan untuk memastikan constraint tidak dibuat ganda

### 6.2 Relasi Antar Tabel
Sistem ini mencakup berbagai relasi penting antar tabel untuk mendukung fungsionalitas HRIS yang lengkap, termasuk:
- Relasi antara karyawan dan user untuk mendukung fitur login
- Relasi hierarki antar karyawan (atasan-bawahan)
- Relasi antara karyawan dan departemen/jabatan
- Relasi data pendukung seperti kontrak, gaji, kehadiran, cuti, keluarga, dan pendidikan

## 7. Kesimpulan

Sistem HRIS ini memberikan solusi komprehensif untuk manajemen sumber daya manusia dengan fokus pada efisiensi dan efektivitas administrasi SDM. Sistem ini dirancang untuk memenuhi kebutuhan operasional HR sehari-hari dan menyediakan data serta laporan yang akurat untuk pengambilan keputusan.