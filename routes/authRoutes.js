const express = require("express");
const controller = require("../controllers/authContoller");
const Router = express.Router();
Router.post("/login", controller.login);
Router.post("/signup", controller.signup);
Router.post("/reset-password", controller.resetPassword);
module.exports = Router;
