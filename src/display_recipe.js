import { Recipe, Ingredient } from "./class-lib.js";
import { getCurrentUser } from "./account-utils"
import { getData, deleteData, getRecipeFromSessionStorage, getRecipeFromURL, SessionStorage_RecipeKey, setRecipeInSessionStorage } from "./utils.js";

document.getElementById("delete-bttn").addEventListener("click", onDeleteButtonClicked);
document.getElementById("yes-del-bttn").addEventListener("click", () =>{
    document.getElementById("delete-warning").close();
    onDelete();
});
document.getElementById("no-del-bttn").addEventListener("click", () => {
    document.getElementById("delete-warning").close();
})

const loadingContainer = document.getElementById("loading-container");
const errorContainer = document.getElementById("error-container");
const recipeArticle = document.getElementById("recipe");

recipeArticle.style.display = "none";
errorContainer.hidden = true;
loadingContainer.hidden = false;


let editLink = document.getElementById("edit-link");
editLink.href = `/recipeEditor.html${window.location.search}`

tryloadRecipe();

/**
 * Attempts to load the recipe indicated by the recipe ID
 * @param {number} recipeID - The ID of the recipe to retrieve
 */
async function tryloadRecipe(){
    try{
        const recipeToDisplay = await getRecipeFromURL(window.location.search);
        if (recipeToDisplay !== null){
            displayRecipe(recipeToDisplay.Recipe, recipeToDisplay.PhotoURI);
        }
        else{
            errorContainer.innerHTML = "<p>Sorry, we couldn't find your recipe</p>"
            errorContainer.hidden = false;
            loadingContainer.hidden = true;
        }

        console.log(recipeToDisplay);
    } catch (error){
        console.log(error);
        errorContainer.innerHTML = "<p>Sorry, we couldn't find your recipe</p>"
        errorContainer.hidden = false;
        loadingContainer.hidden = true;
    }

}

function displayRecipe(thisRecipe, thisPhoto){
    document.title = thisRecipe.name;
    document.getElementById("recipe-title").innerHTML = thisRecipe.name;
    document.getElementById("recipe-description").innerHTML = thisRecipe.desc;
    document.getElementById("recipe-servings").innerHTML = `Servings: ${thisRecipe.servings}`;

    if (thisPhoto !== null){
        /*let recipePhoto = document.getElementById("recipe-photo");
        recipePhoto.src = thisPhoto;
        recipePhoto.hidden = false;*/
        document.getElementById("photo-container").style.backgroundImage = `url(${thisPhoto})`
    }

    document.getElementById("ingredients-list").innerHTML = thisRecipe.ingredients;
    document.getElementById("steps-list").innerHTML = thisRecipe.steps;

    recipeArticle.style.display = "inherit";
    loadingContainer.hidden = true;
}

async function onDeleteButtonClicked(){
    document.getElementById("delete-warning").showModal();
}

async function onDelete(){
    loadingContainer.innerHTML = "<p>Deleting your recipe...</p>"
    recipeArticle.hidden = true;
    loadingContainer.hidden = false;
    try{
        let thisRecipe = await getRecipeFromURL(window.location.search);
        let selection = {
            RecipeID: thisRecipe.RecipeID
        }
        await deleteData("Recipes", selection);
        sessionStorage.removeItem(SessionStorage_RecipeKey);
        window.location.href = "/";
    } catch (error) {
        errorContainer.innerHTML = "<p>Sorry, we couldn't find your recipe</p>"
        errorContainer.hidden = false;
        loadingContainer.hidden = true;
    }
}