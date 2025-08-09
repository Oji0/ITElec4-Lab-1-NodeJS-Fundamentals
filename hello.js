console.log("Hello, Node.js!");

/*
const studentName = "Prince";
console.log(`Student name : ${studentName}`); //for inline concatination
console.log("Student name length:", studentName); //for string
console.log('Student name' + ':' + studentName);

let age = 20;
console.log(`Student age: ${age}`);

let isEnrolled = true;
let hasEnrolled = false;
*/

const studentDetails = {
    id: 1600018131,
    name: "Prince Luis D. Tomilluso",
    section: "IT4C",
    hobbies: ["Crochet", "Sleeping", "Eating"],
    isGraduated: false
};

console.log("Student ID: " +studentDetails.id);
console.log("Student Name: " + studentDetails.name);
console.log("Student Section: " + studentDetails.section);
console.log("Is Student Graduated: " + studentDetails.isGraduated);
console.log("Student Hobbies: " + studentDetails.hobbies);

//Array of fruits
/*
const fruits = ["Apple", "Banana", "Cherry", "Orange", "Grapes"];
console.log(fruits[1]);
*/

let num = 5;
let strNum = "5";

console.log(num == strNum);
console.log(num === strNum);

/*
function greet(name, age){
    return `Hello, ${name}!, age ${age}`;
}

function display(){
    console.log("Display function called");
}

console.log(greet("Alice"));
console.log(greet("Alice", 25));
*/

function sum(firstNumber, secondNumber){
    return firstNumber + secondNumber;
}


const add = (a,b) => {
    return a + b;
};


const subtract = (a,b) => a - b;
console.log(add(10, 5))
console.log(subtract(10, 5));