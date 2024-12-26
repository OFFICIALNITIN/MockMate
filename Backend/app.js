const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// Example route
app.get('/', (req, res) => {
  res.send('Welcome to MockMate Backend!');
});

module.exports = app;
