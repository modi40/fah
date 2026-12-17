const fs = require('fs').promises;

async function readMultipleFiles() {
  try {
    const [data1, data2] = await Promise.all([
      fs.readFile('file1.txt', 'utf8'),
      fs.readFile('file2.txt', 'utf8')
    ]);
    console.log('File 1 Content:', data1.trim());
    console.log('File 2 Content:', data2.trim());
  } catch (err) {
    console.error('Error reading files:', err.message);
  }
}

readMultipleFiles();
