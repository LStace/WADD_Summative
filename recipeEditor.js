document.getElementById("add-step-bttn").addEventListener("click", addRecipeStep);
document.getElementById("recipe-form").addEventListener("submit", onRecipeSubmit)

//ingredientsList = document.getElementById();
stepsList = document.getElementById("steps-input-list");

let thisRecipe = sessionStorage.getItem(SessionStorage_RecipeKey);

if (thisRecipe == null){
    addRecipeStep();
}

/**
 * Add a step field to the recipe input form. 
 */
function addRecipeStep(){
    let thisStepNum = stepsList.getElementsByTagName("li").length + 1;

    let newStepItem = document.createElement("li");

    let newStepLabel = document.createElement("label");
    newStepLabel.for = `step-${thisStepNum}-input`;
    newStepLabel.innerHTML = `Step ${thisStepNum}:`;

    let newStepInputField = document.createElement("textarea");
    newStepInputField.id = `step-${thisStepNum}-input`;
    newStepInputField.name = `step-${thisStepNum}-input`;
    newStepInputField.className = "step-input"

    let newStepDeleteBttn = document.createElement("button");
    newStepDeleteBttn.type = "button";
    newStepDeleteBttn.addEventListener("click", deleteRecipeStep);
    newStepDeleteBttn.innerText = "Delete Step";

    newStepItem.appendChild(newStepLabel);
    newStepItem.appendChild(newStepInputField);
    newStepItem.appendChild(newStepDeleteBttn);

    stepsList.appendChild(newStepItem);
}

/**
 * @param {Event} event 
 * Deletes the step associated with the clicked delete button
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

async function onRecipeSubmit(event){
    event.preventDefault();
    let thisRecipe = compileRecipe();
    addRecipe(thisRecipe);

    console.log(thisRecipe);
}

function compileRecipe(){
    let recipeTitle = document.getElementById("recipe-name-input").value;
    let recipeDesc = document.getElementById("description-input").value;
    let recipeServes = document.getElementById("servings-input").value;
    let recipeIngredients = new Array();
    let recipeSteps = new Array();

    for (let step of document.getElementsByClassName("step-input")){
        console.log(step.value);
        recipeSteps.push(step.value);
    }

    return new Recipe(recipeTitle, recipeDesc, recipeServes, [new Ingredient("test", "test", 2)], recipeSteps);
}

async function addRecipe(recipe){
    try{
        const recipeID = await createRecipeID();

        const requestBody = {
            action: "add",
            data: {
                RecipeID: recipeID,
                Recipe: JSON.stringify(recipe)
            }
        }

        const response = await fetch(`${DB_URL}?table=Recipes`, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(requestBody)
        });

        console.log(response);

    } catch(error){
        console.log(error);
    }
}

async function createRecipeID(){
    try{
        const response = await fetch(`${DB_URL}?table=Metadata`)
        console.log(response);
        let data = await response.json();
        data = await JSON.parse(data.data)

        let currID = 0;
        console.log(data);
        for(let row of data){
            if (row.Field == "IdCount"){
                currID = row.Data + 1;
                break;
            }
        }

        updateRecipeID(currID);
        return currID;
    } catch(error){
        console.log(error)
    }
}

async function updateRecipeID(newCount){
    try {
        const updateIDRequestBody = {
            action: "update",
            data: {
                select: {
                    Field: "IdCount"
                },
                update: {
                    Data: newCount
                }
            }
        }

        const response = await fetch(`${DB_URL}?table=Metadata`, {
            method: "POST",
            headers: {"Content-Type": "text/plain;charset=utf-8"},
            body: JSON.stringify(updateIDRequestBody)
        })

        console.log(response);
    } catch(error){
        console.log(error);
    }
}