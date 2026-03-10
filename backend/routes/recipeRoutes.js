const express = require("express");
const axios = require("axios");

const router = express.Router();

router.get("/search",async(req,res)=>{

const ingredients=req.query.ingredients;

const list=ingredients.split(",");

let meals=[];

for(let item of list){

const response=await axios.get(
`https://www.themealdb.com/api/json/v1/1/filter.php?i=${item}`
);

if(response.data.meals){
meals=[...meals,...response.data.meals];
}

}

res.json(meals);

});

router.get("/details/:id",async(req,res)=>{

const id=req.params.id;

const response=await axios.get(
`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
);

res.json(response.data.meals[0]);

});

module.exports=router;