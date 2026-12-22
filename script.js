// const hashtags = "photography travel lifestyle nature";
// const hashtagArray = hashtags.split(" ");
// hashtagArray.push("creative");
// console.log("Array:", hashtagArray);
// const removedHashtag = hashtagArray.pop();
// const finalString = hashtagArray.join(", ");

// console.log("Array:", hashtagArray);
// console.log("Removed element:", removedHashtag);
// console.log("Final string:", finalString);

// const students = ["Anna", "Mark", "Sophie", "Daniel", "Emma"];

// function showStudents() {
//   console.log(students.join(", "));
// }

// function checkStudent() {
//   const hasAnna = students.includes("Anna");
//   console.log("Is Anna in the directory?", hasAnna);
// }

// function findStudent() {
//   const markIndex = students.indexOf("Mark");
//   console.log("Mark's index:", markIndex);
// }

// function checkStudentCount() {
//   console.log("Total students:", students.length);
// }

// document
//   .getElementById("showStudentsButton")
//   .addEventListener("click", showStudents);
// document
//   .getElementById("checkStudentButton")
//   .addEventListener("click", checkStudent);
// document
//   .getElementById("findStudentButton")
//   .addEventListener("click", findStudent);
// document
//   .getElementById("countStudentsButton")
//   .addEventListener("click", checkStudentCount);

// const cart = ["Milk", "Bread"];

// const cartList = document.getElementById("cart-list");
// const cartCount = document.getElementById("cart-count");

// function addItem(cartItems, item) {
//   return cartItems.push(item);
// }

// function removeLastItem(cartItems) {
//   return cartItems.pop();
// }

// function updateCart() {
//   if (cartList) cartList.textContent = cart.join(", ");
//   if (cartCount) cartCount.textContent = `Items: ${cart.length}`;
// }

// document.getElementById("add-apple")?.addEventListener("click", () => {
//   addItem(cart, "Apple");
//   updateCart();
// });

// document.getElementById("add-banana")?.addEventListener("click", () => {
//   addItem(cart, "Banana");
//   updateCart();
// });

// document.getElementById("remove-item")?.addEventListener("click", () => {
//   removeLastItem(cart);
//   updateCart();
// });

// updateCart();

// const movies = ["The Lion King", "Avatar", "Frozen", "Interstellar", "Shrek"];

// for (const movie of movies) {
//   console.log(movie);
// }

// console.log("");

// for (let i = 0; i < movies.length; i++) {
//   console.log(`Movie ${i + 1}: ${movies[i]}`);
// }

// const ratings = [5, 2, 4, 1, 5, 3, 2, 4, 5];

// function analyzeRatings() {
//   let fiveStarCount = 0;

//   for (const rating of ratings) {
//     if (rating < 3) {
//       continue;
//     }

//     console.log(`Rating: ${rating}`);

//     if (rating === 5) {
//       fiveStarCount++;
//     }
//   }

//   console.log("");
//   console.log(`Number of 5-star ratings: ${fiveStarCount}`);
// }

// analyzeRatings();

// const availableMovies = [
//   "Inception",
//   "Titanic",
//   "Interstellar",
//   "Joker",
//   "Gladiator",
// ];

// let movieToFind = "Joker";

// function findMovie() {
//   let message = "Movie not found!";

//   for (const movie of availableMovies) {
//     if (movie === movieToFind) {
//       message = "Movie found!";
//       break;
//     }
//   }

//   console.log(message);
// }

// findMovie();

// movieToFind = "Avatar";
// findMovie();

// const buttons = document.querySelectorAll("button");

// for (const button of buttons) {
//   button.addEventListener("click", function () {
//     console.log(`${button.textContent} selected!`);
//   });
// }

// let password = "hello@2026";
// const forbiddenCharacters = ["@", "#", "!"];

// function checkPassword() {
//   let isValid = true;

//   for (const char of password) {
//     for (const forbidden of forbiddenCharacters) {
//       if (char === forbidden) {
//         isValid = false;
//         break;
//       }
//     }

//     if (!isValid) {
//       break;
//     }
//   }

//   if (isValid) {
//     console.log("Password is valid!");
//   } else {
//     console.log("Password contains forbidden characters!");
//   }
// }

// checkPassword();

// const testPasswords = ["hello2026", "my#password", "javascript123", "welcome!"];

// for (const testPass of testPasswords) {
//   password = testPass;
//   checkPassword();
// }
// let a = 5;
// let b = a;
// console.log(`${a} and ${b}`);
// a = 10;
// console.log(`${a} and ${b}`);
// b = 8;
// console.log(`${a} and ${b}`);
// let arr = [1, 2, 3];
// console.log(arr, " arr  let arr = [1, 2, 3];");
// let copy = arr;
// console.log(copy, "copy let copy = arr;");
// copy[1] = 5;
// console.log(copy, "copy copy[1] = 5; ");
// console.log(arr, " arr copy[1] = 5; ");
// arr[2] = 10;
// console.log(copy, "copy arr[2] = 10; ");
// console.log(arr, " arr arr[2] = 10; ");
// copy = [2, 3, 4];
// console.log(copy, "copy copy = [2, 3, 4]; ");
// console.log(arr, " arr copy = [2, 3, 4]; ");
// arr[0] = 0;
// console.log(copy, "copy copy = [2, 3, 4]; ");
// console.log(arr, " arr copy = [2, 3, 4]; ");
// const ratings = [9, 5, 8, 3, 10, 6, 4];
// let recommendedMovies = 0;

// for (let i = 0; i < ratings.length; i++) {
//   if (ratings[i] >= 7) {
//     console.log("Recommended movie!");
//     recommendedMovies++;
//   } else {
//     console.log("Not recommended.");
//   }
// }
// console.log(`Total recommended movies : ${recommendedMovies}`);
// console.log("\nRecommended movies: " + recommendedMovies);

// const electronics = ["Laptop", "Phone", "Tablet", "Monitor"];
// const groceries = ["Milk", "Bread", "Eggs", "Cheese"];

// for (let i = 0; i < electronics.length; i++) {
//   if (i === 0 || i === 2) {
//     console.log(electronics[i]);
//   } else {
//     console.log(groceries[i]);
//   }
// }
// const storeA = [120, 250, 180, 300, 150];
// const storeB = [100, 270, 180, 280, 170];

// for (let i = 0; i < storeA.length; i++) {
//   const productNumber = i + 1;

//   if (storeA[i] < storeB[i]) {
//     console.log(
//       `Product ${productNumber}: Store A${storeA[i]} is cheaper then ${storeB[i]}.`,
//     );
//   } else if (storeB[i] < storeA[i]) {
//     console.log(`Product ${productNumber}: Store B is cheaper.`);
//   } else {
//     console.log(`Product ${productNumber}: Both stores have the same price.`);
//   }
// }
// const warehouseA = [15, 0, 8, 20, 5, 0];
// const warehouseB = [10, 12, 0, 20, 0, 7];
// let outOfStock = 0;

// for (let i = 0; i < warehouseA.length; i++) {
//   const productNumber = i + 1;

//   if (warehouseA[i] === 0 && warehouseB[i] === 0) {
//     console.log(`Product ${productNumber} is out of stock!`);
//     outOfStock++;
//   } else if (warehouseA[i] > warehouseB[i]) {
//     console.log(`Product ${productNumber}: Warehouse A has more stock.`);
//   } else if (warehouseB[i] > warehouseA[i]) {
//     console.log(`Product ${productNumber}: Warehouse B has more stock.`);
//   } else {
//     console.log(`Product ${productNumber}: Equal stock.`);
//   }
// }

// console.log("\nOut of stock products: " + outOfStock);

// const prices = [50, 150, 80, 200, 120];

// function checkPrices(prices) {
//   for (let i = 0; i < prices.length; i++) {
//     console.log(`loop number ${i}`);
//     if (prices[i] >= 100) {
//       console.log(`Price: ${prices[i]} - Expensive product`);
//     } else {
//       console.log(`Price: ${prices[i]} - Affordable product`);
//     }
//   }
// }

// checkPrices(prices);

// // FOR ... OF LOOP

// function checkPrices(prices) {
//   for (const price of prices) {
//     let i = 0;
//     i++;
//     console.log(`loop number ${i}`);
//     if (price >= 100) {
//       console.log(`Price: ${price} - Expensive product`);
//     } else {
//       console.log(`Price: ${price} - Affordable product`);
//     }
//   }
// }

// checkPrices(prices);
// const popoverAllow = document.querySelector(".popover-option");
// const popoverMute = document.querySelector(".popover-mute");
// const notificationValue = document.querySelector("#notificationValue");
// popoverMute.addEventListener("click", function () {
//   popoverMute.classList.toggle("is-selected");
//   popoverAllow.classList.toggle("is-selected");
//   popoverMenu.classList.toggle("is-open");
//   notificationValue.textContent = "Mute";
// });
// popoverAllow.addEventListener("click", function () {
//   popoverAllow.classList.toggle("is-selected");
//   popoverMute.classList.toggle("is-selected");
//   popoverMenu.classList.toggle("is-open");
//   notificationValue.textContent = "Allow";
// });

// const menuBtn = document.querySelector("#notificationToggle");
// const popoverMenu = document.querySelector(".popover-menu");
// menuBtn.addEventListener("click", function () {
//   popoverMenu.classList.toggle("is-open");
//   console.log("clicked");
// });
// const popoverTheme = document.querySelector(".popover-menu-theme");
// const themeSelect = document.querySelector(".theme-btn");
// const btnLight = document.querySelector(".btn-light");
// const btnDark = document.querySelector(".btn-dark");
// const bodyTag = document.querySelector("body");
// const themeBtnText = document.querySelector(".theme-btn span");
// themeSelect.addEventListener("click", function () {
//   popoverTheme.classList.toggle("is-open");
//   console.log("working");
// });
// btnLight.addEventListener("click", function () {
//   btnLight.classList.add("is-selected");
//   bodyTag.classList.remove("dark");
//   btnDark.classList.remove("is-selected");
//   themeBtnText.textContent = "Light";

//   popoverTheme.classList.toggle("is-open");
// });
// btnDark.addEventListener("click", function () {
//   btnDark.classList.add("is-selected");
//   bodyTag.classList.add("dark");
//   btnLight.classList.remove("is-selected");
//   themeBtnText.textContent = "Dark";
//   popoverTheme.classList.toggle("is-open");
// });

// const nameInput = document.querySelector('input[name="name"]');
// const emailInput = document.querySelector('input[name="email"]');
// const mobileInput = document.querySelector('input[name="mobile"]');
// const locationInput = document.querySelector('input[name="location"]');
// let nameInputValue = "";
// let emailInputValue = "";
// let mobileInputValue = "";
// let locationInputValue = "";
// nameInput.addEventListener("input", function () {
//   nameInput.textContent = nameInput.value;
//   nameInputValue = nameInput.value;
//   console.log(nameInput.value);
// });

// const profileForm = document.querySelector(".form-fields");
// profileForm.addEventListener("submit", function (event) {
//   event.preventDefault();
//   mobileInput.textContent = mobileInput.value;
//   emailInput.textContent = emailInput.value;
//   mobileInputValue = mobileInput.value;
//   emailInputValue = emailInput.value;
//   console.log("click", emailInputValue, mobileInputValue);
// });
// const clients = ["John", "Sarah", "Michael"];
// const isSubscriptionPaid = [true, false, true];
// const arrays = [isSubscriptionPaid, clients];
// for (let i = 0; i < arrays.length; i++) {
//   for (let j = 0; j < clients.length; j++) {}
//   for (let j = 0; j < isSubscriptionPaid.length; j++) {}
// }
// const notificationToggle = document.getElementById("notificationToggle");
// const notificationPopover = document.getElementById("notificationPopover");
// const notificationValue = document.getElementById("notificationValue");

// notificationToggle.addEventListener("click", (e) => {
//   e.stopPropagation();
//   const isOpen = notificationPopover.classList.toggle("is-open");
//   notificationToggle.setAttribute("aria-expanded", String(isOpen));
// });

// notificationPopover.querySelectorAll(".popover-option").forEach((option) => {
//   option.addEventListener("click", () => {
//     notificationPopover.querySelectorAll(".popover-option").forEach((el) => {
//       el.classList.remove("is-selected");
//     });
//     option.classList.add("is-selected");
//     notificationValue.textContent = option.dataset.notify;
//     notificationPopover.classList.remove("is-open");
//     notificationToggle.setAttribute("aria-expanded", "false");
//   });
// });

// document.addEventListener("click", (e) => {
//   if (
//     !notificationPopover.contains(e.target) &&
//     e.target !== notificationToggle
//   ) {
//     notificationPopover.classList.remove("is-open");
//     notificationToggle.setAttribute("aria-expanded", "false");
//   }
// });

// // Theme switcher
// const themeSelect = document.getElementById("themeSelect");
// themeSelect.addEventListener("change", (e) => {
//   document.documentElement.setAttribute("data-theme", e.target.value);
// });

// // Avatar upload preview
// const avatarEditBtn = document.getElementById("avatarEditBtn");
// const avatarInput = document.getElementById("avatarInput");
// const formAvatar = document.getElementById("formAvatar");
// const menuAvatar = document.getElementById("menuAvatar");

// avatarEditBtn.addEventListener("click", () => avatarInput.click());
// avatarInput.addEventListener("change", (e) => {
//   const file = e.target.files?.[0];
//   if (!file) return;
//   const reader = new FileReader();
//   reader.onload = () => {
//     formAvatar.src = reader.result;
//     menuAvatar.src = reader.result;
//   };
//   reader.readAsDataURL(file);
// });

// // Save form & sync display headers
// const profileForm = document.getElementById("profileForm");
// const saveStatus = document.getElementById("saveStatus");

// profileForm.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const nameVal =
//     document.getElementById("nameInput").value.trim() || "Your name";
//   const emailVal =
//     document.getElementById("emailInput").value.trim() || "yourname@gmail.com";

//   document.getElementById("menuName").textContent = nameVal;
//   document.getElementById("formHeaderName").textContent = nameVal;
//   document.getElementById("menuEmail").textContent = emailVal;
//   document.getElementById("formHeaderEmail").textContent = emailVal;

//   saveStatus.classList.add("is-visible");
//   setTimeout(() => saveStatus.classList.remove("is-visible"), 2200);
// });
