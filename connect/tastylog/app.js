process.loadEnvFile();
const PORT = process.env.PORT;
const path = require("path");
const logger = require("./lib/log/logger");
const accesslogger = require("./lib/log/accesslogger.js");
const applicatonlogger = require("./lib/log/applicationlogger.js");
const express = require("express");
const favicon = require("serve-favicon");
const app = express();

//Express setting
app.set("view engine", "ejs");
app.disable('x-powered-by');

//Static resources rooting
app.use(favicon(path.join(__dirname, "./public/favicon.ico")));
app.use("/public", express.static(path.join(__dirname, "./public")))

//Set access log
app.use(accesslogger());

//Dinamic resources rooting
app.use("/", require("./routes/index.js"));

//Set application log.
app.use(applicatonlogger());

app.listen(PORT, () => {
    logger.application.info(`Application is listening at ${PORT}`);
});