const express = require('express');
const router = express.Router();
const pool = require('../config/database');

// GET - Get all movies
router.get('/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [movies] = await connection.query('SELECT * FROM movie ORDER BY id_film DESC');
    connection.release();
    
    res.json({
      success: true,
      message: 'Data film berhasil diambil',
      data: movies
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil data film',
      error: error.message
    });
  }
});

// GET - Get movie by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    const [movie] = await connection.query('SELECT * FROM movie WHERE id_film = ?', [id]);
    connection.release();
    
    if (movie.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Film tidak ditemukan'
      });
    }
    
    res.json({
      success: true,
      message: 'Data film berhasil diambil',
      data: movie[0]
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal mengambil data film',
      error: error.message
    });
  }
});

// GET - Search by judul, sutradara, tahun_rilis, bahasa, or rating
router.get('/search/query', async (req, res) => {
  try {
    const { judul, sutradara, tahun_rilis, bahasa, rating } = req.query;
    let query = 'SELECT * FROM movie WHERE 1=1';
    const params = [];

    if (judul) {
      query += ' AND judul LIKE ?';
      params.push(`%${judul}%`);
    }

    if (sutradara) {
      query += ' AND sutradara LIKE ?';
      params.push(`%${sutradara}%`);
    }

    if (tahun_rilis) {
      query += ' AND tahun_rilis = ?';
      params.push(tahun_rilis);
    }

    if (bahasa) {
      query += ' AND bahasa LIKE ?';
      params.push(`%${bahasa}%`);
    }

    if (rating) {
      query += ' AND rating >= ?';
      params.push(rating);
    }

    query += ' ORDER BY id_film DESC';

    const connection = await pool.getConnection();
    const [movies] = await connection.query(query, params);
    connection.release();

    res.json({
      success: true,
      message: 'Data film berhasil dicari',
      data: movies
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal mencari data film',
      error: error.message
    });
  }
});

// POST - Create new movie
router.post('/', async (req, res) => {
  try {
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;

    // Validation
    if (!judul || !sutradara) {
      return res.status(400).json({
        success: false,
        message: 'Judul dan sutradara wajib diisi'
      });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO movie (judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [judul, tahun_rilis || null, sutradara, sinopsis || null, rating || null, bahasa || null, cover || null]
    );
    connection.release();

    res.status(201).json({
      success: true,
      message: 'Film berhasil ditambahkan',
      data: {
        id_film: result.insertId,
        judul,
        tahun_rilis,
        sutradara,
        sinopsis,
        rating,
        bahasa,
        cover
      }
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal menambahkan film',
      error: error.message
    });
  }
});

// PUT - Update movie by ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, tahun_rilis, sutradara, sinopsis, rating, bahasa, cover } = req.body;

    // Validation
    if (!judul || !sutradara) {
      return res.status(400).json({
        success: false,
        message: 'Judul dan sutradara wajib diisi'
      });
    }

    const connection = await pool.getConnection();
    
    // Check if movie exists
    const [existingMovie] = await connection.query(
      'SELECT * FROM movie WHERE id_film = ?',
      [id]
    );

    if (existingMovie.length === 0) {
      connection.release();
      return res.status(404).json({
        success: false,
        message: 'Film tidak ditemukan'
      });
    }

    // Update movie
    await connection.query(
      'UPDATE movie SET judul = ?, tahun_rilis = ?, sutradara = ?, sinopsis = ?, rating = ?, bahasa = ?, cover = ? WHERE id_film = ?',
      [judul, tahun_rilis || null, sutradara, sinopsis || null, rating || null, bahasa || null, cover || null, id]
    );
    connection.release();

    res.json({
      success: true,
      message: 'Film berhasil diperbarui',
      data: {
        id_film: parseInt(id),
        judul,
        tahun_rilis,
        sutradara,
        sinopsis,
        rating,
        bahasa,
        cover
      }
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal memperbarui film',
      error: error.message
    });
  }
});

// DELETE - Delete movie by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const connection = await pool.getConnection();
    
    // Check if movie exists
    const [existingMovie] = await connection.query(
      'SELECT * FROM movie WHERE id_film = ?',
      [id]
    );

    if (existingMovie.length === 0) {
      connection.release();
      return res.status(404).json({
        success: false,
        message: 'Film tidak ditemukan'
      });
    }

    // Delete movie
    await connection.query('DELETE FROM movie WHERE id_film = ?', [id]);
    connection.release();

    res.json({
      success: true,
      message: 'Film berhasil dihapus',
      data: {
        id_film: parseInt(id)
      }
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Gagal menghapus film',
      error: error.message
    });
  }
});

module.exports = router;
