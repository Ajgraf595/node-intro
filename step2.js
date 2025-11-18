// step2.js
// Print content from a file OR a URL.

const fs = require("fs");
const axios = require("axios");
const process = require("process");

/** Read from a file and print its contents. */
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

/** Fetch a URL and print its body text. */
async function webCat(url) {
  try {
    const resp = await axios.get(url);
    console.log(resp.data);
  } catch (err) {
    console.error(`Error fetching ${url}:`);
    console.error(`  ${err}`);
    process.exit(1);
  }
}

// Decide whether the input is a file or URL
const input = process.argv[2];

if (!input) {
  console.error("Usage: node step2.js <filename-or-url>");
  process.exit(1);
}

if (input.startsWith("http://") || input.startsWith("https://")) {
  webCat(input);
} else {
  cat(input);
}