const express = require('express');
const app = express();

app.use(express.json());

let employees = [
  { id: 1, name: 'Rahul', role: 'Developer', salary: 30000 }
];

app.post('/employees', (req, res) => {
  const emp = {
    id: employees.length + 1,
    name: req.body.name,
    role: req.body.role,
    salary: req.body.salary
  };
  employees.push(emp);
  res.status(201).json(emp);
});

app.put('/employees/:id', (req, res) => {
  const emp = employees.find(e => e.id === parseInt(req.params.id));
  if (!emp) {
    return res.status(404).json({ error: 'Employee not found' });
  }
  emp.name = req.body.name || emp.name;
  emp.role = req.body.role || emp.role;
  emp.salary = req.body.salary || emp.salary;
  res.json(emp);
});

app.get('/employees', (req, res) => {
  res.json(employees);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
