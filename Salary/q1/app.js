const employees = [
  { id: 1, name: 'Amit', salary: 22000 },
  { id: 2, name: 'Sneha', salary: 32000 },
  { id: 3, name: 'Vikram', salary: 45000 }
];

function findById(id) {
  return employees.find(e => e.id === id);
}

const highSalaryEmp = employees.find(e => e.salary > 25000);
console.log('First employee with salary > 25000:', highSalaryEmp);

const empById = findById(2);
if (empById && empById.salary > 25000) {
  console.log('Found by ID (salary > 25000):', empById);
}
