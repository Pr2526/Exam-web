const logoutBtn = document.getElementById("logoutBtn");
const message = document.getElementById("message");

logoutBtn.addEventListener("click", function () {

    message.textContent = "Logging out...";
    logoutBtn.disabled = true;


    const logoutPromise = new Promise((resolve) => {
        setTimeout(() => {
            resolve("You have been logged out.");
        }, 2000);
    });

    logoutPromise.then((result) => {
        message.textContent = result;
        logoutBtn.textContent = "Logged Out";
    });

});