import { getData, addData, updateData, setRecipeInSessionStorage, getRecipeFromSessionStorage, getRecipeFromURL, displayError } from "./utils.js";
import { Recipe, Ingredient } from "./class-lib.js";

// Fields present for the ingredients section of the form
const ingredientFields = [
    {
        name: "Ingredient",
        element: "input",
        type: "text"
    },
    {
        name: "Unit",
        element: "input",
        type: "text"
    },
    {
        name: "Amount",
        element: "input",
        type: "number"
    }
];

// Add event listeners
document.getElementById("add-ingredient-bttn").addEventListener("click", addIngredient);
document.getElementById("add-step-bttn").addEventListener("click", addRecipeStep);
document.getElementById("recipe-form").addEventListener("submit", onRecipeSubmit);
document.getElementById("recipe-photo-upload").addEventListener("input", onUploadPhoto);

// Get document elements
const ingredientList = document.getElementById("ingredients-input-list");
const stepsList = document.getElementById("steps-input-list");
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
        if (thisRecipe !== null){
            storedRecipe = thisRecipe;
            isNewRecipe = false;
            recipeID = thisRecipe.RecipeID;
            loadRecipe(thisRecipe.Recipe, thisRecipe.PhotoURI);
        }

        else{
            isNewRecipe = true;
            addIngredient();
            addRecipeStep();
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
    document.getElementById("description-input").value = recipe.desc;
    document.getElementById("servings-input").value = recipe.servings;

    if (photoURI !== null){
        photoPreviewImage.src = photoURI;
        photoPreviewImage.hidden = false;
    }

    else{
        photoPreviewImage.hidden = true;
    }

    for (let i = 1; i <= recipe.ingredients.length; i++){
        addIngredient();
        document.getElementById(`${ingredientFields[0].name.toLowerCase()}-input-${i}`).value = recipe.ingredients[i - 1].name;
        document.getElementById(`${ingredientFields[1].name.toLowerCase()}-input-${i}`).value = recipe.ingredients[i - 1].unit;
        document.getElementById(`${ingredientFields[2].name.toLowerCase()}-input-${i}`).value = recipe.ingredients[i - 1].quantity;
    }

    for (let step of recipe.steps){
        addRecipeStep();
        document.getElementById(`step-${stepsList.getElementsByTagName("li").length}-input`).value = step;
    }
}

function addIngredient(){
    let thisIngredientNum = ingredientList.getElementsByTagName("li").length + 1;

    let newIngre = document.createElement("li");
    

    for (let f of ingredientFields){
        let newInput = document.createElement(f.element);
        newInput.type = f.type;
        newInput.id = `${f.name.toLowerCase()}-input-${thisIngredientNum}`;
        newInput.name = `${f.name}`;

        let newLabel = document.createElement("label");
        newLabel.innerHTML = `${f.name}:*`;
        newLabel.htmlFor = newInput.id;

        newIngre.appendChild(newLabel);
        newIngre.appendChild(newInput);
    }

    let ingredientDeleteButton = document.createElement("button");
    ingredientDeleteButton.type = "button";
    ingredientDeleteButton.innerHTML = "Delete Ingredient";
    ingredientDeleteButton.addEventListener("click", deleteIngredient);

    newIngre.appendChild(ingredientDeleteButton);

    ingredientList.appendChild(newIngre);
}

/**
 * Add a step field to the recipe input form. 
 */
function addRecipeStep(){
    let thisStepNum = stepsList.getElementsByTagName("li").length + 1;

    let newStepItem = document.createElement("li");

    let newStepLabel = document.createElement("label");
    newStepLabel.htmlFor = `step-${thisStepNum}-input`;
    newStepLabel.innerHTML = `Step ${thisStepNum}:*`;

    let newStepInputField = document.createElement("textarea");
    newStepInputField.id = `step-${thisStepNum}-input`;
    newStepInputField.name = `step-${thisStepNum}-input`;
    newStepInputField.className = "step-input lined-text"
    newStepInputField.required = true;

    let newStepDeleteBttn = document.createElement("button");
    newStepDeleteBttn.type = "button";
    newStepDeleteBttn.addEventListener("click", deleteRecipeStep);
    newStepDeleteBttn.innerText = "Delete Step";

    newStepItem.appendChild(newStepLabel);
    newStepItem.appendChild(newStepInputField);
    newStepItem.appendChild(newStepDeleteBttn);

    stepsList.appendChild(newStepItem);
}

function deleteIngredient(event){
    let checkItem = event.target.parentElement;

    while (checkItem.nextElementSibling !== null){
        let copyItem = checkItem.nextElementSibling;
        let inputFields = checkItem.getElementsByTagName("input");
        let copyFields = copyItem.getElementsByTagName("input");
        
        for (let i = 0; i < inputFields.length; i++){
            inputFields[i].value = copyFields[i].value;
        }

        checkItem = copyItem;
    }

    checkItem.remove();
}

/**
 * Deletes the step associated with the clicked delete button
 * @param {Event} event - Event generated by button click
 */
function deleteRecipeStep(event){
    let checkItem = event.target.parentElement;

    while (checkItem.nextElementSibling !== null){
        let copyItem = checkItem.nextElementSibling;
        checkItem.getElementsByTagName("textarea")[0].value = copyItem.getElementsByTagName("textarea")[0].value;
        checkItem = copyItem;
    }

    checkItem.remove();
    //event.srcElement.parentElement.remove();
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
    console.log(document.getElementById("recipe-form").class)
    setTimeout(uploadRecipe, 1000);
}

async function uploadRecipe(){
    loadingContainer.innerHTML = "<p>Uploading your recipe...</P>"
    recipeContainer.hidden = true;
    loadingContainer.hidden = false;

    let thisRecipe = compileRecipe();
    let thisPhoto = getPhotoDataURI();

    console.log(thisRecipe);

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
    let recipeDesc = document.getElementById("description-input").value;
    let recipeServes = document.getElementById("servings-input").value;

    let recipeIngredients = new Array();
    let recipeSteps = new Array();

    for (let ingredientRow of ingredientList.getElementsByTagName("li")){
        let inputs = ingredientRow.getElementsByTagName("input");
        const newIngredient = new Ingredient(inputs[0].value, inputs[1].value, inputs[2].value);
        recipeIngredients.push(newIngredient);
    }
    for (let step of document.getElementsByClassName("step-input")){
        recipeSteps.push(step.value);
    }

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
        PhotoURI: photoURI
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

    console.log(photoURI);

    await updateData("Recipes", dataToSelect, dataToUpdateWith);

    setRecipeInSessionStorage(storedRecipe.RecipeID, recipe, photoURI);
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