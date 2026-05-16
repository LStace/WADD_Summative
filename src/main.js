import { getData, setRecipeInSessionStorage } from "./utils.js";
import { getCurrentUser } from "./account-utils";

const recipeContainer = document.getElementById("recipe-container");
const loadingContainer = document.getElementById("loading-container");
const errorContainer = document.getElementById("error-container");

recipeContainer.style.display = "none";
loadingContainer.style.display = "flex";
errorContainer.style.display = "none";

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
        loadingContainer.style.display = "none";
        recipeContainer.style.display = "inherit";
    } catch(error){
        console.log(error)
        errorContainer.innerHTML = "<p>Sorry, We couldn't fetch your recipes. Check your internet then try again.</p>";
        errorContainer.style.display = "flex";
        loadingContainer.style.display = "none";
        recipeContainer.style.display = "none";
    }
    
}

/**
 * Creates a card to display the recipe on the home page
 * @param {object} recipeObj - object describing the recipe followint the form
 * {
 *     RecipeID: number
 *     Recipe: Recipe CLass Instance
 *     PhotoURI: Data URI describing an image of the recipe
 *     User: Username of the recipe's creator
 * }
 */
function createRecipeCard(recipeObj){
    const recipe = recipeObj.Recipe;
    const recipeCard = document.createElement("a");
    if (recipeObj.PhotoURI !== "null"){
        recipeCard.innerHTML = `<img src=${recipeObj.PhotoURI} alt="Photo of ${recipe.name}">`
    }
    else {
        recipeCard.style.gridTemplateColumns = "1fr";
        recipeCard.style.paddingInline = "1rem";
        recipeCard.style.justifyItems = "center";
    }
    recipeCard.innerHTML += `${recipe.name}`;
    recipeCard.className = "recipe-link user-recipe";
    recipeCard.href = `/recipe.html?RecipeID=${recipeObj.RecipeID}`;
    recipeCard.addEventListener("click", () => {setRecipeInSessionStorage(recipeObj.RecipeID, recipe, recipeObj.PhotoURI, getCurrentUser())});
    recipeContainer.appendChild(recipeCard);
}