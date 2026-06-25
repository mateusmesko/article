const pool = require('../database/db');


// CREATE
exports.createAuthor = async (req, res) => {
  try {
    const { Name } = req.body;

    const result = await pool.query(
      'INSERT INTO "Author" ("Name") VALUES ($1) RETURNING *',
      [Name]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar author' });
  }
};


// READ ALL
exports.getAuthors = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM "Author" ORDER BY id'
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar authors' });
  }
};


// READ ONE
exports.getAuthorById = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM "Author" WHERE id = $1',
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar author' });
  }
};


// UPDATE
exports.updateAuthor = async (req, res) => {
  try {
    const { Name } = req.body;

    const result = await pool.query(
      'UPDATE "Author" SET "Name" = $1 WHERE id = $2 RETURNING *',
      [Name, req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar author' });
  }
};


// DELETE
exports.deleteAuthor = async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM "Author" WHERE id = $1',
      [req.params.id]
    );

    res.json({ message: 'Author removido' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar author' });
  }
};
