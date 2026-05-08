const DB_URL = "https://script.google.com/macros/s/AKfycbyjHSezAf3F24jLTrkSbCQKg5KGQvQWd3WSeK4mj_4Dz9GePQgZVP2KTCf7VqwqwWzJ/exec";
export const SessionStorage_RecipeKey = "OpenRecipe";

/**
 * Gets data from the database
 * @param {string} table - The name of the table to query
 * @returns {object} - The data obtained from the table
 */
export async function getData(table) {
    const response = await fetch(`${DB_URL}?table=${table}`);
    console.log(response);
    let data = await response.json();
    data = await JSON.parse(data.data);
    return data;
}

/**
 * Adds data to the database
 * @param {string} table - The name of the table to add to.
 * @param {object} dataToAdd - The data to add to the table.
 */
export async function addData(table, dataToAdd){
    try {
        const body = {
            action: "add",
            data: dataToAdd
        };

        const response = await fetch(`${DB_URL}?table=${table}`, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(body)
        });
    } catch (error){
        console.log(error);
    }
}

/**
 * Updates data in the database
 * @param {string} table - The name of the table containing the data to be updated.
 * @param {object} dataToSelect - An object describing the data that needs to be updated.
 * @param {object} updatedData - An object describing the fields that need to be changed.
 */
export async function updateData(table, dataToSelect, updatedData){
    try{
        const updateIDRequestBody = {
            action: "update",
            data: {
                select: dataToSelect,
                update: updatedData
            }
        };

        const response = await fetch(`${DB_URL}?table=${table}`, {
            method: "POST",
            headers: {"Content-Type": "text/plain;charset=utf-8"},
            body: JSON.stringify(updateIDRequestBody)
        });

        console.log(response);

    } catch(error){
        console.log(error);
    }
}

export async function deleteData(table, dataToDelete) {
    const deleteRequestBody = {
        action: "delete",
        data: {
            select: dataToDelete
        }
    }

    const response = await fetch(`${DB_URL}?table=${table}`, {
        method: "POST",
        headers: {"Content-Type": "text/plain;charset=utf-8"},
        body: JSON.stringify(deleteRequestBody)
    });

    let data = await response.json()

    console.log(data.data);
}

/**
 * Gets an object describing a recipe and its ID from sessionStorage
 * @returns {object}
 */
export function getRecipeFromSessionStorage(){
    const storedRecipe = JSON.parse(sessionStorage.getItem(SessionStorage_RecipeKey));
    if (storedRecipe !== null){
        //storedRecipe.recipe = JSON.parse(storedRecipe);
    }
    return storedRecipe;
}

/**
 * Stores the currently accessed recipe in sessionStorage
 * @param {number} recipeID  - The ID of this recipe
 * @param {Recipe} recipe - Object storing the user's recipe
 * @param {string} photoURI - Data URI describing the associated image
 * @param {string} user - The user who created this recipe
 */
export function setRecipeInSessionStorage(recipeID, recipe, photoURI, user){
    const recipeToStore = {
        RecipeID: recipeID,
        Recipe: recipe,
        PhotoURI: photoURI,
        User: user
    }
    console.log(recipeToStore);
    sessionStorage.setItem(SessionStorage_RecipeKey, JSON.stringify(recipeToStore));
}

export async function getRecipeFromURL(tabURL){
    const RECIPE_ID = parseInt( new URLSearchParams(tabURL).get("RecipeID"));
    console.log(isNaN(RECIPE_ID));
    if (RECIPE_ID === null || isNaN(RECIPE_ID)){
        return null;
    }

    const sessionRecipe = getRecipeFromSessionStorage();
    
    if (sessionRecipe === null || sessionRecipe.RecipeID !== RECIPE_ID){
        let recipeData = await getData("Recipes");
        console.log(recipeData);

        for (const recipe of recipeData){
            console.log(recipe.RecipeID);
            if (recipe.RecipeID === RECIPE_ID){
                let thisRecipe = recipe;
                thisRecipe.Recipe = JSON.parse(thisRecipe.Recipe);
                setRecipeInSessionStorage(RECIPE_ID, thisRecipe.Recipe, thisRecipe.PhotoURI, thisRecipe.User);
                return thisRecipe;
            }
        }

        return null;
    }
    else {
        return sessionRecipe;
    }
}

/**
 * Displays an error message for the user
 * @param {string} message - The message to display
 * @param {HTMLElement} eContainer - The error message container
 * @param {Array.<HTMLElement>} contentToHide 
 */
export function displayError(message, eContainer, contentToHide){
    eContainer.innerHTML = `<p>${message}</p>`;
    eContainer.hidden = false;

    for (const c of contentToHide){
        c.hidden = true;
    }
}