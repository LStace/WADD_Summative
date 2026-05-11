import { getAttemptedPage, getCurrentUser, setUserInLocalStorage } from "./account-utils";

document.getElementsByTagName("form")[0].addEventListener("submit", onSubmit);

console.log(getCurrentUser());
if (getCurrentUser() !== null && getCurrentUser() !== undefined){
    window.location = "/";
}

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