require('./dbconnect');
const express = require('express');
const app = express();
const port = 3002;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Order Service is running');
});

// API: Add order
app.post('/addorder', async (req, res) => {
  try {
    const order = req.body;
    
    console.log(`\n--- New Order req ---`);
    console.log(`1. Call Payment API...`);
    // Call Payment API
    const paymentReq = await fetch('http://localhost:3003/paymentprocess', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    const paymentRes = await paymentReq.json();

    const payStatus = paymentRes.success ? 'Success' : 'Failure';
    console.log(`2. Payment status: ${payStatus}`);

    console.log(`3. Call Notification API...`);
    // Call Notification API
    await fetch('http://localhost:3004/sendnotification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: `Order payment ${payStatus}`, order })
    });
    console.log(`4. Notification sent. Done.\n`);

    res.json({ success: true, message: 'Order processed', paymentStatus: payStatus, data: order });
  } catch (err) {
    console.error(`Error:`, err.message);
    res.status(500).json({ success: false, message: 'Error', error: err.message });
  }
});

// API: View order
app.get('/vieworder', (req, res) => {
  res.json({ success: true, message: `Viewing order: ${req.query.id || 'all'}` });
});

// API: Cancel order
app.delete('/cancelorder', (req, res) => {
  res.json({ success: true, message: `Order cancelled: ${req.query.id || req.body.id}` });
});

app.listen(port, () => {
  console.log(`Order Service listening at http://localhost:${port}`);
});
