// 1. Find the button and the message on the page

const button = document.getElementById("myButton");

const message = document.getElementById("message");

// 2. Count how many times the button was clicked
8
let count = 0;

// 3. When the button is clicked, run this code

button.addEventListener("click", function () {

  count = count + 1;

  message.textContent = "You clicked " + count + " time(s)!";

});

