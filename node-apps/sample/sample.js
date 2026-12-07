const {read, write} = require("./helper");
console.log("start");

const request = process.argv[2];
if(request === "read"){
    read();
    // fs.readFile("./sample.txt", "utf8",(err,data)=>{
    // console.log(data)   
}else if (request === "write"){
    write();
    // fs.writeFile("sample.txt", "Hello World", function(){
    // console.log("書き出し完了!")
}else{
    console.error("エラー:readまたはwriteの引数を入れてください");
}
console.log("end");