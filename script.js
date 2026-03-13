async function getRecommendation(){

const data = {

nitrogen:document.getElementById("nitrogen").value,
phosphorus:document.getElementById("phosphorus").value,
potassium:document.getElementById("potassium").value,
ph:document.getElementById("ph").value,
rainfall:document.getElementById("rainfall").value,
temperature:document.getElementById("temperature").value

}

const res = await fetch("/api/recommend",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(data)

})

const result = await res.json()

document.getElementById("result").innerText =
"Recommended Crop: "+result.recommendedCrop

}