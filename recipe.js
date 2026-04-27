import { Recipe, Ingredient } from "./class-lib.js";
import { getData, getRecipeFromSessionStorage, getRecipeFromURL, SessionStorage_RecipeKey, setRecipeInSessionStorage } from "./utils.js";

let editLink = document.getElementById("edit-link");
editLink.href = `/recipeEditor.html${window.location.search}`

console.log(window.location.search);

tryloadRecipe();

/**
 * Attempts to load the recipe indicated by the recipe ID
 * @param {number} recipeID - The ID of the recipe to retrieve
 */
async function tryloadRecipe(){
    const recipeToDisplay = await getRecipeFromURL(window.location.search);
    if (recipeToDisplay !== null){
        displayRecipe(recipeToDisplay.Recipe);
    }

    // TODO: Replace this if block with eror message
    else{
        let myIngrdient = new Ingredient("Dummy", "lb", 1);
        let myRecipe = new Recipe("Test", "This is a test recipe", 4, [myIngrdient], ["hi", "hello world"]);
        displayRecipe(myRecipe);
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
}