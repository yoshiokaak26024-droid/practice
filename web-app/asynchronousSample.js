const { errorMonitor } = require("events");
const fs = require("fs");

const util = require("util")

const promisifyReadFile = util.promisify(fs.readFile)

// function main(){
//     let fileContent = "";

//     fs.readFile("index.html", (err,data)=>{
//         fileContent = data.toString()
//         console.log(fileContent)
//      }) 

//      console.log("after readFile");
//      console.log(fileContent);
// }

// function main(){
//     const readFilePromise = promisifyReadFile("index.html")

//     readFilePromise.then((data)=>{
//         const fileContent= data.toString()
//         console.log(fileContent)
//     })
// }

async function main(){
    const data = awaitpromisifyReadFile("index.html")
    const fileContent = data.toString()
    console.log(data.toString())
}

main();