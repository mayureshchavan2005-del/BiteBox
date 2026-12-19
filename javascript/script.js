	
let restaurantname ="BITEBOX";
alert("Welcome to " + restaurantname + "!");

let customerName = prompt("Please enter your name:");
alert("Hello, " + customerName + "! Thank you for visiting " + restaurantname + ".");

let exploreMenu = confirm("Would you like to explore our menu?");
if (exploreMenu) {
    alert("Great! Let's take a look at our delicious offerings.");
}
else {
    alert("No worries! Feel free to browse our website for more information.");
}