require('./dbconnect');
const express = require('express');
const app = express();
const port = 3005;

app.use(express.json());

const Person = require('./person_schema');

// API: Register User
app.post('/register', async (req, res) => {
  try {
    const newPerson = new Person(req.body);
    const savedPerson = await newPerson.save();
    res.json({ success: true, message: 'User registered', data: savedPerson });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error registering user', error: err.message });
  }
});

// API: Get all registered users
app.get('/register', async (req, res) => {
  try {
    const users = await Person.find();
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching users', error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Registration Service listening at http://localhost:${port}`);
});
