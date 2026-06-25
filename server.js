require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authorRoutes = require('./routes/authorRoutes');
const articleRoutes = require('./routes/articleRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/authors', authorRoutes);
app.use('/articles', articleRoutes);

app.listen(3000, () => {
  console.log('🚀 Server running on port 3000');
});