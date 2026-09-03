require('./dbconnect');
const express = require('express');
const app = express();
const port = 3003;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Payment Service is running');
});

// API: Process payment
app.post('/paymentprocess', (req, res) => {
  res.json({ success: true, message: 'Payment processed', data: req.body });
});

app.listen(port, () => {
  console.log(`Payment Service listening at http://localhost:${port}`);
});
