const express = require("express");
const controller = require("../controllers/categoryController");
const Router = express.Router();
Router.post("/cat", controller.createCatController);
Router.get("/get-cat", controller.getAllCategoriesController);
Router.put("/cat", controller.updateCatController);
Router.delete("/cat", controller.deleteCatController);
module.exports = Router;
