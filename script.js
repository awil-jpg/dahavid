
// Wait until the HTML is fully loaded
document.addEventListener("DOMContentLoaded", () => {

    // Select elements
    const button = document.querySelector("button");

    // Button click event
    button.addEventListener("click", () => {
        alert("Hello, world!");
    });

button.addEventListener("click", () => {
    window.open("https://www.google.com", "_blank");
});
