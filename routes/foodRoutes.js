const express = require("express");

const { auth } = require("../middlewares/auth");
const {
  createFoodController,
  getAllFoodsController,
  getSingleFoodController,
  getFoodByResturantController,
  updateFoodController,
  deleteFoodController,
  placeOrderController,
  orderStatusController,
} = require("../controllers/foodController");
const { adminMiddleWare } = require("../middlewares/adminMiddleWare");

const router = express.Router();

//routes
//CREATE FOOD
router.post("/create", auth, createFoodController);

//GET ALL FOOD
router.get("/getAll", getAllFoodsController);

// GET SINGLE FOOD
router.get("/get/:id", getSingleFoodController);

// GET  FOOD by rest
router.get("/getByResturant/:id", getFoodByResturantController);

// UPDATE FOOD
router.put("/update/:id", auth, updateFoodController);

// DELETE FOOD
router.delete("/delete/:id", auth, deleteFoodController);

// PLACE ORDER
router.post("/placeorder", auth, placeOrderController);

// ORDER STATUS
router.post("/orderStatus/:id", auth, adminMiddleWare, orderStatusController);

module.exports = router;
