const mongoose = require("mongoose")

const farmerSchema = new mongoose.Schema({

soilNitrogen:Number,
soilPhosphorus:Number,
soilPotassium:Number,
ph:Number,
rainfall:Number,
temperature:Number,
recommendedCrop:String

})

module.exports = mongoose.model("FarmerData",farmerSchema)