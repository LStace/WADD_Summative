import { clearAttemptedPage, clearUserStoredInLocal, getCurrentUser, setAttemptedPage } from "./account-utils"

clearAttemptedPage();

document.getElementById("log-out-button").addEventListener("click", () =>{
    clearUserStoredInLocal();
});

let userDisplay = document.getElementById("username-display");
if (userDisplay !== null){
    userDisplay.innerText = `${getCurrentUser()}'`;
    if (userDisplay.innerText.slice(-1).toUpperCase() !== "S"){
        userDisplay.innerText += "s";
    }
}

if (getCurrentUser() === null || getCurrentUser() === undefined){
    setAttemptedPage(window.location);
    window.location = "/login.html";
}