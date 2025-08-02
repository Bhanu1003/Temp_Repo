
const path = require('path')

console.log(path.sep);

const filepath = path.join('/contents','subfolder','test.txt')
// console.log(path.join)
console.log(filepath);

const base = path.basename(filepath)
console.log(base);

const abs = path.resolve(__dirname,'/contents','subfolder','test.txt')
console.log(abs);
