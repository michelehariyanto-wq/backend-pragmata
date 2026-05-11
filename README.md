# Sinema Jayakarta - Movie API

API CRUD untuk mengelola data film dengan Node.js Express dan MySQL.

## Deskripsi Database

- **Database Name**: `sinema_jayakarta`
- **Table**: `movie`
- **Engine**: MySQL

## Struktur Database

### Tabel Movie

```sql
CREATE TABLE movie (
  id_film INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  tahun_rilis INT,
  sutradara VARCHAR(255) NOT NULL,
  sinopsis LONGTEXT,
  rating DECIMAL(3,1),
  bahasa VARCHAR(100),
  cover VARCHAR(500)
);
```

### Indexes

Tabel `movie` memiliki index-index berikut untuk optimasi pencarian di semua kolom:

- `idx_judul` - Index untuk pencarian judul
- `idx_tahun_rilis` - Index untuk pencarian tahun rilis
- `idx_sutradara` - Index untuk pencarian sutradara
- `idx_rating` - Index untuk pencarian rating
- `idx_bahasa` - Index untuk pencarian bahasa
- `idx_sinopsis` - Full-Text Index untuk pencarian sinopsis
- `idx_judul_sutradara` - Composite Index untuk pencarian kombinasi judul dan sutradara

## Instalasi

### 1. Setup Database MySQL

```bash
# Buka terminal MySQL
mysql -u root -p

# Kemudian jalankan script database.sql
source database.sql
# atau copy-paste seluruh isi database.sql ke MySQL client
```

### 2. Install Dependencies

```bash
cd c:\pragmata
npm install
```

Packages yang akan diinstall:
- `express` - Web framework
- `mysql2` - MySQL driver dengan promise support
- `cors` - Cross-Origin Resource Sharing
- `dotenv` - Environment variables
- `nodemon` (dev) - Auto-reload server

### 3. Jalankan Server

```bash
# Production mode
npm start

# Development mode (dengan auto-reload)
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## API Endpoints

### 1. GET - Semua Data Film

```
GET /api/movies
```

**Response:**
```json
{
  "success": true,
  "message": "Data film berhasil diambil",
  "data": [
    {
      "id_film": 1,
      "judul": "Laskar Pelangi",
      "tahun_rilis": 2008,
      "sutradara": "Riri Riza",
      "sinopsis": "Kisah inspiratif tentang sekelompok anak-anak dari keluarga miskin...",
      "rating": 8.0,
      "bahasa": "Indonesia",
      "cover": "https://example.com/laskar.jpg"
    }
  ]
}
```

### 2. GET - Data Film Berdasarkan ID

```
GET /api/movies/:id
```

**Contoh:** `GET /api/movies/1`

**Response:**
```json
{
  "success": true,
  "message": "Data film berhasil diambil",
  "data": {
    "id_film": 1,
    "judul": "Laskar Pelangi",
    "tahun_rilis": 2008,
    "sutradara": "Riri Riza",
    "sinopsis": "Kisah inspiratif tentang sekelompok anak-anak...",
    "rating": 8.0,
    "bahasa": "Indonesia",
    "cover": "https://example.com/laskar.jpg"
  }
}
```

### 3. GET - Cari Film

```
GET /api/movies/search/query?[parameter]
```

**Parameter Query (semua optional):**
- `judul` - Cari berdasarkan judul film
- `sutradara` - Cari berdasarkan nama sutradara
- `tahun_rilis` - Cari berdasarkan tahun rilis (exact match)
- `bahasa` - Cari berdasarkan bahasa film
- `rating` - Cari film dengan rating minimum tertentu

**Contoh Query:**

```bash
# Cari berdasarkan judul
GET /api/movies/search/query?judul=laskar

# Cari berdasarkan sutradara
GET /api/movies/search/query?sutradara=riri

# Cari berdasarkan tahun rilis
GET /api/movies/search/query?tahun_rilis=2008

# Cari berdasarkan bahasa
GET /api/movies/search/query?bahasa=Indonesia

# Cari film dengan rating >= 7.5
GET /api/movies/search/query?rating=7.5

# Cari kombinasi (AND)
GET /api/movies/search/query?tahun_rilis=2008&bahasa=Indonesia
```

### 4. POST - Tambah Film Baru

```
POST /api/movies
Content-Type: application/json
```

**Body Request:**
```json
{
  "judul": "Film Baru",
  "tahun_rilis": 2024,
  "sutradara": "Nama Sutradara",
  "sinopsis": "Deskripsi film yang menarik...",
  "rating": 8.5,
  "bahasa": "Indonesia",
  "cover": "https://example.com/cover.jpg"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Film berhasil ditambahkan",
  "data": {
    "id_film": 6,
    "judul": "Film Baru",
    "tahun_rilis": 2024,
    "sutradara": "Nama Sutradara",
    "sinopsis": "Deskripsi film yang menarik...",
    "rating": 8.5,
    "bahasa": "Indonesia",
    "cover": "https://example.com/cover.jpg"
  }
}
```

**Validasi:**
- `judul` dan `sutradara` wajib diisi
- Field lain (tahun_rilis, sinopsis, rating, bahasa) bersifat opsional

### 5. PUT - Edit Film Berdasarkan ID

```
PUT /api/movies/:id
Content-Type: application/json
```

**Contoh:** `PUT /api/movies/1`

**Body Request:**
```json
{
  "judul": "Judul Diubah",
  "tahun_rilis": 2024,
  "sutradara": "Sutradara Baru",
  "sinopsis": "Sinopsis yang telah diperbarui...",
  "rating": 8.7,
  "bahasa": "Indonesia",
  "cover": "https://example.com/newcover.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Film berhasil diperbarui",
  "data": {
    "id_film": 1,
    "judul": "Judul Diubah",
    "tahun_rilis": 2024,
    "sutradara": "Sutradara Baru",
    "sinopsis": "Sinopsis yang telah diperbarui...",
    "rating": 8.7,
    "bahasa": "Indonesia",
    "cover": "https://example.com/newcover.jpg"
  }
}
```

### 6. DELETE - Hapus Film Berdasarkan ID

```
DELETE /api/movies/:id
```

**Contoh:** `DELETE /api/movies/1`

**Response:**
```json
{
  "success": true,
  "message": "Film berhasil dihapus",
  "data": {
    "id_film": 1
  }
}
```

## Testing API dengan cURL

### GET semua film
```bash
curl http://localhost:3000/api/movies
```

### GET film berdasarkan ID
```bash
curl http://localhost:3000/api/movies/1
```

### GET cari film berdasarkan judul
```bash
curl "http://localhost:3000/api/movies/search/query?judul=laskar"
```

### GET cari film berdasarkan sutradara
```bash
curl "http://localhost:3000/api/movies/search/query?sutradara=riri"
```

### GET cari film dengan rating minimal
```bash
curl "http://localhost:3000/api/movies/search/query?rating=7.5"
```

### GET cari film kombinasi
```bash
curl "http://localhost:3000/api/movies/search/query?tahun_rilis=2008&bahasa=Indonesia"
```

### POST tambah film baru
```bash
curl -X POST http://localhost:3000/api/movies \
  -H "Content-Type: application/json" \
  -d '{
    "judul": "Film Baru",
    "tahun_rilis": 2024,
    "sutradara": "Nama Sutradara",
    "sinopsis": "Deskripsi film...",
    "rating": 8.5,
    "bahasa": "Indonesia",
    "cover": "https://example.com/cover.jpg"
  }'
```

### PUT edit film
```bash
curl -X PUT http://localhost:3000/api/movies/1 \
  -H "Content-Type: application/json" \
  -d '{
    "judul": "Judul Diubah",
    "tahun_rilis": 2024,
    "sutradara": "Sutradara Baru",
    "sinopsis": "Sinopsis baru...",
    "rating": 8.7,
    "bahasa": "Indonesia",
    "cover": "https://example.com/newcover.jpg"
  }'
```

### DELETE hapus film
```bash
curl -X DELETE http://localhost:3000/api/movies/1
```

## Struktur Folder

```
pragmata/
├── config/
│   └── database.js              # Konfigurasi koneksi MySQL ke sinema_jayakarta
├── routes/
│   └── movie.js                 # API routes untuk CRUD film
├── server.js                    # Entry point aplikasi Express
├── database.sql                 # DDL untuk membuat database dan table
├── package.json                 # Dependencies dan scripts
├── .env                         # Environment variables
├── .gitignore                   # Git ignore file
└── README.md                    # Dokumentasi API (file ini)
```

## Konfigurasi

### File `.env`

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=sinema_jayakarta
```

### File `config/database.js`

Koneksi database menggunakan mysql2/promise dengan connection pool:
- Host: `localhost`
- User: `root`
- Password: (kosong)
- Database: `sinema_jayakarta`
- Connection Limit: 10
- Queue Limit: 0

## Requirements

- Node.js v14 atau lebih baru
- MySQL Server 5.7 atau lebih baru
- npm atau yarn

## License

ISC
