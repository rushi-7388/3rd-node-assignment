const fs = require("fs");
const path = require("path");


const inputFile = path.join(__dirname, "files", "large.txt");
const outputFile = path.join(__dirname, "files", "copy.txt");

console.log("Input File Path:", inputFile);
console.log("Output File Path:", outputFile);

console.log("\n📖 Reading file using stream:\n");

const readStream = fs.createReadStream(inputFile, {
  encoding: "utf8",
  highWaterMark: 64
});

readStream.on("data", (chunk) => {
  console.log("Chunk received:\n", chunk);
});

readStream.on("end", () => {
  console.log("\n✅ Finished reading file\n");
});

const writeStream = fs.createWriteStream(outputFile);

readStream.pipe(writeStream);

writeStream.on("finish", () => {
  console.log("📂 File copied successfully using pipe\n");
});


fs.stat(inputFile, (err, stats) => {
  if (err) {
    console.error("Error reading stats:", err);
    return;
  }

  console.log("📊 File Details:");
  console.log("Size:", stats.size, "bytes");
  console.log("Is File:", stats.isFile());
  console.log("Created At:", stats.birthtime);
  console.log("Last Modified:", stats.mtime);
});

fs.watch(inputFile, (eventType, filename) => {
  if (filename) {
    console.log(`🔄 File change detected: ${eventType}`);
  }
});
