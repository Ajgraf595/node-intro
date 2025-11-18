// step1.js
// Read a local file and print its contents.

const fs = require("fs");
const process = require("process");

/** Read a file and print its contents, or print an error. */
function cat(path) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading ${path}:`);
      console.error(`  ${err}`);
      process.exit(1);
    }
    console.log(data);
  });
}

// Get the file name from the command line
const filePath = process.argv[2];

if (!filePath) {
  console.error("Usage: node step1.js <filename>");
  process.exit(1);
}

cat(filePath);