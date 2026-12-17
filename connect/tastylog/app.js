process.loadEnvFile(); 
const PORT = process.env.PORT;
const path = require("path");
const express = require("express");
const favicon = require("serve-favicon");
const app = express();

//Express setting
app.set("view engine", "ejs");
app.disable('x-powered-by');

//Static resources rooting
app.use(favicon(path.join(__dirname, "./public/favicon.ico")));
app.use("/public", express.static(path.join(__dirname,"./public")))

//Dinamic resources rooting
app.use("/", require("./routes/index.js"));

app.listen(PORT, ()=>{
    console.log(`Application is listening at ${PORT}`);
});