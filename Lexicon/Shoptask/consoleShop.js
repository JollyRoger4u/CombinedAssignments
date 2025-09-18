const prompt = require("prompt-sync")({ sigint: true });


const products = new Set();
const productPrices = new Map();
const purchases = new Map();

function getProducts() {
    while (products.size < 5) {
        const name = prompt(`Enter product name (${products.size + 1}/5): `).trim();
        if (name) products.add(name);
    }
}

function getPrices() {
    for (let product of products) {
        const price = Number(prompt(`Enter price for ${product}: `));
        productPrices.set(product, price);
    }
}

function showMenu() {
    console.log("\nAvailable products:");
    for (let [name, price] of productPrices) {
        console.log(`${name}: ${price} kr`);
    }
}

function buyProduct() {
    showMenu();
    const choice = prompt("Enter product name to buy: ");
    if (!productPrices.has(choice)) {
        console.log("Invalid product.");
        return;
    }

    const quantity = Number(prompt("Enter quantity: "));
    if (quantity <= 0) {
        console.log("Invalid quantity.");
        return;
    }

    purchases.set(choice, (purchases.get(choice) || 0) + quantity);
}

function shoppingLoop() {
    let shopping = true;
    while (shopping) {
        buyProduct();
        const again = prompt("Buy more? (y/n): ").toLowerCase();
        shopping = again === "y";
    }
}

function calculateTotal() {
    let total = 0;
    for (let [prod, qty] of purchases) {
        total += qty * productPrices.get(prod);
    }
    return total;
}

function findMostAndLeastExpensive() {
    let most = null, least = null;
    for (let prod of purchases.keys()) {
        const price = productPrices.get(prod);
        if (!most || price > productPrices.get(most)) most = prod;
        if (!least || price < productPrices.get(least)) least = prod;
    }
    return { most, least };
}

function giveChange(amount) {
    const notes = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];
    console.log("\nChange breakdown:");
    for (let note of notes) {
        const count = Math.floor(amount / note);
        if (count > 0) {
            console.log(`${note} x ${count}`);
            amount %= note;
        }
    }
}

getProducts();
getPrices();
shoppingLoop();

const total = calculateTotal();
console.log(`\nTotal cost: ${total} kr`);

const paid = Number(prompt("Enter amount paid: "));
let change = paid - total;

console.log(`Change: ${change} kr`);
giveChange(change);

const { most, least } = findMostAndLeastExpensive();
console.log(`Most expensive: ${most}`);
console.log(`Least expensive: ${least}`);