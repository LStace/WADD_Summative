import { getData, setRecipeInSessionStorage } from "./utils.js";

const recipeContainer = document.getElementById("recipe-container");
displayRecipes();

/**
 * Displays all the available recipes
 */
async function displayRecipes(){
    const recipeList = await getData("Recipes");
    console.log(recipeList);
    for (const recipeObj of recipeList){
        recipeObj.Recipe = JSON.parse(recipeObj.Recipe);
        createRecipeCard(recipeObj);
    }
}

/**
 * Creates a card to display the recipe on the home page
 * @param {object} recipeObj - object describing the recipe followint the form
 * {
 *     RecipeID: number
 *     Recipe: Recipe CLass Instance
 * }
 */
function createRecipeCard(recipeObj){
    const recipe = recipeObj.Recipe;
    const recipeCard = document.createElement("a");
    const recipeCardContents = document.createElement("article");
    recipeCardContents.innerHTML = `<h2>${recipe.name}</h2><p>${recipe.desc}</p>`;
    recipeCardContents.className = "recipe-card";
    recipeCard.className = "recipe-link";
    recipeCard.href = `/recipe.html?RecipeID=${recipeObj.RecipeID}`;
    recipeCard.addEventListener("click", () => {setRecipeInSessionStorage(recipeObj.RecipeID, recipe)});
    recipeCard.appendChild(recipeCardContents);
    recipeContainer.appendChild(recipeCard);
}