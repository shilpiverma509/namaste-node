const fs = require("fs");

setImmediate(() => console.log("setImmediate in node2.js"));
setInterval(() => console.log("setInterval in node2.js"), 15000);
setTimeout(() => console.log("setTimeout in node2.js"), 0);
setTimeout(() => console.log("Long running task in node2.js"), 1000);

fs.readFile("./file.txt", "utf-8", (err, data) => {
  console.log("File data in node2.js");
});

process.nextTick(() => {
  process.nextTick(() => console.log("inner nextTick in node2.js"));
  console.log("nextTick in node2.js");
});

console.log("node2.js executed");
