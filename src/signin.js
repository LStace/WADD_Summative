import { getAttemptedPage, getCurrentUser, setUserInLocalStorage } from "./account-utils";

document.getElementsByTagName("form")[0].addEventListener("submit", onSubmit);

console.log(getCurrentUser());
if (getCurrentUser() !== null && getCurrentUser() !== undefined){
    window.location = "/";
}

/**
 * Called when the login form is submitted
 * Logs the username and redirects to the last visited page or the home page
 * @param {Event} event 
 */
async function onSubmit(event){
    event.preventDefault();
    setUserInLocalStorage(document.getElementById("username").value.trim());

    let lastAttemptedPage = getAttemptedPage()
    if (lastAttemptedPage !== null){
        window.location = lastAttemptedPage;
    }

    else{
        window.location = "/";
    }
    
}