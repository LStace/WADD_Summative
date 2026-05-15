export class Recipe{
    name;
    desc;
    makes;
    ingredients;
    steps;
    photoURL;

    /**
     * 
     * @param {string} name - The name of the dish
     * @param {string} desc - A description of the dish
     * @param {string} makes - Description of how much the recipe produces e.g. 4 servings, 40 litres
     * @param {string} prep - Description of time taken by prep work
     * @param {string} cook - Description of time taken by cooking
     * @param {HTMLElement} ingredients - The ingredients needed to make the dish
     * @param {HTMLElement} steps - The steps to follow to create the dish
     * @param {string} photoURL - ObjectURL of a photo of the recipe
     */
    constructor(name, desc, makes, prep, cook, ingredients, steps, photoURL=null){
        this.name = name;
        this.desc = desc;
        this.makes = makes;
        this.prep = prep;
        this.cook = cook;
        this.ingredients = ingredients;
        this.steps = steps;
        this.photoURL = photoURL;
    }
}