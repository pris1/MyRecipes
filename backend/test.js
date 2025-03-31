const fs = require('fs'); // Use require to import the file system module

// Function to read a file and log its content
function readFileContent(filePath) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      return;
    }
    console.log('File content:', data);
  });
}

// Example usage of the function
readFileContent('example.txt');
