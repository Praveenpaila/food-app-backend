const categoryModel = require("../models/category");

// CREATE CATEGORY
exports.createCatController = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;

    // validation
    if (!title) {
      return res.status(400).send({
        success: false,
        message: "Please provide category title",
      });
    }

    // create category
    const newCategory = new categoryModel({
      title,
      imageUrl,
    });

    await newCategory.save();

    return res.status(201).send({
      success: true,
      message: "Category created successfully",
      newCategory,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Create Category API",
      error: error.message,
    });
  }
};
// GET ALL CATEGORIES
exports.getAllCategoriesController = async (req, res) => {
  try {
    const categories = await categoryModel.find();

    return res.status(200).send({
      success: true,
      message: "All categories fetched successfully",
      categories,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Get All Categories API",
      error: error.message,
    });
  }
};

// UPDATE CATEGORY
exports.updateCatController = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;

    const updatedCategory = await categoryModel.findOneAndUpdate(
      { imageUrl: imageUrl },
      { title, title },
      { new: true }
    );

    return res.status(200).send({
      success: true,
      message: "Category updated successfully",
      updatedCategory,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Update Category API",
      error: error.message,
    });
  }
};
// DELETE CATEGORY
exports.deleteCatController = async (req, res) => {
  try {
    const { title } = req.body;

    // validation
    if (!title) {
      return res.status(400).send({
        success: false,
        message: "Please provide category title",
      });
    }

    await categoryModel.findOneAndDelete({ title });

    return res.status(200).send({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      success: false,
      message: "Error in Delete Category API",
      error: error.message,
    });
  }
};
