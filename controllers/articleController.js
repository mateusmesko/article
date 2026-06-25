const pool = require('../database/db');


// CREATE
exports.createArticle = async (req, res) => {
  try {
    const {
      name,
      link,
      year,
      autor,
      base_article,
      string,
      code,
      publicacao,
      type_publication,
      abstract,
      valid,
      observation
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO "articles"
      ("name", "link", "year", "autor",
       "base_article", "string", "code",
       "publicacao", "type_publication",
       "abstract", "valid", "observation")
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING *
      `,
      [
        name,
        link,
        year,
        autor,
        base_article,
        string,
        code,
        publicacao,
        type_publication,
        abstract,
        valid,
        observation
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao criar article' });
  }
};

// READ ALL
exports.getArticles = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        a.*,
        au."Name" AS author_name
      FROM "articles" a
      JOIN "Author" au
      ON au.id = a.autor
      ORDER BY a.id
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar articles' });
  }
};


// READ ONE
exports.getArticleById = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM "articles" WHERE id = $1',
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar article' });
  }
};


// UPDATE
exports.updateArticle = async (req, res) => {
  try {
    const {
      name,
      link,
      year,
      autor,
      base_article,
      string,
      code,
      publicacao,
      type_publication,
      abstract,
      valid,
      observation
    } = req.body;

    const result = await pool.query(
      `
      UPDATE "articles"
      SET
        "name" = $1,
        "link" = $2,
        "year" = $3,
        "autor" = $4,
        "base_article" = $5,
        "string" = $6,
        "code" = $7,
        "publicacao" = $8,
        "type_publication" = $9,
        "abstract" = $10,
        "valid" = $11,
        "observation" = $12
      WHERE id = $13
      RETURNING *
      `,
      [
        name,
        link,
        year,
        autor,
        base_article,
        string,
        code,
        publicacao,
        type_publication,
        abstract,
        valid,
        observation,
        req.params.id
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar article' });
  }
};

// DELETE
exports.deleteArticle = async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM "articles" WHERE id = $1',
      [req.params.id]
    );

    res.json({ message: 'Article removido' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar article' });
  }
};
