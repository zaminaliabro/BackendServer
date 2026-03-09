const controller = require("../controller/control");
const express = require("express");
const router = express.Router();
console.log("getUserReached Routes");

router.post("/register", controller.createUser);
router.get("/user", controller.getUser);
router.get("/user/:id", controller.findUser);

module.exports = router;
