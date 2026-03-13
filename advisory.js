const express = require("express")
const router = express.Router()
const FarmerData = require("../models/farmerData")

function recommendCrop(n,p,k,ph,rainfall,temp){

if(rainfall>200 && ph>5 && ph<7){
return "Rice"
}

if(temp>25 && rainfall<200){
return "Maize"
}

if(ph>6 && ph<7.5 && rainfall<150){
return "Wheat"
}

return "Groundnut"

}

router.post("/recommend", async (req,res)=>{

const {nitrogen,phosphorus,potassium,ph,rainfall,temperature} = req.body

const crop = recommendCrop(nitrogen,phosphorus,potassium,ph,rainfall,temperature)

const data = new FarmerData({

soilNitrogen:nitrogen,
soilPhosphorus:phosphorus,
soilPotassium:potassium,
ph,
rainfall,
temperature,
recommendedCrop:crop

})

await data.save()

res.json({recommendedCrop:crop})

})

module.exports = router