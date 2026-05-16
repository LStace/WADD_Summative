import "../node_modules/quill/dist/quill.snow.css";

import { getData, addData, updateData, setRecipeInSessionStorage, getRecipeFromSessionStorage, getRecipeFromURL } from "./utils.js";
import { Recipe } from "./class-lib.js";
import { getCurrentUser } from "./account-utils"
import Quill from 'quill';


const quillOptions = {
  modules: {
    toolbar: [
        ['bold', 'italic', 'underline', 'strike'],
        ['link'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'indent': '-1'}, { 'indent': '+1' }],
        [{ 'header': [] }],
        [{ 'align': [] }],
    ],
    // Keyboard settings fix eternal tab trap
    keyboard : {
        bindings : {
            tab : {
                key : 9,
                shiftKey : null,
                handler : () => {
                    console.log("escape Quill")
                    return true;
                }
            }
        }
    }
  },
  theme: 'snow'
};

// Initialised Quilljs text editors
const descriptionQuill = new Quill('#description-editor', quillOptions);
const ingredientQuill = new Quill('#ingredient-editor', quillOptions);
const stepsQuill = new Quill('#steps-editor', quillOptions);

// Get document elements
const recipeForm = document.getElementById("recipe-form");
const loadingContainer = document.getElementById("loading-container");
const errorContainer = document.getElementById("error-container");
const photoPreviewImage = document.getElementById("photo-preview");

// Add event listeners
recipeForm.addEventListener("submit", onRecipeSubmit);
document.getElementById("recipe-photo-upload").addEventListener("input", onUploadPhoto);

// Global value containers
let isNewRecipe;
let storedRecipe;
let recipeID;

recipeForm.style.display = "none";
errorContainer.style.display = "none";
loadingContainer.style.display = "flex";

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

        recipeForm.style.display = "grid";
        loadingContainer.style.display = "none";
    }
    catch (error){
        console.log(error);
        errorContainer.innerHTML = "<p>Sorry, We couldn't fetch your recipe. Check your internet then try again.</p>"
        errorContainer.style.display = "flex";
        recipeForm.style.display = "none";
    }
    
}

/**
 * Loads the recipe to be edited
 * @param {Recipe} recipe - The recipe to be displayed on the form
 * @param {string} photoURI - Data URI descibing the recipe's photo
 */
function loadRecipe(recipe, photoURI){
    document.getElementById("recipe-name-input").value = recipe.name;
    descriptionQuill.root.innerHTML = recipe.desc;
    document.getElementById("servings-input").value = recipe.makes;
    document.getElementById("prep-input").value = recipe.prep;
    document.getElementById("cook-input").value = recipe.cook;

    if (photoURI !== null){
        photoPreviewImage.src = photoURI;
        photoPreviewImage.style.display = "flex";
    }

    else{
        photoPreviewImage.style.display = "none";
    }

    ingredientQuill.root.innerHTML = recipe.ingredients;
    stepsQuill.root.innerHTML = recipe.steps;

    document.getElementById("back-button").href = `/Recipe.html${window.location.search}`
}

/**
 * Handles photo being uploaded and shows a preview image
 * @param {Event} event 
 */
function onUploadPhoto(event){
    if (event.target.files.length < 1){
        photoPreviewImage.style.display = "none";
        photoPreviewImage.src = "#";
    }

    else{
        photoPreviewImage.src = URL.createObjectURL(event.target.files[0]);
        photoPreviewImage.style.display = "flex";
    }
}

/**
 * Handles the recipe form submission
 * @param {Event} event 
 */
function onRecipeSubmit(event){
    event.preventDefault();

    // Quill editor input validation
    if (isEditorEmpty(ingredientQuill)){
        alert("Ingredients field cannot be empty")
        return;
    }

    if (isEditorEmpty(stepsQuill)){
        alert("Steps field cannot be empty")
        return;
    }


    recipeForm.className = "slide-out";
    setTimeout(uploadRecipe, 900);
}

/**
 * Uploads the submitted recipe to storage
 */
async function uploadRecipe(){
    document.getElementById('loading-text').innerText = "Uploading your recipe..."
    recipeForm.style.display = "none";
    loadingContainer.style.display = "flex";

    let thisRecipe = compileRecipe();
    let thisPhoto = getPhotoDataURI();

    console.log(thisPhoto);

    try{
        
        if (isNewRecipe){
            await addRecipe(thisRecipe, thisPhoto);
        }

        else{
            await updateRecipe(thisRecipe, thisPhoto);
        }

        window.location.href = `/recipe.html?RecipeID=${recipeID}`;
    } catch (error){
        console.log(error);
        errorContainer.innerHTML = "<p>Sorry, We couldn't upload your recipe. Check your internet then try again.</p>"
        loadingContainer.style.display = "none";
        errorContainer.style.display = "flex";
        recipeForm.style.display = "none";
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
    let recipePrep = document.getElementById("prep-input").value;
    let recipeCook = document.getElementById("cook-input").value;
    let recipeIngredients = ingredientQuill.getSemanticHTML();
    let recipeSteps = stepsQuill.getSemanticHTML();

    return new Recipe(
        recipeTitle, 
        recipeDesc, 
        recipeServes, 
        recipePrep,
        recipeCook,
        recipeIngredients, 
        recipeSteps
    );s
}

/**
 * Checks if there has been any input into the editor other than whitespace
 * @param {Quill} editor - The editor to check the contents of
 * @returns {boolean}
 */
function isEditorEmpty(editor){
    return editor.getText().trim() === '';
}

/**
 * Gets the DataURL of any photo associated with the recipe
 * @returns {string}
 */
function getPhotoDataURI(){
    if (document.getElementById("recipe-photo-upload").files.length > 0){
        let dataCanvas = document.createElement("canvas");
        dataCanvas.width = photoPreviewImage.width;
        dataCanvas.height = photoPreviewImage.height;
        let ctx = dataCanvas.getContext("2d");
        ctx.fillStyle = "#F3E3CE";
        ctx.fillRect(0, 0, dataCanvas.width, dataCanvas.height);
        ctx.drawImage(photoPreviewImage, 0, 0);
        return dataCanvas.toDataURL("image/jpeg");
    }

    else if (!isNewRecipe){
        console.log(storedRecipe.PhotoURI);
        return storedRecipe.PhotoURI;
    }

    return "null";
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

    try {
        await addData("Recipes", newData);
        setRecipeInSessionStorage(recipeID, recipe, photoURI, getCurrentUser());
    } catch (error) {
        console.log(error);
    }
    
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
        if (row.Field === "IdCount"){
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