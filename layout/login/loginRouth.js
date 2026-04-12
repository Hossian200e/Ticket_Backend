const express = require("express");
const router = express.Router();

const { loginUser } = require("./loginController");

router.post("/login", loginUser);

module.exports = router;