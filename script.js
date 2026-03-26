
function changeText() {
  document.getElementById("text").innerHTML =
    "Thanks for visiting my portfolio!";
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

window.onload = function () {
  console.log("Portfolio loaded successfully!");
};