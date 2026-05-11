const LocalStorage_UserKey = "WADD_Summative_RecipeManager_User";
const SessionStorage_PageAttemptKey = "WADD_Summative_RecipeManager_PageAttempt"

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

/**
 * Sets the path to the page the user attempted to access while logged out
 * @param {string} attemptedPage - path to the page
 */
export function setAttemptedPage(attemptedPage){
    sessionStorage.setItem(SessionStorage_PageAttemptKey, attemptedPage);
}

/**
 * Gets the path to the page the user attempted to access while logged out
 * @returns {string}
 */
export function getAttemptedPage(){
    return sessionStorage.getItem(SessionStorage_PageAttemptKey);
}

/**
 * Deletes reference to the page attempted by the user
 */
export function clearAttemptedPage(){
    sessionStorage.removeItem(SessionStorage_PageAttemptKey);
}