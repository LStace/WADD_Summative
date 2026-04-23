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