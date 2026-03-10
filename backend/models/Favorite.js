const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema({

userId:String,
mealId:String,
mealName:String,
mealImage:String

});

module.exports = mongoose.model("Favorite",favoriteSchema);