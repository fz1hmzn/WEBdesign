/* menu.js: menu.html only */
/* How to use this file: read each TODO, write your own code
   under it, then delete the TODO comment when it works. */

/* ---- Topic 18: Basket counter (DOM manipulation) ---- */
let basketCount = 0;
const count = document.querySelector("#count");
const btns = document.querySelectorAll(".add-btn");

btns.forEach(function (button) {
  button.addEventListener("click", function () {
    // TODO 1: Add 1 to basketCount, then show it in count
    //         (use textContent).

  });
});

/* ---- Topic 15: Live filtering with the search box ---- */
const items = document.querySelectorAll(".menu-item");
const box = document.querySelector("#search");
const noResults = document.querySelector("#no-results");

box.addEventListener("input", function () {
  const text = box.value.trim().toLowerCase();
  let shown = 0;

  items.forEach(function (item) {
    const label = item.querySelector(".item-name");
    const name = label.textContent.toLowerCase();

    // TODO 2: If name includes text, remove the class "hidden"
    //         from item and add 1 to shown. Otherwise, add the
    //         class "hidden" to item.

  });

  // TODO 3 (stretch): If shown is 0, remove "hidden" from
  //         noResults. Otherwise, add "hidden" to noResults.

});

/* ---- Challenge: filter by category ---- */
// CHALLENGE: The buttons with class "filter-btn" each have a
// data-category (all, drinks, breakfast ...). Plan in words first:
//   1. Select all the .filter-btn buttons.
//   2. On click, read button.dataset.category.
//   3. Show the items whose item.dataset.category matches,
//      or show every item when the category is "all".
// Write the code yourself below.

