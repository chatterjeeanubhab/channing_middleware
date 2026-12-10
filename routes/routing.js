const express = require("express");
const router = express.Router();
//import
const mongoose = require("mongoose");

//mongo url

const url = "ENTER_DATABASE_URL";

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

router.get("/getAllUser", async (req, res, next) => {
  const data = await user.find();
  res.json({ msg: data });
});
router.get("/user/:id", async (req, res, next) => {
  const userid = req.params.id;
  const data = await user.findById(userid);
  res.json({ msg: data });
});
router.post("/AddUser", async (req, res, next) => {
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
