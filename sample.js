// Sample: common array methods
// Run with: node sample.js

const fruits = ["Apple", "Banana", "Cherry", "Mango", "Orange"];
const prices = [3, 1, 5, 4, 2];

// --- Adding and removing ---
const moreFruits = [...fruits];
moreFruits.push("Kiwi"); // add to the end
moreFruits.unshift("Grape"); // add to the start
console.log("push/unshift:", moreFruits);

moreFruits.pop(); // remove from the end
moreFruits.shift(); // remove from the start
console.log("pop/shift:", moreFruits);

// --- Finding ---
console.log("includes Mango:", fruits.includes("Mango"));
console.log("indexOf Cherry:", fruits.indexOf("Cherry"));
console.log("indexOf Pear (missing):", fruits.indexOf("Pear"));

// --- slice (copy, original unchanged) ---
console.log("slice(0, 2):", fruits.slice(0, 2));
console.log("slice(-2):", fruits.slice(-2));
console.log("original after slice:", fruits);

// --- splice (changes the original) ---
const basket = [...fruits];
basket.splice(1, 1); // remove 1 item at index 1
console.log("splice remove:", basket);
basket.splice(2, 0, "Peach"); // insert at index 2
console.log("splice insert:", basket);
basket.splice(0, 1, "Pear"); // replace item at index 0
console.log("splice replace:", basket);

// --- concat and join ---
const tropical = ["Pineapple", "Papaya"];
console.log("concat:", fruits.concat(tropical));
console.log("join:", fruits.join(", "));

// --- Looping and transforming ---
fruits.forEach((fruit, i) => console.log(`${i + 1}. ${fruit}`));

const upper = fruits.map((fruit) => fruit.toUpperCase());
console.log("map:", upper);

const cheap = prices.filter((price) => price <= 3);
console.log("filter (<= 3):", cheap);

const total = prices.reduce((sum, price) => sum + price, 0);
console.log("reduce (total):", total);

const firstExpensive = prices.find((price) => price > 3);
console.log("find (> 3):", firstExpensive);

console.log("some > 4:", prices.some((p) => p > 4));
console.log("every > 0:", prices.every((p) => p > 0));

// --- Sorting (copy first so the original stays the same) ---
const sortedPrices = [...prices].sort((a, b) => a - b);
console.log("sorted prices:", sortedPrices);
console.log("reversed fruits:", [...fruits].reverse());
