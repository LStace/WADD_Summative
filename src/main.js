import { displayError, getData, setRecipeInSessionStorage } from "./utils.js";
import { getCurrentUser } from "./account-utils"

const recipeContainer = document.getElementById("recipe-container");
const recipeListContainer = document.getElementById("recipe-list");
const loadingContainer = document.getElementById("loading-container");
const errorContainer = document.getElementById("error-container");

recipeContainer.hidden = true;
loadingContainer.hidden = false;
errorContainer.hidden = true;

displayRecipes();

/**
 * Displays all the available recipes
 */
async function displayRecipes(){
    try{
        const recipeList = await getData("Recipes");
        console.log(recipeList);
        console.log(getCurrentUser());
        for (const recipeObj of recipeList){
            if (recipeObj.User === getCurrentUser()){
                recipeObj.Recipe = JSON.parse(recipeObj.Recipe);
                createRecipeCard(recipeObj);
            }
        }
        loadingContainer.hidden = true;
        recipeContainer.hidden = false;
    } catch(error){
        displayError(
            "Sorry, We couldn't fetch your recipes. Check your internet then try again.",
            errorContainer,
            [recipeContainer, loadingContainer]
        );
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
    recipeCardContents.innerHTML = `<h2>${recipe.name}</h2>`;
    if (recipeObj.PhotoURI){
        recipeCardContents.innerHTML += `<img src=${recipeObj.PhotoURI} alt="Photo of ${recipe.name}">`
    }
    recipeCardContents.className = "recipe-card";
    recipeCard.className = "recipe-link user-recipe";
    recipeCard.href = `/recipe.html?RecipeID=${recipeObj.RecipeID}`;
    recipeCard.addEventListener("click", () => {setRecipeInSessionStorage(recipeObj.RecipeID, recipe, recipeObj.PhotoURI, getCurrentUser())});
    recipeCard.appendChild(recipeCardContents);
    recipeListContainer.appendChild(recipeCard);
}