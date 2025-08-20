// index.js
const express = require('express');
const app = express();

// define a simple route
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

// start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
