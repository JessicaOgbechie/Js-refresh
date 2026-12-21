const fs = require('fs');  // Import the file system module to read files
const text = fs.readFileSync('transactions.csv', 'utf-8');// Read the contents of the 'transactions.csv' file synchronously and store it in the variable 'text'
const lines = text.trim(). split('\n');// Split the contents of the file into an array of lines, removing any leading or trailing whitespace
const totals = {};// Initialize an empty object to store the totals for each category
        let grandTotal = 0; // Initialize a variable to keep track of the grand total of all amounts
        let count = 0; // Initialize a variable to count the number of valid transactions processed
        let largesttransaction = { amount: 0, category: '' }; // Initialize an object to keep track of the largest transaction, starting with an amount of 0 and an empty category
for (let i = 1; i < lines.length; i++) {// Loop through each line of the file, starting from the second line (index 1) to skip the header
    const parts = lines[i].split(',');// Split each line into parts using a comma as the delimiter
    const category = parts[1]?.trim();// Get the category from the second part of the line and trim any whitespace
    const amount = Number(parts[2]);// Convert the third part of the line to a number and store it in the variable 'amount'
    if (!category || Number.isNaN(amount)) {// Check if the category is empty or if the amount is not a valid number
        continue;// If either condition is true, skip to the next iteration of the loop
    }
    totals[category] = (totals[category] || 0) + amount;// Add the amount to the total for the category, initializing it to 0 if it doesn't exist yet
    grandTotal += amount;// Add the amount to the grand total
    count++;// Increment the count of valid transactions
    if (amount > largesttransaction.amount) {
        largesttransaction = { amount, category };
    }
}
    for (const category in totals) {// Loop through each category in the totals object
        console.log(`${category}: ${totals[category].toFixed(2)}`);// Log the category and its total amount to the console, formatted to two decimal places
    }
    console.log(`Grand Total: €${grandTotal.toFixed(2)}`); // Log the grand total to the console, formatted to two decimal places
    console.log(`Total Transactions: ${count}`); // Log the total number of valid transactions to the console
    console.log(`Largest Transaction: €${largesttransaction.amount.toFixed(2)} (${largesttransaction.category})`); // Log the largest transaction to the console, formatted to two decimal places
    function printSummary(){
        console.log(`Summary: ${count} transactions processed with a grand total of €${grandTotal.toFixed(2)}. The largest transaction was €${largesttransaction.amount.toFixed(2)} in the category '${largesttransaction.category}'.`);
    }
    printSummary();