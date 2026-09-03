require('./dbconnect');
const express = require('express');
const app = express();
const port = 3004;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Notification Service is running');
});

// API: Send notification
app.post('/sendnotification', (req, res) => {
  res.json({ success: true, message: 'Notification sent', data: req.body });
});

app.listen(port, () => {
  console.log(`Notification Service listening at http://localhost:${port}`);
});
