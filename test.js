const fs = require('fs');
const path = require('path');
const { showHelp } = require('./md2pdf.js');

console.log("Running md2pdf.js module test...");
if (typeof showHelp === 'function') {
  console.log("✅ Module export test passed: showHelp function is exported.");
} else {
  console.error("❌ Module export test failed.");
  process.exit(1);
}
