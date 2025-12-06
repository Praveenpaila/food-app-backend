const mongoose = require("mongoose");
const { exists } = require("./user");
const schema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    default: "https://img.freepik.com/premium-psd/png-food_787500-7388.jpg",
  },
});
module.exports = mongoose.model("category", schema);
