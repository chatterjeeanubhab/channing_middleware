const fs = require("fs");

let logger = (err, req, res, next) => {
  if (err) {
    fs.appendFile("./Log/errorLogger.txt", err.stack + "\n", (error) => {
      if (error) {
        console.log("File not present");
      }
    });
    if (err.status) {
      console.log("error status is:" + err.status);
      res.status(err.status);
    } else {
      res.status(500);
    }
    res.json({ message: err.message });
  }
};
module.exports = logger;
