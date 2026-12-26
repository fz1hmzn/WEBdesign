/* home.js: index.html only */
/* How to use this file: read each TODO, write your own code
   under it, then delete the TODO comment when it works. */

/* ---- Topic 10: if / else (greeting by time of day) ---- */
const hour = new Date().getHours();
let greeting = "Hello";
if (hour < 12) {
  greeting = "Good Morning";
}
else if (hour < 18){
  greeting = "Good Afternoon";
} else {
  greeting = "Good Evening"
}

// TODO 1: Use if / else if / else to set greeting:
//         hour below 12   -> "Good morning"
//         hour below 18   -> "Good afternoon"
//         anything else   -> "Good evening"


document.querySelector("#greeting").textContent = greeting + ", welcome to Kopitiam Delivery!";

/* ---- Topics 16 and 17: Image slider ---- */
const images = [
  "images/hero.jpg", "images/kopi.jpg",
  "images/teh.jpg", "images/nasi.jpg"
];
const captions = [
  "Fresh kopi every morning", "Kopi O, RM 2.50",
  "Teh tarik, RM 3.00", "Nasi lemak, RM 5.00"
];
let current = 0;

const slideImg = document.querySelector("#slide-img");
const slideCaption = document.querySelector("#slide-caption");
const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");

function showSlide() {
  slideImg.src = images[current];
  slideImg.alt = captions[current];
  slideCaption.textContent = captions[current];
}

nextBtn.addEventListener("click", function () {
  // TODO 2: Add 1 to current. If current is now equal to
  //         images.length, set it back to 0. Then call showSlide().

});

// TODO 3: Write the click listener for prevBtn yourself.
//         Copy the idea from nextBtn, but go backwards:
//         subtract 1, and if current is below 0, set it to the
//         last picture (images.length - 1). Then call showSlide().

