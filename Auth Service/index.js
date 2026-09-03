require('./dbconnect');
const express = require('express');
const app = express();
const port = 3006;

app.use(express.json());

require('dotenv').config();
const jwt = require('jsonwebtoken');
const Person = require('./person_schema');

// API: Login User
app.post('/login', async (req, res) => {
  try {
    const { emailid, pass } = req.body;
    const user = await Person.findOne({ emailid, pass });
    if (user) {
      // Generate JWT
      const token = jwt.sign(
        { id: user._id, emailid: user.emailid },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      res.json({ success: true, message: 'User logged in', token: token, data: user });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error logging in', error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Auth Service listening at http://localhost:${port}`);
});
