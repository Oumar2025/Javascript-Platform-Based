// week-1/assignment/app.js
// Platform-Based Programming - Week 1 Assignment
// Student: Oumarou Fofana
// Lecturer: Nugraha, M.Kom

const moment = require('moment');

console.log("=== Age Calculator ===\n");

// Get birthdate from command line or use default
const birthdateInput = process.argv[2] || "2003-04-05";

// Validate the date format
const birthdate = moment(birthdateInput, "YYYY-MM-DD", true);
if (!birthdate.isValid()) {
    console.log("❌ Invalid date format. Please use: YYYY-MM-DD");
    console.log("Example: node app.js 1998-05-15");
    process.exit(1);
}

const today = moment();

// Calculate age in years, months, and days
const years = today.diff(birthdate, 'years');
const afterYears = birthdate.clone().add(years, 'years');
const months = today.diff(afterYears, 'months');
const afterMonths = afterYears.clone().add(months, 'months');
const days = today.diff(afterMonths, 'days');

// Display results
console.log("📊 CALCULATION RESULTS:");
console.log(`Birthdate: ${birthdate.format("MMMM Do, YYYY")}`);
console.log(`Today: ${today.format("MMMM Do, YYYY")}`);
console.log(`\n🎉 You are ${years} years, ${months} months, and ${days} days old!`);