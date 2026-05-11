-- ============================================
-- CREATE DATABASE SINEMA JAYAKARTA
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS sinema_jayakarta;

-- Use Database
USE sinema_jayakarta;

-- ============================================
-- CREATE TABLE MOVIE
-- ============================================

CREATE TABLE IF NOT EXISTS movie (
  id_film INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  tahun_rilis INT,
  sutradara VARCHAR(255) NOT NULL,
  sinopsis LONGTEXT,
  rating DECIMAL(3,1),
  bahasa VARCHAR(100),
  cover VARCHAR(500)
);

-- ============================================
-- CREATE INDEXES FOR SEARCHING
-- ============================================

-- Index untuk judul
CREATE INDEX idx_judul ON movie(judul);

-- Index untuk tahun_rilis
CREATE INDEX idx_tahun_rilis ON movie(tahun_rilis);

-- Index untuk sutradara
CREATE INDEX idx_sutradara ON movie(sutradara);

-- Index untuk rating
CREATE INDEX idx_rating ON movie(rating);

-- Index untuk bahasa
CREATE INDEX idx_bahasa ON movie(bahasa);

-- Full-Text Index untuk sinopsis
CREATE FULLTEXT INDEX idx_sinopsis ON movie(sinopsis);

-- Composite Index untuk pencarian kombinasi judul dan sutradara
CREATE INDEX idx_judul_sutradara ON movie(judul, sutradara);

-- ============================================
-- INSERT SAMPLE DATA
-- ============================================

INSERT INTO movie (judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover) VALUES
('Pengkhianatan G30S/PKI', 1982, 'Arifin C', 'Sebuah film epik yang menceritakan peristiwa bersejarah G30S/PKI di Indonesia dengan detail yang mendalam tentang persidangan para terdakwa.', 7.2, 'Indonesia', 'https://example.com/pengkhianatan.jpg'),
('Laskar Pelangi', 2008, 'Riri Riza', 'Kisah inspiratif tentang sekelompok anak-anak dari keluarga miskin di Pulau Belitung yang berjuang untuk mendapatkan pendidikan berkualitas melalui sebuah sekolah swasta.', 8.0, 'Indonesia', 'https://example.com/laskar.jpg'),
('Gie', 2005, 'Riri Riza', 'Biografi tentang kehidupan Soe Hok Gie, seorang mahasiswa aktivis yang mengkritik pemerintahan Soeharto dan memperjuangkan perubahan sosial di Indonesia.', 7.8, 'Indonesia', 'https://example.com/gie.jpg'),
('Soekarno', 2013, 'Penned Hasnul', 'Film epik yang mengisahkan perjalanan hidup Presiden Soekarno dari masa mudanya hingga menjadi proklamator dan pemimpin bangsa Indonesia yang legendaris.', 6.9, 'Indonesia', 'https://example.com/soekarno.jpg'),
('A Man Called Red', 2007, 'Garin Nugroho', 'Film aksi yang menceritakan tentang seorang pria misterius bernama Red yang terlibat dalam misi berbahaya untuk menyelamatkan seseorang yang berharga.', 7.5, 'Indonesia', 'https://example.com/redman.jpg');
