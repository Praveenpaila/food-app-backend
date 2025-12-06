const resturent = require("../models/resturent");
exports.createRestaurent = async (req, res, next) => {
  try {
    const {
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      open,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    } = req.body;
    if (!title || !coords) {
      res.status(500).json({
        success: false,
        message: "enter title and coords ",
      });
    }
    const restaruent = await resturent.create({
      title,
      imageUrl,
      foods,
      time,
      pickup,
      delivery,
      open,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    });
    await restaruent.save();
    res.status(200).json({
      success: true,
      message: "restaurent added successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "failed to create a restaruent",
    });
  }
};

exports.getAllRestaurents = async (req, res, next) => {
  try {
    const restaurents = await resturent.find({});
    if (!restaurents) {
      return res.status(500).json({
        success: false,
        message: "No restaurents are there",
      });
    }
    res.status(200).json({
      success: true,
      count: restaurents.length,
      restaurents,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "failed to get all restaruent",
    });
  }
};

exports.deleteRestaurent = async (req, res, next) => {
  try {
    const { title } = req.body;
    const restaurents = await resturent.findOne({ title });
    if (!restaurents) {
      return res.status(404).json({
        success: false,
        message: "No restaurents are there",
      });
    }
    const restaurant = await resturent.findOneAndDelete({ title });

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: "Restaurant not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "restaurent deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "failed to get all restaruent",
    });
  }
};
