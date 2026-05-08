import { getData, addData, updateData, setRecipeInSessionStorage, getRecipeFromSessionStorage, getRecipeFromURL, displayError } from "./utils.js";
import { Recipe, Ingredient } from "./class-lib.js";
import { getCurrentUser } from "./account-utils"
import Underline from '@editorjs/underline';
import Quill from 'quill';
import { Delta } from 'quill';
import Link from 'quill/formats/link';


const quillOptions = {
  modules: {
    toolbar: true,
  },
  theme: 'snow'
};

// Initialised Quilljs text editors
const descriptionQuill = new Quill('#description-editor', quillOptions);
const ingredientQuill = new Quill('#ingredient-editor', quillOptions);
const stepsQuill = new Quill('#steps-editor', quillOptions);

// Add event listeners
document.getElementById("recipe-form").addEventListener("submit", onRecipeSubmit);
document.getElementById("recipe-photo-upload").addEventListener("input", onUploadPhoto);

// Get document elements
const recipeContainer = document.getElementById("recipe-container");
const loadingContainer = document.getElementById("loading-container");
const errorContainer = document.getElementById("error-container");
const photoPreviewImage = document.getElementById("photo-preview");

// Global value containers
let isNewRecipe;
let storedRecipe;
let recipeID;

recipeContainer.hidden = true;
errorContainer.hidden = true;
loadingContainer.hidden = false;

initialiseRecipe();

/**
 * Checks if the user is editing an existing recipe or creating a new recipe
 */
async function initialiseRecipe(){
    try{
        let thisRecipe = await getRecipeFromURL(window.location.search);
        if (thisRecipe !== null && thisRecipe.User === getCurrentUser()){
            storedRecipe = thisRecipe;
            isNewRecipe = false;
            recipeID = thisRecipe.RecipeID;
            loadRecipe(thisRecipe.Recipe, thisRecipe.PhotoURI);
        }

        else{
            isNewRecipe = true;
        }

        recipeContainer.hidden = false;
        loadingContainer.hidden = true;
    }
    catch (error){
        displayError(
            "Sorry, We couldn't fetch your recipe. Check your internet then try again.",
            errorContainer,
            [recipeContainer, loadingContainer]
        );
    }
    
}

/**
 * Loads the recipe to be edited
 * @param {Recipe} recipe - The recipe to be displayed on the form
 */
function loadRecipe(recipe, photoURI){
    document.getElementById("recipe-name-input").value = recipe.name;
    descriptionQuill.root.innerHTML = recipe.desc;
    document.getElementById("servings-input").value = recipe.servings;

    if (photoURI !== null){
        photoPreviewImage.src = photoURI;
        photoPreviewImage.hidden = false;
    }

    else{
        photoPreviewImage.hidden = true;
    }

    ingredientQuill.root.innerHTML = recipe.ingredients;
    stepsQuill.root.innerHTML = recipe.steps;
}

function onUploadPhoto(event){
    if (event.target.files.length < 1){
        photoPreviewImage.hidden = true;
        photoPreviewImage.src = "#";
    }

    else{
        photoPreviewImage.src = URL.createObjectURL(event.target.files[0]);
        photoPreviewImage.hidden = false;
    }
}

/**
 * Handles the recipe form submission
 * @param {Event} event 
 */
function onRecipeSubmit(event){
    event.preventDefault();
    document.getElementById("recipe-form").className="slide-out";
    setTimeout(uploadRecipe, 900);
}

async function uploadRecipe(){
    loadingContainer.innerHTML = "<p>Uploading your recipe...</P>"
    recipeContainer.hidden = true;
    loadingContainer.hidden = false;

    let thisRecipe = compileRecipe();
    let thisPhoto = getPhotoDataURI();

    try{
        
        if (isNewRecipe){
            await addRecipe(thisRecipe, thisPhoto);
        }

        else{
            await updateRecipe(thisRecipe, thisPhoto);
        }

        window.location.href = `/recipe.html?RecipeID=${recipeID}`;
    } catch (error){
        displayError(
            "Sorry, We couldn't upload your recipe. Check your internet then try again.",
            errorContainer,
            [recipeContainer, loadingContainer]
        );
    }
}

/**
 * Creates a recipe object from the form inputs.
 * @returns {Recipe}
 */
function compileRecipe(){
    let recipeTitle = document.getElementById("recipe-name-input").value;
    let recipeDesc = descriptionQuill.getSemanticHTML();
    let recipeServes = document.getElementById("servings-input").value;
    let recipeIngredients = ingredientQuill.getSemanticHTML();
    let recipeSteps = stepsQuill.getSemanticHTML();

    return new Recipe(
        recipeTitle, 
        recipeDesc, 
        recipeServes, 
        recipeIngredients, 
        recipeSteps
    );
}

function getPhotoDataURI(){
    if (document.getElementById("recipe-photo-upload").files.length > 0 || !photoPreviewImage.hidden){
        let dataCanvas = document.createElement("canvas");
        dataCanvas.width = photoPreviewImage.width;
        dataCanvas.height = photoPreviewImage.height;
        let ctx = dataCanvas.getContext("2d");
        ctx.drawImage(photoPreviewImage, 0, 0);

        return dataCanvas.toDataURL("image/jpeg");
    }

    return null;
}

/**
 * Adds the recipe object to the database
 * @param {Recipe} recipe 
 */
async function addRecipe(recipe, photoURI){
    recipeID = await createRecipeID();
    await updateRecipeID(recipeID);

    const newData = {
        RecipeID: recipeID,
        Recipe: JSON.stringify(recipe),
        PhotoURI: photoURI,
        User: getCurrentUser()
    };

    await addData("Recipes", newData);
    setRecipeInSessionStorage(recipeID, recipe, photoURI);
}

/**
 * 
 * @param {Recipe} recipe 
 */
async function updateRecipe(recipe, photoURI) {
    const dataToSelect = { RecipeID: storedRecipe.RecipeID};
    const dataToUpdateWith = {
        Recipe: JSON.stringify(recipe),
        PhotoURI: photoURI
    };
    await updateData("Recipes", dataToSelect, dataToUpdateWith);
    setRecipeInSessionStorage(storedRecipe.RecipeID, recipe, photoURI, getCurrentUser());
}

/**
 * Generates a unique ID for the user's recipe
 * @returns {number} - The ID for the user's new recipe
 */
async function createRecipeID(){
    let data = await getData("Metadata");

    let currID = 0;
    for(let row of data){
        if (row.Field == "IdCount"){
            currID = row.Data + 1;
            break;
        }
    }

    return currID;
}

/**
 * Update the databases ID count based on the latest ID created
 * @param {number} newCount - The number to update the database's ID count to
 */
async function updateRecipeID(newCount){
    const dataToSelect = { Field: "IdCount" };
    const dataToUpdateWith = { Data: newCount };

    await updateData("Metadata", dataToSelect, dataToUpdateWith);
}