/* practice.js: practice.html only */
/* Type each demo here while you follow the lesson.
   Results appear on practice.html. */

const output = document.querySelector("#output");

// show() prints one line on the page, like a notebook.
function show(text) {
  output.textContent = output.textContent + text + "\n";
}

/* ---- Topic 2: your first JavaScript ---- */
alert("my beloved niella");
show("Hello, my name is FAUZI HAMIZAN.")

/* ---- Topic 3: variables ---- */
const shopName = "Kopitiam";
let basketCount = 0;
const price = 2.5;
let isOpen = true;
basketCount = basketCount + 1;
show(shopName + ":" + basketCount);

/* ---- Topic 4: operators and comparing ---- */
x = 5;// assign
x += 1; //same as x = x + 1
x === 6;//equal? true or false
x !== 7;//not equal? true or false
x > 3 && x < 10;// both true? true or false
"Hi Sayang!" + "Niella" + x; //join text and variable
const total = 2.5 + 3;
show("Total:RM" + total);
show(total === 5.5);
show(total >10 || total < 6);

/* ---- Topic 5: functions ---- */
function totalPrice(price, qty){
  return price * qty;
}
show(" 3 * Kopi O = RM " + totalPrice (2.5,3));
show("2 * Nasi lenak = RM " + totalPrice(5,2));

/* ---- Topic 6: the DOM, find an element ---- */
const title = document.querySelector("h1");
const drink = document.querySelectorALL("#drinks");
show("Heading:" + title.textContent);
show("Drinks on the page: " + drink.length);

/* ---- Topic 7: change content and style ---- */
const note = document.querySelector("#note");
note.textContent = "Today's special: Nasi Lemak.";
note.style.color = "#B5472B";
/* ---- Topic 8: classList ---- */
note.classList.add("highlight");

/* ---- Topic 9: events ---- */
const demoBtn =  document.
querySelector("#demo-btn");
demoBtn.addEventListener("click", function(){
  alert("Button was clicked!");
});

/* ---- Topic 11: arrays and loops ---- */
const drinkList = ["Kopi O", "Teh", "Teh tarik", "milo"];
show ("first drink: " + drinkList[0]);
show("How many drinks: " + drinkList.length);

drinkList.forEach(function(drink) {
  show("Drink: " + drink);
});