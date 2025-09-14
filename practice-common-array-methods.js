// Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"],          // drinks
  ["Croissant", "Muffin", "Bagel"]       // pastries
];

// Task 2: Log number of drinks and pastries
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);

// Task 3: Access Orders Using Bracket Notation (hardcoded numbers)
console.log("First drink:", orders[0][0]);
console.log("Last drink:", orders[0][2]);
console.log("First pastry:", orders[1][0]);
console.log("Last pastry:", orders[1][2]);
console.log("Second drink:", orders[0][1]);
console.log("Second pastry:", orders[1][1]);

// Task 4: Access Orders Dynamically with Variables
let row = 0;     // drinks
let item = 1;    // second drink
console.log("Selected order (drink):", orders[row][item]);

row = 1;         // pastries
item = 2;        // last pastry
console.log("Selected order (pastry):", orders[row][item]);

// Task 5: Loop through all drink orders dynamically
for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink order:", orders[0][i]);
}

// Task 6: Add a New Order & Track Length
orders[0].push("Flat White");  // add new drink
console.log("Updated number of drinks:", orders[0].length);

// Using variables with bracket notation to log dynamically
let selectedRow = 0;   // drinks
let selectedItem = 3;  // newly added drink
console.log("Selected new drink:", orders[selectedRow][selectedItem]);

selectedRow = 1;        // pastries
selectedItem = 0;       // first pastry
console.log("Selected pastry:", orders[selectedRow][selectedItem]);
