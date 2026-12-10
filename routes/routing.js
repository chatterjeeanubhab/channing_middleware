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
  if (data.length >= 1) {
    res.json({ msg: data });
  } else {
    res.json({ msg: "No User present" });
  }
});
router.get("/user/:id", async (req, res, next) => {
  const userid = req.params.id;
  if (!mongoose.isValidObjectId(userid)) {
    const err = new Error("Invalid user ID");
    err.status = 400;
    next(err);
  }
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
  res.status(201).json({ msg: "success" });
});

router.delete("/delete/:id", async (req, res, next) => {
  const userid = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(userid)) {
    const err = new Error("Invalid user ID");
    err.status = 400;
    return next(err);
  }
  const data = await user.findByIdAndDelete(userid);
  if (!data) {
    const err = new Error("Invalid user ID");
    err.status = 404;
    return next(err);
  }
  res.json({ msg: "User deleted" });
});
module.exports = router;
