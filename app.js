const express = require("express");
const app = express();
const router = require("./routes/routing");
const myErrorlog = require("./utilities/errorLogger");
const myRequestlog = require("./utilities/requestLogger");

app.use(express.urlencoded({ extended: false }));
app.use(myRequestlog);
app.use("/", router);
app.use(myErrorlog);

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
