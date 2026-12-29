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
function totalFor(list) {
  let sum = 0;
  for (const item of list) {
    sum += item.amount;
  }
  return sum;
}

function averageFor(list) {
  if (list.length === 0) return 0;
  return totalFor(list) / list.length;
}
const groceries = getByCategory(Transactions, "Groceries");
const travel = getByCategory(Transactions, "Travel");

console.log(`Groceries count: ${groceries.length}`);
console.log(`Groceries total: €${totalFor(groceries).toFixed(2)}`);
console.log(`Groceries average: €${averageFor(groceries).toFixed(2)}`);
console.log(`Travel count: ${travel.length}`);
console.log(`Travel average: €${averageFor(travel).toFixed(2)}`);