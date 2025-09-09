# Currentay - Dashboard Keuangan Personal

Aplikasi web untuk mengelola dan memantau keuangan personal dengan antarmuka yang modern dan user-friendly.

## Fitur Utama

### 📊 Dashboard

- **Ringkasan Keuangan**: Tampilan total pemasukan, pengeluaran, dan saldo bulan ini
- **Statistik Visual**: Chart mini untuk analisis pengeluaran berdasarkan kategori
- **Riwayat Transaksi**: Daftar 10 transaksi terakhir dengan visualisasi donut chart
- **Quick Actions**: Akses cepat untuk menambah transaksi dan melihat statistik

### 💰 Manajemen Transaksi

- **Form Input**: Tambah transaksi pemasukan dan pengeluaran
- **Kategorisasi**: Organisasi transaksi berdasarkan kategori
- **Tabel Interaktif**: Lihat, edit, dan hapus transaksi
- **Real-time Update**: Data terupdate langsung di semua halaman

### 📈 Statistik & Analisis

- **Summary Cards**: Total pemasukan, pengeluaran, saldo, dan jumlah transaksi
- **Filter Periode**: Analisis berdasarkan 7 hari, bulan ini, tahun ini, atau semua waktu
- **Multiple Charts**:
  - Pie chart pengeluaran per kategori
  - Bar chart pemasukan per kategori
  - Line chart tren bulanan
  - Comparison chart perbandingan keuangan
- **Export Data**: Download laporan keuangan dalam format JSON

## Teknologi yang Digunakan

### Frontend

- **HTML5**: Struktur semantik modern
- **CSS3**: Styling dengan custom properties dan glassmorphism effects
- **Bootstrap 5**: Framework CSS untuk responsive design
- **JavaScript ES6+**: Logic aplikasi dengan module system
- **Chart.js**: Library untuk visualisasi data
- **Lit Element**: Web components untuk komponen reusable

### Storage

- **localStorage**: Penyimpanan data lokal di browser
- **JSON**: Format data untuk import/export

### Build Tools

- **Vite/Webpack**: Module bundling dan development server
- **ES Modules**: Import/export system modern

## Struktur Project

```
currentay/
├── src/
│   ├── script/
│   │   ├── components/
│   │   │   ├── navbar.js
│   │   │   └── footer.js
│   │   ├── pages/
│   │   │   ├── statistic.js
│   │   │   ├── transaction.js
│   │   │   └── dashboard.js
│   │   └── script.js
│   └── style/
│       ├── style.css
│       └── responsive.css
├── views/
│   ├── dashboard/
│   │   └── index.html
│   ├── statistic/
│   │   └── index.html
│   └── transaksi/
│       └── index.html
├── package.json
└── README.md
```

## Instalasi & Setup

### Prerequisites

- Node.js (v14 atau lebih baru)
- NPM atau Yarn
- Modern web browser

### Langkah Instalasi

1. **Clone repository**

```bash
git clone [repository-url]
cd currentay
```

2. **Install dependencies**

```bash
npm install
```

3. **Jalankan development server**

```bash
npm run dev
```

4. **Build untuk production**

```bash
npm run build
```

## Cara Penggunaan

### 1. Dashboard

- Buka halaman utama untuk melihat ringkasan keuangan
- Gunakan quick actions untuk navigasi cepat
- Monitor chart statistik dan riwayat transaksi

### 2. Menambah Transaksi

- Klik "Tambah Transaksi" dari dashboard atau navigasi
- Isi form dengan detail transaksi:
  - Tanggal
  - Jenis (Pemasukan/Pengeluaran)
  - Kategori
  - Deskripsi
  - Jumlah
- Data akan tersimpan otomatis dan terupdate di semua halaman

### 3. Melihat Statistik

- Navigasi ke halaman "Statistik"
- Gunakan filter periode untuk analisis spesifik
- Lihat berbagai visualisasi data:
  - Breakdown pengeluaran dan pemasukan
  - Tren bulanan
  - Perbandingan total
- Export data untuk backup atau analisis eksternal

## Fitur Desain

### Dark Theme

- Konsisten di semua halaman
- Glassmorphism effects untuk estetika modern
- Color palette yang eye-friendly

### Responsive Design

- Mobile-first approach
- Breakpoints untuk tablet dan desktop
- Touch-friendly interface

### User Experience

- Smooth animations dan transitions
- Loading states
- Empty states dengan call-to-action
- Real-time data updates

## Data Model

### Transaksi Object

```javascript
{
  tanggal: "2025-01-15",
  jenis: "pemasukan", // atau "pengeluaran"
  kategori: "Gaji",
  deskripsi: "Gaji bulan Januari",
  gaji: 5000000
}
```

### Kategori Default

**Pemasukan:**

- Gaji
- Freelance
- Investasi
- Hadiah
- Lainnya

**Pengeluaran:**

- Makanan & Minuman
- Transport
- Belanja
- Tagihan
- Hiburan
- Kesehatan
- Lainnya

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Roadmap

### v2.0 Planned Features

- [ ] Multiple account support
- [ ] Budget planning & tracking
- [ ] Recurring transactions
- [ ] Data sync with cloud storage
- [ ] Advanced reporting (PDF export)
- [ ] Multi-currency support
- [ ] Mobile app (PWA)
- [ ] Data import from bank statements

### v1.1 Upcoming

- [ ] Transaction categories customization
- [ ] Search & filter transactions
- [ ] Data validation improvements
- [ ] Performance optimizations

## Support

Jika mengalami masalah atau ada pertanyaan:

1. Check existing issues di GitHub
2. Buat issue baru dengan template yang disediakan
3. Contact developer melalui email

---

**Made with ❤️ for better financial management**
