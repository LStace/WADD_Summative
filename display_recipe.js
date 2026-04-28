import { Recipe, Ingredient } from "./class-lib.js";
import { displayError, getData, getRecipeFromSessionStorage, getRecipeFromURL, SessionStorage_RecipeKey, setRecipeInSessionStorage } from "./utils.js";

const loadingContainer = document.getElementById("loading-container");
const errorContainer = document.getElementById("error-container");
const recipeArticle = document.getElementById("recipe");

recipeArticle.hidden = true;
errorContainer.hidden = true;


let editLink = document.getElementById("edit-link");
editLink.href = `/recipeEditor.html${window.location.search}`

console.log(window.location.search);

tryloadRecipe();

/**
 * Attempts to load the recipe indicated by the recipe ID
 * @param {number} recipeID - The ID of the recipe to retrieve
 */
async function tryloadRecipe(){
    try{
        const recipeToDisplay = await getRecipeFromURL(window.location.search);
        if (recipeToDisplay !== null){
            displayRecipe(recipeToDisplay.Recipe);
        }
        else{
            displayError("Sorry, we couldn't find your recipe");
            errorContainer.hidden = false;
            loadingContainer.hidden = true;
        }
    } catch (error){
        console.log(error);
        displayError(
            "Sorry, We couldn't fetch your recipe. Check your internet then try again.",
            errorContainer,
            [recipeArticle, loadingContainer]
        );
    }

}

function displayRecipe(thisRecipe){
    document.title = thisRecipe.name;
    document.getElementById("recipe-title").innerHTML = thisRecipe.name;
    document.getElementById("recipe-description").innerHTML = thisRecipe.desc;
    document.getElementById("recipe-servings").innerHTML = `Servings: ${thisRecipe.servings}`;

    let ingredientList = document.getElementById("ingredients-list");

    for (let i of thisRecipe.ingredients){
        ingredientList.innerHTML += `<li>${i.quantity} ${i.unit} ${i.name}</li>`;
    }

    let stepList = document.getElementById("steps-list");

    for (let s of thisRecipe.steps){
        stepList.innerHTML += `<li>${s}</li>`;
    }

    recipeArticle.hidden = false;
    loadingContainer.hidden = true;
}