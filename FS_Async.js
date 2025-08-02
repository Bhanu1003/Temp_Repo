const {readFile,writeFile} = require('fs');
const { workerData } = require('worker_threads');

console.log("Start the task");                          // 1st Print

readFile('./contents/First.txt','utf8',(err,res)=>{
    if(err){
        console.log(err)
        return
    }
    // console.log(res);
    const first = res;
    readFile('./contents/Second.txt','utf8',(err, res)=>{
        if(err){
            console.log(err);
            return
        }
        // console.log(res);
        const second = res;
        writeFile('./contents/Result-Async.txt',`The result is: ${first}, ${second}`,{flag:'a'}, (err,res)=>{
            if(err){
                console.log(err);
                return
            }
            console.log("Done with the task");            // 3rd Print
        })
    })
    
})

console.log("Starting the New task");                     // 2nd Print
