// step3.js
// Output to console OR write to a file (with --out).

const fs = require("fs");
const axios = require("axios");
const process = require("process");

/** Send text either to console or a file. */
function output(text, outPath) {
  if (outPath) {
    fs.writeFile(outPath, text, "utf8", function (err) {
      if (err) {
        console.error(`Couldn't write ${outPath}:`);
        console.error(`  ${err}`);
        process.exit(1);
      }
    });
  } else {
    console.log(text);
  }
}

/** Read from a file */
function cat(path, outPath) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading ${path}:`);
      console.error(`  ${err}`);
      process.exit(1);
    }
    output(data, outPath);
  });
}

/** Read from a URL */
async function webCat(url, outPath) {
  try {
    const resp = await axios.get(url);
    output(resp.data, outPath);
  } catch (err) {
    console.error(`Error fetching ${url}:`);
    console.error(`  ${err}`);
    process.exit(1);
  }
}

// Parse arguments:
// node step3.js one.txt
// node step3.js --out output.txt one.txt
let outPath = null;
let source = null;

const args = process.argv.slice(2);

if (args[0] === "--out") {
  outPath = args[1];
  source = args[2];
} else {
  source = args[0];
}

if (!source) {
  console.error("Usage: node step3.js [--out output.txt] <file-or-url>");
  process.exit(1);
}

if (source.startsWith("http://") || source.startsWith("https://")) {
  webCat(source, outPath);
} else {
  cat(source, outPath);
}