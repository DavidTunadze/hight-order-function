//პროექტი 23 - Determining Compound Interest - რთული პროცენტის გამოთვლა
//A = P(1 + r/n)nt
let principal = prompt ("Principal");  //P
let annualInterestRate = prompt ("Annual Interest Rate"); //R
let numberYears = prompt ("Number of Years"); //T
let interestAccrualYear = prompt ("Interest Compounded Per Year"); //N

const numbers = [principal, annualInterestRate, numberYears, interestAccrualYear].map (parseFloat);
const result = numbers[0] * Math.pow((1 + (numbers[1] / 100) / numbers[3]), numbers[3] * numbers[2]);

console.log (`${principal} invested at ${annualInterestRate} for ${numberYears} years compound ${interestAccrualYear} times per year is $${result}`)