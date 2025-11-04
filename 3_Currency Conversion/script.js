//პროექტი 21 - Currency Conversion - ვალუტის კონვერტაცია
let input_eur = prompt ("Enter the amount of euros you want to convert into dollars.");
let eur_curs = prompt ("Enter the current exchange rate from Euro to Dollar.");
let usd_curs = 2.71; //Current exchange rate of the dollar

const number = [input_eur, eur_curs].map (parseFloat); //Converting a number received as a string to a numeric format 
const result = number.reduce ((a, b) => a * b);
let division = result / usd_curs;

console.log (`${input_eur} euros at an exchange rate of ${eur_curs} is ${division} U.S dollars`);