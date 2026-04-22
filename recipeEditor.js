document.getElementById("add-step-bttn").addEventListener("click", addRecipeStep);
document.getElementById("recipe-form").addEventListener("submit", onRecipeSubmit)

//ingredientsList = document.getElementById();
stepsList = document.getElementById("steps-input-list");

addRecipeStep();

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

function onRecipeSubmit(event){
    event.preventDefault();
    let recipeList = localStorage.getItem(Recipe.localStorageRecipeListKey);

    if (recipeList === null){
        recipeList = new Array();
    }

    let submittedForm = event.target;

    let recipeTitle = submittedForm.getElementById("recipe-name-input").value;
    let recipeDesc = submittedForm.getElementById("description-input").value;
    let recipeServes = submittedForm.getElementById("servings-input").value;
    let recipeIngredients = new Array();
    let recipeSteps = new Array();

    for (let step of submittedForm.getElementsByClassName("step-input")){
        console.log(step.value);
        recipeSteps.push(step.value);
    }

    let thisRecipe = new Recipe(recipeTitle, recipeDesc, recipeServes, [new Ingredient("test", "test", 2)], recipeSteps);

    console.log(thisRecipe);

    console.log(event);
}