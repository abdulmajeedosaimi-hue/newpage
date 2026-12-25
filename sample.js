const contactList = document.querySelector(".contact-list");
const contactListParent = contactList.parentNode;
const contactChildren = contactList.children;
const firstContact = contactList.firstElementChild;
const lastContact = contactList.lastElementChild;
const secondContact = contactList.firstElementChild.nextElementSibling;
const previousContact = secondContact.previousElementSibling;
const nextContact = secondContact.nextElementSibling;
const firstContactInfo = firstContact.querySelector(".contact-info");
const firstContactParent = firstContactInfo.parentElement;

console.log({
  contactList,
  contactListParent,
  contactChildren,
  firstContact,
  lastContact,
  secondContact,
  previousContact,
  nextContact,
  firstContactInfo,
  firstContactParent,
});

function updateContactCount() {
  const list = document.querySelector(".contact-list");
  const contactCount = document.querySelector(".contact-count");
  const totalContacts = list.children.length;

  contactCount.textContent = `Total contacts: ${totalContacts}`;
}

const nameInput = document.querySelector("#name-input");
const phoneInput = document.querySelector("#phone-input");
const addButton = document.querySelector("#add-button");

addButton.addEventListener("click", function () {
  const name = nameInput.value;
  const phone = phoneInput.value;

  if (!name || !phone) {
    return;
  }

  const contactItem = document.createElement("li");
  contactItem.classList.add("contact-item");

  const contactInfo = document.createElement("div");
  contactInfo.classList.add("contact-info");

  const nameHeading = document.createElement("h3");
  nameHeading.textContent = name;

  const phoneParagraph = document.createElement("p");
  phoneParagraph.textContent = phone;

  contactInfo.append(nameHeading, phoneParagraph);

  const contactActions = document.createElement("div");
  contactActions.classList.add("contact-actions");

  const favoriteButton = document.createElement("button");
  favoriteButton.classList.add("favorite-button");
  favoriteButton.textContent = "Favorite";

  const removeButton = document.createElement("button");
  removeButton.classList.add("remove-button");
  removeButton.textContent = "Remove";

  contactActions.append(favoriteButton, removeButton);

  contactItem.append(contactInfo, contactActions);
  contactList.append(contactItem);

  nameInput.value = "";
  phoneInput.value = "";

  updateContactCount();
});

const favoriteList = document.querySelector(".favorite-list");

// contactList.addEventListener("click", (event) => {
//   const clickedButton = event.target;

//   if (clickedButton.classList.contains("remove-button")) {
//     const contactActions = clickedButton.parentNode;
//     const contactItem = contactActions.parentNode;

//     contactItem.remove();
//     updateContactCount();
//   }

//   if (clickedButton.classList.contains("favorite-button")) {
//     const contactItem = clickedButton.parentNode.parentNode;
//     const contactName = contactItem.querySelector("h3").textContent;
//     const contactPhone = contactItem.querySelector("p").textContent;

//     const favoriteItem = document.createElement("li");
//     favoriteItem.textContent = `${contactName} — ${contactPhone}`;

//     favoriteList.append(favoriteItem);
//     contactItem.remove();
//     updateContactCount();
//   }
// });

const clearFavoritesButton = document.querySelector("#clear-favorites");

clearFavoritesButton.addEventListener("click", function () {
  favoriteList.innerHTML = "";
});

const contactsSection = document.querySelector(".contacts-section");
const sectionInnerHTML = contactsSection.innerHTML;
const sectionTextContent = contactsSection.textContent;

console.log("innerHTML:", sectionInnerHTML);
console.log("textContent:", sectionTextContent);

const showTipButton = document.querySelector("#show-tip");

if (showTipButton) {
  showTipButton.addEventListener("click", function () {
    const existingTip = contactsSection.querySelector(".phone-tip");

    if (!existingTip) {
      const tipHTML = `
        <p class="phone-tip">
          Keep your contacts organized and up to date!
        </p>
      `;
      contactsSection.insertAdjacentHTML("beforeend", tipHTML);
    }
  });
}
// // Sample: common array methods
// // Run with: node sample.js

// const fruits = ["Apple", "Banana", "Cherry", "Mango", "Orange"];
// const prices = [3, 1, 5, 4, 2];

// // --- Adding and removing ---
// const moreFruits = [...fruits];
// moreFruits.push("Kiwi"); // add to the end
// moreFruits.unshift("Grape"); // add to the start
// console.log("push/unshift:", moreFruits);

// moreFruits.pop(); // remove from the end
// moreFruits.shift(); // remove from the start
// console.log("pop/shift:", moreFruits);

// // --- Finding ---
// console.log("includes Mango:", fruits.includes("Mango"));
// console.log("indexOf Cherry:", fruits.indexOf("Cherry"));
// console.log("indexOf Pear (missing):", fruits.indexOf("Pear"));

// // --- slice (copy, original unchanged) ---
// console.log("slice(0, 2):", fruits.slice(0, 2));
// console.log("slice(-2):", fruits.slice(-2));
// console.log("original after slice:", fruits);

// // --- splice (changes the original) ---
// const basket = [...fruits];
// basket.splice(1, 1); // remove 1 item at index 1
// console.log("splice remove:", basket);
// basket.splice(2, 0, "Peach"); // insert at index 2
// console.log("splice insert:", basket);
// basket.splice(0, 1, "Pear"); // replace item at index 0
// console.log("splice replace:", basket);

// // --- concat and join ---
// const tropical = ["Pineapple", "Papaya"];
// console.log("concat:", fruits.concat(tropical));
// console.log("join:", fruits.join(", "));

// // --- Looping and transforming ---
// fruits.forEach((fruit, i) => console.log(`${i + 1}. ${fruit}`));

// const upper = fruits.map((fruit) => fruit.toUpperCase());
// console.log("map:", upper);

// const cheap = prices.filter((price) => price <= 3);
// console.log("filter (<= 3):", cheap);

// const total = prices.reduce((sum, price) => sum + price, 0);
// console.log("reduce (total):", total);

// const firstExpensive = prices.find((price) => price > 3);
// console.log("find (> 3):", firstExpensive);

// console.log("some > 4:", prices.some((p) => p > 4));
// console.log("every > 0:", prices.every((p) => p > 0));

// // --- Sorting (copy first so the original stays the same) ---
// const sortedPrices = [...prices].sort((a, b) => a - b);
// console.log("sorted prices:", sortedPrices);
// console.log("reversed fruits:", [...fruits].reverse());
