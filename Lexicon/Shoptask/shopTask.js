"use strict";
console.log("JS Loaded");

let products = new Set();
let count = 0;
let prodMap = new Map();
let prodTotal = [0, 0, 0, 0, 0];
let priceArr = [];
let total = 0;

function store() {
  let testInput = document.getElementById("num1").value;
  if (testInput !== undefined && !products.has(testInput) && count < 5) {
    products.add(testInput);
    document.getElementById("num1").value = "";
    count++;
    if (count === 5) {
      document.getElementById("productDiv").classList.remove("hidden");
      document.getElementById("storeTop").classList.add("hidden");
      showProd();
    }
  } else {
    console.log("USER ERROR Product already exists!");
  }
}

const input = document.getElementById("num1");
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    store();
  }
});

function showProd() {
  let productList = [...products];
  for (let i = 0; i < productList.length; i++) {
    document.getElementById(`prod${i + 1}`).innerHTML = productList[i];
  }
}

function setPrice() {
  let prodArr = [...products];

  for (let i = 1; i <= 5; i++) {
    priceArr.push(document.getElementById(`price${i}`).value);
  }
  prodMap = new Map(prodArr.map((name, i) => [name, priceArr[i]])); //Had to borrow chatgpt for this one. Memo: practice this
  buildShop(prodMap);
}

function buildShop(products) {
  [...products].forEach(([name, price], i) => {
    document.getElementById(`prodLabel${i + 1}`).textContent = ` `;
    document.getElementById(`prod${i + 1}`).textContent =
      `${name}: ${price} kr`;
    document.getElementById(`price${i + 1}`).value = 0;
    document.getElementById(`priceButton`).classList.add("hidden");
  });
}

function setQuantity() {
  let prodCount = [0, 0, 0, 0, 0];
  for (let i = 1; i <= 5; i++) {
    prodCount[i - 1] = document.getElementById(`price${i}`).value;
    document.getElementById(`price${i}`).value = 0;
  }
  for (let i = 0; i < 5; i++) {
    prodTotal[i] = Number(prodTotal[i]) + Number(prodCount[i]);
  }
  updateTotal();
}

function updateTotal() {
  document.getElementById(`totalCost`).classList.remove("hidden");

  let test = [0, 0, 0, 0, 0];
  for (let i = 0; i < 5; i++) {
    test[i] = priceArr[i] * prodTotal[i];
    total += Number(test[i]);
  }
  document.getElementById(`totalCost`).innerHTML = `TOTAL COST: ${total}`;
  document.getElementById(`checkoutCost`).innerHTML = `TOTAL COST: ${total}`;
}
const checkout = () => {
  document.getElementById(`productDiv`).classList.add("hidden");
  document.getElementById(`checkoutDiv`).classList.remove("hidden");
  document.getElementById(`priceButton`).classList.add("hidden");
  document.getElementById(`checkoutCost`).classList.remove("hidden");
  payHandler();
};

const payHandler = () => {
  let payment = Number(document.getElementById("paymentAmount").value);
  if (payment < total) {
    console.log("Nope, give me more cash you bum");
  } else if (payment === total) {
    console.log(payment.type);
    console.log(total.type);
    console.log("Good boy, right on the money");
  } else {
    let change = payment - total;
    console.log("your change is: " + change);
  }
};
/*
button.addEventListener("click", () => {
    const amountToAdd = Number(field.value);
    field.value = 0; // reset field after using it
    console.log(`Added ${amountToAdd} items for product ${i}`);
});
/*User input 5 products and store them in a set.
 Make sure if user reenters the product it should not be added to Set. <--- this is default behavior
Use a loop to display every product and ask user to enter the price for it. Store the product and price in a Map.
Design a menu to display all product names and price from the map

Once product is selected – ask for the quantity
Then calculate the total cost of the product.

Check if the user wants to proceed to purchase again or to check out.
If purchase is selected repeat task 2
If the checkout option is selected display the total price of all purchases.
Ask user to enter the price to pay.
In case the user has paid more than the total purchase price then display the return amount.
Display the most expensive product and the least expensive product from purchased products
Optional: display the return cost in following format based on the return price
 1000  X  number of laps (1, 2 or more)
 500 X number of laps
200 X number of laps
100 X number of laps
50 X number of laps
20 X number of laps
10 X number of laps
5 X number of laps
2 X number of laps
1 X number of laps  */
