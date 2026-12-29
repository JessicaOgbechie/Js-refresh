const Transactions = [
    { category: "Groceries", amount: 42.50 },
    { category: "Transport", amount: 12.90 },
    { category: "Groceries", amount: 18.20 },
    { category: "Health", amount: 15.00 },
    { category: "Transport", amount: 9.60 },
  { category: "Entertainment", amount: 14.20 },
]
function getByCategory(list, category) { // Define a function that filters a list of transactions by category
  const result = []; // Initialize an empty array to store the filtered transactions
  for (const item of list) { // Iterate through each item in the list
    if (item.category === category) { // Check if the category of the current item matches the specified category
      result.push(item); // If it matches, add the item to the result array
    }
  }
  return result;
}
function totalFor(list) { // Define a function that calculates the total amount for a list of transactions
  let sum = 0; // Initialize a variable to keep track of the total sum
  for (const item of list) { // Iterate through each item in the list
    sum += item.amount; // Add the amount of the current item to the total sum
  }
  return sum; // Return the total sum of amounts
}

function averageFor(list) {
  if (list.length === 0) return 0; // Check if the list is empty to avoid division by zero
  return totalFor(list) / list.length; // Return the average amount for the list

}
let passed=0;
let failed=0;
function check(name, actual, expected) { // Define a function to check if the actual value matches the expected value
  if (actual === expected) { // If the actual value matches the expected value
    console.log(`✅ ${name} passed`); // Log a success message
    passed++;
  } else {
    console.log(`❌ ${name} failed`); // Log a failure message
    failed++;
  }
}
const groceries = getByCategory(Transactions, "Groceries");
const travel = getByCategory(Transactions, "Travel");

console.log(`Groceries count: ${groceries.length}`);
console.log(`Groceries total: €${totalFor(groceries).toFixed(2)}`);
console.log(`Groceries average: €${averageFor(groceries).toFixed(2)}`);
console.log(`Travel count: ${travel.length}`);
console.log(`Travel average: €${averageFor(travel).toFixed(2)}`);

const groceriesForCheck = getByCategory(Transactions, "Groceries"); // Get the list of transactions for the "Groceries" category
const travelForCheck = getByCategory(Transactions, "Travel"); // Get the list of transactions for the "Travel" category

check("Groceries count", groceriesForCheck.length, 2); // Check if the count of groceries transactions is 2
check("Groceries total", totalFor(groceriesForCheck).toFixed(2), "60.70"); // Check if the total amount for groceries transactions is 60.70
check("Groceries average", averageFor(groceriesForCheck).toFixed(2), "30.35"); // Check if the average amount for groceries transactions is 30.35
check("Travel count", travelForCheck.length, 0); // Check if the count of travel transactions is 0
check("Travel average", averageFor(travelForCheck).toFixed(2), "0.00"); // Check if the average amount for travel transactions is 0.00
console.log(`\nTest Results: ${passed} passed, ${failed} failed`); // Log the total number of passed and failed tests