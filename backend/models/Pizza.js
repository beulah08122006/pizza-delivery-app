const mongoose = require("mongoose");

const pizzaSchema = new mongoose.Schema({
  name: String,
  price: Number,
  rating: Number,
  image: String,
});

module.exports = mongoose.model("Pizza", pizzaSchema);
