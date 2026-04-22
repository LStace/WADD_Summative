myIngrdient = new Ingredient("Dummy", "lb", 1);
myRecipe = new Recipe("Test", "This is a test recipe", 4, [myIngrdient], ["hi", "hello world"]);

document.title = myRecipe.name;
document.getElementById("recipe-title").innerHTML = myRecipe.name;
document.getElementById("recipe-description").innerHTML = myRecipe.desc;
document.getElementById("recipe-servings").innerHTML = `Servings: ${myRecipe.servings}`;

let ingredientList = document.getElementById("ingredients-list");

for (let i of myRecipe.ingredients){
    ingredientList.innerHTML = `<li>${i.quantity} ${i.unit} ${i.name}</li>`;
}

let stepList = document.getElementById("steps-list");

for (let s of myRecipe.steps){
    stepList.innerHTML += `<li>${s}</li>`;
}