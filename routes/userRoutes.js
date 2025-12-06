const express = require("express");
const Router = express.Router();
const controller = require("../controllers/userController");
Router.get("/", controller.user);
Router.put("/update-user", controller.update);
Router.put("/update-password", controller.updatePassword);
Router.delete("/delete", controller.delete);
module.exports = Router;
