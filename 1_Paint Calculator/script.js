// Project 19 - Paint Calculator
let dimensions = prompt ('Enter the length and width of the room in feet.'); //Getting the length and width of a room from the user
let division = dimensions.split (" "); //Separating strings and numbers
const filtered = division.filter (item => !isNaN (item)); //Filter and leave only numbers
//const rounding = filtered.map (num => Math.ceil (num)); //Rounding to the next number
const unifaction = filtered.reduce ((acc, num) => acc  * num); //Taking the square of two numbers

function calculation (element) {
    let galleonSquareFeet = 0.0029; //Gallons per square foot
    let multipleic = galleonSquareFeet * element; //Calculate how many gallons are needed per given square foot.
    const rouding = Math.ceil (multipleic); 

    return rouding;
}
console.log (`${unifaction} To cover a square foot  ${calculation (unifaction)} You need to buy a gallon of paint.`);