const guests = ["Emma", "Oliver", "Sophia", "James", "Isabella", "Lucas"];

const addGuestBtn = document.querySelector("#add-guest");
const removeGuestBtn = document.querySelector("#remove-guest");
const checkGuestBtn = document.querySelector("#check-guest");
const firstThreeGuestBtn = document.querySelector("#first-three-guests");
const lastTwoGuestBtn = document.querySelector("#last-two-guests");
const showAllGuestsBtn = document.querySelector("#all-guests");
const message = document.querySelector("#guest-message");
const notificationMessage = document.querySelector("#notification-message");
const guestInput = document.querySelector("#guest-input");
message.textContent = guests.join(" ");
removeGuestBtn.addEventListener("click", function () {
  const guestsIndex = guests.indexOf(guestInput.value);
  if (guests.includes(guestInput.value)) {
    // const guestsIndex = guests.indexOf(guestInput.value);
    guests.splice(guestsIndex, 1);
    message.textContent = guests.join(" ");
    console.log(guests);
    notificationMessage.textContent = "the user is removed successfully";
  } else if (guestsIndex === -1) {
    notificationMessage.textContent = "the user is not registered";
  } else {
    notificationMessage.textContent = "incorrect input";
  }
});

addGuestBtn.addEventListener("click", function () {
  console.log(guestInput.value);
  if (!guests.includes(guestInput.value)) {
    const allGuests = guests.concat(guestInput.value).join(" ");
    message.textContent = allGuests;
    notificationMessage.textContent = "the user is added successfully";
  } else if (guests.includes(guestInput.value)) {
    notificationMessage.textContent = "the user is already registered";
  } else {
    notificationMessage.textContent = "incorrect input";
  }
});
firstThreeGuestBtn.addEventListener("click", function () {
  message.textContent = guests.slice(0, 3).join(" ");
});
lastTwoGuestBtn.addEventListener("click", function () {
  message.textContent = guests.slice(-2).join(" ");
});
// this other task
const fridayMeals = [];
const weekEndMeals = [];
const weeklyMeals = [
  "Pasta",
  "Chicken Salad",
  "Vegetable Soup",
  "Rice with Vegetables",
  "Fish",
  "Pancakes",
  "Pizza",
];
const alternativeMeals = ["Omelette", "Caesar Salad", "Vegetable Curry"];
//btn
const addMealBtn = document.querySelector("#add-meal");
const removeMealBtn = document.querySelector("#remove-meal");
const replaceFridayBtn = document.querySelector("#replace-friday");
const removeWeekendBtn = document.querySelector("#remove-weekend");
const showWeekdaysBtn = document.querySelector("#show-weekdays");
const showWeekendBtn = document.querySelector("#show-weekend");
const showAllMealsBtn = document.querySelector("#show-all-meals");
const showAlternativesBtn = document.querySelector("#show-alternatives");
const addAlternativesBtn = document.querySelector("#add-alternatives");
//message
const mealList = document.querySelector("#meal-list");
const mealCount = document.querySelector("#meal-count");
const mealMessage = document.querySelector("#meal-message");
//input
const mealInput = document.querySelector("#meal-input");
const removeMealInput = document.querySelector("#remove-meal-input");

// showAllMealsBtn.addEventListener("click", function () {
//   mealList.textContent = weeklyMeals.join(" ");
//   mealCount.textContent = `Planned meals: ${weeklyMeals.length}`;
// });
// replaceFridayBtn.addEventListener("click", function () {
//   const mealIndexRemove = weeklyMeals.indexOf("Fish");
//   weeklyMeals.splice(mealIndexRemove, 1, "Vegetable Curry");
//   console.log(weeklyMeals);
//   mealList.textContent = weeklyMeals.join(" ");
//   mealCount.textContent = `Planned meals: ${weeklyMeals.length}`;
// });
// removeWeekendBtn.addEventListener("click", function () {
//   if (weeklyMeals.length > 1) {
//     weeklyMeals.splice(-2);
//     mealList.textContent = weeklyMeals.join(" ");
//     mealCount.textContent = `Planned meals: ${weeklyMeals.length}`;
//   } else {
//     mealMessage.textContent = " we can't have less the 1 meal a week";
//     mealCount.textContent = `Planned meals: ${weeklyMeals.length}`;
//   }
// });

const alternativeMealList = document.querySelector("#alternative-meal-list");

function updateMealList() {
  mealList.textContent = weeklyMeals.join(" ");
  mealCount.textContent = `Planned meals: ${weeklyMeals.length}`;
}

addMealBtn.addEventListener("click", function () {
  const newMeal = mealInput.value.trim();

  if (newMeal === "") {
    mealMessage.textContent = "Please enter a meal name";
  } else if (weeklyMeals.includes(newMeal)) {
    mealMessage.textContent = `${newMeal} is already in the list`;
  } else {
    weeklyMeals.push(newMeal);
    mealMessage.textContent = `${newMeal} was added successfully`;
    mealInput.value = "";
  }
  updateMealList();
});

removeMealBtn.addEventListener("click", function () {
  const mealToRemove = removeMealInput.value.trim();

  if (mealToRemove === "") {
    mealMessage.textContent = "Please enter a meal to remove";
    return;
  }

  const mealIndex = weeklyMeals.indexOf(mealToRemove);

  if (mealIndex === -1) {
    mealMessage.textContent = `${mealToRemove} is not in the list`;
  } else {
    weeklyMeals.splice(mealIndex, 1);
    mealMessage.textContent = `${mealToRemove} was removed successfully`;
    removeMealInput.value = "";
  }
  updateMealList();
});

showWeekdaysBtn.addEventListener("click", function () {
  const weekdayMeals = weeklyMeals.slice(0, 5);
  mealList.textContent = weekdayMeals.join(" ");
});

showWeekendBtn.addEventListener("click", function () {
  const weekendMeals = weeklyMeals.slice(-2);
  mealList.textContent = weekendMeals.join(" ");
});


addAlternativesBtn.addEventListener("click", function () {
  const combinedMeals = weeklyMeals.concat(alternativeMeals);

  weeklyMeals.splice(0);
  weeklyMeals.push(combinedMeals.join(" "));

  updateMealList();
  mealMessage.textContent = "Alternative meals were added successfully";



}
// });   document.createElement("p") ***********
// showAlternativesBtn.addEventListener("click", function () {
//   alternativeMealList.textContent = "";
//   for (const meal of alternativeMeals) {
//     const p = document.createElement("p");
//     p.textContent = meal;
//     alternativeMealList.appendChild(p);
//   }
// });
// const products = [
//   "Laptop",
//   "Keyboard",
//   "Mouse",
//   "Monitor",
//   "Headphones",
//   "Webcam",
//   "Microphone",
//   "Tablet",
// ];

// const orderIds = [1045, 1046, 1047, 1048, 1049, 1050, 1051, 1052];

// const productPrices = [1200, 75, 35, 450, 120, 65, 90, 600];

// const customerNames = [
//   "Olivia",
//   "James",
//   "Sophia",
//   "William",
//   "Emma",
//   "Benjamin",
//   "Charlotte",
// ];

// const featuredProducts = products.slice(0, 3);
// const computerAccessories = products.slice(1, 4);
// const lastThreeProducts = products.slice(-3);
// const productsWithoutFirst = products.slice(1);
// const middleProducts = products.slice(2, 6);

// console.log({
//   featuredProducts,
//   computerAccessories,
//   lastThreeProducts,
//   productsWithoutFirst,
//   middleProducts,
// });

// const recentOrders = orderIds.slice(-3);
// const firstPageOrders = orderIds.slice(0, 4);
// const secondPageOrders = orderIds.slice(4, 8);
// const ordersWithoutLatest = orderIds.slice(0, -1);
// const selectedOrders = orderIds.slice(2, 5);

// console.log({
//   recentOrders,
//   firstPageOrders,
//   secondPageOrders,
//   ordersWithoutLatest,
//   selectedOrders,
// });

// const lastCustomer = customerNames.slice(-1);
// const lastFourCustomers = customerNames.slice(-4);

// console.log({
//   lastCustomer,
//   lastFourCustomers,
// });

// const budgetPrices = productPrices.slice(0, 3);
// const mediumPrices = productPrices.slice(3, 6);
// const lastTwoPrices = productPrices.slice(-2);
// const pricesWithoutFirst = productPrices.slice(1);
// const middlePrices = productPrices.slice(2, 6);

// console.log({
//   budgetPrices,
//   mediumPrices,
//   lastTwoPrices,
//   pricesWithoutFirst,
//   middlePrices,
// });

// function getFeaturedProducts(items) {
//   return items.slice(0, 3);
// }

// function getRecentOrders(orders) {
//   return orders.slice(-3);
// }

// function getItemsBetween(items, startIndex, endIndex) {
//   return items.slice(startIndex, endIndex);
// }

// function removeFirstItem(items) {
//   return items.slice(1);
// }

// console.log("getFeaturedProducts:", getFeaturedProducts(products));
// console.log("getRecentOrders:", getRecentOrders(orderIds));
// console.log("getItemsBetween:", getItemsBetween(products, 1, 4));
// console.log("removeFirstItem:", removeFirstItem(productPrices));

// function getPageItems(items, page, itemsPerPage) {
//   const startIndex = (page - 1) * itemsPerPage;
//   const endIndex = startIndex + itemsPerPage;
//   return items.slice(startIndex, endIndex);
// }

// console.log(getPageItems(products, 1, 3));
// console.log(getPageItems(products, 2, 3));
// console.log(getPageItems(products, 3, 3));
