const express = require("express");
const router = express.Router();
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
router.post("/postData", (req, res, next) => {
  if (req.body && req.body.name === "admin") {
    res.json({ message: "Hey admin, your data has been sent!!!" });
  } else {
    const err = new Error("Unauthorized");
    err.status = 401;
    next(err);
  }
});
module.exports = router;
