const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

function validateInput(req, res, next) {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email format' });
  }
  next();
}

app.post('/submit', validateInput, (req, res) => {
  res.status(200).json({
    message: 'Input validated successfully',
    data: req.body
  });
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
