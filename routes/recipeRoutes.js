const express = require('express')
const router = express.Router()
const { getAllRecipes,
    getOneRecipe, createRecipe} = require('../controllers/recipeController')

    router.get('/', (req, res)=> {
       res.send("Recipe API is online")
    })

    router.get('/recipes', getAllRecipes);
    router.get('/recipe/:id', getOneRecipe);
    router.post('/new', createRecipe)

module.exports= router