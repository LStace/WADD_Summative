import { Delta } from 'quill';

export class Recipe{
    name;
    desc;
    servings;
    ingredients;
    steps;
    photoURL;

    /**
     * 
     * @param {string} name - The name of the dish
     * @param {string} desc - A description of the dish
     * @param {number} servings - The number of servings this recipe produces
     * @param {HTMLElement} ingredients - The ingredients needed to make the dish
     * @param {HTMLElement} steps - The steps to follow to create the dish
     * @param {string} photoURL - ObjectURL of a photo of the recipe
     */
    constructor(name, desc, servings, ingredients, steps, photoURL=null){
        this.name = name;
        this.desc = desc;
        this.servings = servings;
        this.ingredients = ingredients;
        this.steps = steps;
        this.photoURL = photoURL;
    }
}

export class Ingredient{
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