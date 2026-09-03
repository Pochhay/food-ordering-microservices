require('./dbconnect');
const express = require('express');
const app = express();
const port = 3001;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Restaurant Service is running');
});

// API: View all restaurants
app.get('/viewallrestaurant', (req, res) => {
  res.json({
    success: true,
    message: 'Viewing all restaurants',
    data: [] 
  });
});

// API: Search restaurant
app.get('/searchrestaurant', (req, res) => {
  const searchQuery = req.query.q || '';
  res.json({
    success: true,
    message: `Searching for restaurant with query: ${searchQuery}`,
    data: []
  });
});

app.listen(port, () => {
  console.log(`Restaurant Service listening at http://localhost:${port}`);
});
