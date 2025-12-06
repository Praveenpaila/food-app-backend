const express = require("express");
const controller = require("../controllers/restaurentController");
const { auth } = require("../middlewares/auth");
const Router = express.Router();
Router.post("/create", auth, controller.createRestaurent);
Router.get("/get-restaurents", controller.getAllRestaurents);
Router.delete("/deleteRestaurent", auth, controller.deleteRestaurent);
module.exports = Router;
