//პროექტი 22 - Computing Simple Interest - მარტივი პროცენტის გამოთვლა
let principalAmount = prompt ("Enter principal amount");
let annualInterest = prompt ("Enter annual interest");
let numberYears = prompt ("Enter number of years");

const numbers = [principalAmount, annualInterest, numberYears].map (parseFloat); //Convert a number received as a string to a numeric format
const simpleInterestCalculator = numbers[0] * (1 + (numbers[1] / 100) * numbers[2]);

console.log (`After ${numberYears} years at ${annualInterest}% the investment will be worth $${simpleInterestCalculator}`);