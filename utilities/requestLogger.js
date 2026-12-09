const fs = require("fs");
const requestLogger = (req, res, next) => {
  fs.appendFile(
    "./Log/requestLogger.txt",
    new Date().toString() + " " + req.method + " " + req.url + " " + "\n",
    (err) => {
      if (err) {
        console.log("logging request failed");
      }
    },
  );
  next();
};
module.exports = requestLogger;
