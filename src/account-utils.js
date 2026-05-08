const LocalStorage_UserKey = "WADD_Summative_RecipeManager_User";

/**
 * Sets the current user
 * @param {string} username - The newly logged in user
 */
export function setUserInLocalStorage(username){
    localStorage.setItem(LocalStorage_UserKey, username);
}

/**
 * Gets the currently logged in user
 */
export function getCurrentUser(){
    return localStorage.getItem(LocalStorage_UserKey);
}

/**
 * Loggs the user out
 */
export function clearUserStoredInLocal(){
    localStorage.removeItem(LocalStorage_UserKey);
}