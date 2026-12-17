const companies = [
  { id: 1, name: 'Alpha Tech', workforce: 20 },
  { id: 2, name: 'Beta Soft', workforce: 45 },
  { id: 3, name: 'Gamma Systems', workforce: 60 }
];

function findById(id) {
  return companies.find(c => c.id === id);
}

const largeCompany = companies.find(c => c.workforce > 30);
console.log('First company with workforce > 30:', largeCompany);

const companyById = findById(2);
if (companyById && companyById.workforce > 30) {
  console.log('Found by ID (workforce > 30):', companyById);
}
