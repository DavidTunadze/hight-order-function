/*
//1. Given an array of numbers, use a filter to create a new array that contains only even numbers.
let numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const filtered = numberArray.filter (function (value) {
    return value % 2 === 0;
});
console.log (filtered);
*/
/*
//2. Filter users by age
let userList = [
    {name: "ana", age: 19},
    {name: "lana", age: 20},
    {name: "davit", age: 17},
    {name: "anri", age: 15},
];
const filtered = userList.filter (function (value) {
    return value.age > 18;
});
console.log (filtered);
*/
/*
//3. Filter strings by length: Given an array of strings, use a filter to create an array that contains only strings longer than 5 characters.
let userComent = [
    {coment: "abcd"},
    {coment: "abcdef"},
    {coment: "abc"},
];
const filtered = userComent.filter (function (value) {
    return value.coment.length > 5;
});
console.log (filtered);
*/
/*
//4. Double numbers: Given an array of numbers, create a new array where each number is doubled.
let number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const filtered = number.map (element => Math.pow (element, 2));
console.log (filtered);
*/
/*
//5. Given an array of user objects, create an array that returns only the user names.
let userList = [
    {
        name: "Ana",
        age: 22,
        propesion: "dessigner",
    },
    {
        name: "Tamuna",
        age: 25,
        propesion: "developer", 
    },
    {
        name: "Davit",
        age: 25,
        propesion: "Cybersecurity", 
    },
];
const filtered = userList.map (user => user.name);
console.log (filtered);
*/
/*
//6. Given an array of strings, let's create a new array where each string is converted to uppercase, i.e., uppercase letters.
let stringArray = ["a", "b", "c", "d", "e", "f"];
const upperCase = (element) => element.toUpperCase();
const stringUpper = stringArray.map (upperCase);
console.log (stringUpper);
*/
/*
//7. Find the sum of all numbers in an array of numbers. We use high-level functions.
let numberArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let total = 0;
numberArray.map (num => {
    total += num;
});
console.log (total);
*/

//8.We have an array of people's names, our goal is to create an object that will indicate how many times each name occurs in the array. For example: { "Gio": 2, "Saba": 5, "Nika": 3 }
let userNameArray = ["davit", "qeti", "lana", "davit", "vika", "gio", "qeti", "daviti"];
const dups = userNameArray.filter ((n, i) => userNameArray.indexOf(n) != i);
console.log (dups);