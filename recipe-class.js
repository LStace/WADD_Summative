class Recipe{
    static localStorageRecipeListKey = "WADD-RecipeSystem_RecipeList";
    static sessionStorageOpenRecipe = "WADD-RecipeSystem_OpenRecipe";

    name;
    desc;
    servings;
    ingredients;
    steps;

    /**
     * 
     * @param {string} name - The name of the dish
     * @param {string} desc - A description of the dish
     * @param {number} servings - The number of servings this recipe produces
     * @param {Ingredient[]} ingredients - The ingredients needed to make the dish
     * @param {string[]} steps - The steps to follow to create the dish
     */
    constructor(name, desc, servings, ingredients, steps){
        this.name = name;
        this.desc = desc;
        this.servings = servings;
        this.ingredients = ingredients;
        this.steps = steps; 
    }
}

class Ingredient{
    name;
    unit;
    quantity;

    /**
     * 
     * @param {string} name - The name of the ingredient
     * @param {*} unit The - The unit of measurement for the ingredient
     * @param {number} quantity - The quantity needed based on the unit. 
     */
    constructor(name, unit, quantity){
        this.name = name;
        this.unit = unit;
        this.quantity = quantity; 
    }
}