const { log } = require('console');
const {readFileSync,writeFileSync} = require('fs')

console.log("Start the task");

const first = readFileSync('./contents/First.txt', 'utf-8')
const second = readFileSync('./contents/Second.txt','utf-8')

// console.log(first,second);

writeFileSync('./contents/Result.txt',`This is the result ${first}, ${second}`,{flag:'a'});

console.log("Done with the task");
console.log("Starting the New task");
