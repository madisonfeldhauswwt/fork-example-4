// Simple test to check that the volcano facts list is not empty
const { volcanoFacts } = require('./script.js');

if (!volcanoFacts || volcanoFacts.length === 0) {
    console.error('FAIL: volcanoFacts list is empty or undefined');
    process.exit(1);
}

console.log(`PASS: volcanoFacts list contains ${volcanoFacts.length} facts`);
process.exit(0);
