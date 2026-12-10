const express = require("express");
const router = express.Router();
//import
const mongoose = require("mongoose");

//mongo url

const url = "Enter_database_url";

//define schema
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
});

//create model
const user = mongoose.model("user", userSchema);

//connect mongo
mongoose
  .connect(url)
  .then(() => console.log("mongo connected"))
  .catch((err) => console.log("Mongo error", err));

//localhost: 3000 / home /? a = { param_a } &b={param_b}
router.get("/home", (req, res, next) => {
  if (req.query.a !== undefined && req.query.a === req.query.b) {
    res.json({ message: "Hey welcome to home page" });
  } else {
    const err = new Error("Invalid params");
    err.status = 404;
    next(err);
  }
});
router.post("/postData", async (req, res, next) => {
  const body = req.body;
  if (!body || !body.firstName || !body.lastName || !body.email) {
    err = new Error("All field required");
    err.status = 400;
    next(err);
  }
  const result = await user.create({
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
  });
  console.log(result);
  res.status(201).json({ msg: "success" });
});
module.exports = router;
