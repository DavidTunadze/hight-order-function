//
const price1 = parseFloat(prompt("Enter the price of item 1:"));
const quantity1 = parseInt(prompt("Enter the quantity of item 1:"));

const price2 = parseFloat(prompt("Enter the price of item 2:"));
const quantity2 = parseInt(prompt("Enter the quantity of item 2:"));

const price3 = parseFloat(prompt("Enter the price of item 3:"));
const quantity3 = parseInt(prompt("Enter the quantity of item 3:"));

const subtotal = (price1 * quantity1) + (price2 * quantity2) + (price3 * quantity3);

const taxRate = 0.055;
const tax = subtotal * taxRate;

const total = subtotal + tax;

console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(`Tax: $${tax.toFixed(2)}`);
console.log(`Total: $${total.toFixed(2)}`);