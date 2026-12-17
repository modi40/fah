const express = require('express');
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: 'Amit', email: 'amit@example.com' },
  { id: 2, name: 'Neha', email: 'neha@example.com' }
];

app.post('/users', (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };
  users.push(user);
  res.status(201).json(user);
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
