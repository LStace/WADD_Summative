import { clearUserStoredInLocal, getCurrentUser } from "./account-utils"

document.getElementById("log-out-button").addEventListener("click", () =>{
    clearUserStoredInLocal();
});

if (getCurrentUser() === null || getCurrentUser() === undefined){
    window.location = "/login.html";
}