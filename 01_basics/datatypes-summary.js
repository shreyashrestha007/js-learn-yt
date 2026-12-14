//Primitive

// 7 types : String, NUmber, Boolean, null, undefined, symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail; //vaue is undefined 

const id = Symbol('123') 
const valueID = Symbol('123')

console.log(id === valueID); // Symbol usee garepachi vallue same pass garepani bhitra ko value same hudaina

const bigNum = 345678909876543n // last ma n rakhey pachi big int bancha

//Reference (or Non-primitive)

//Array, Objects, Functions, 

const color = ["red", "blue", "orange"];
let myObj = {
    name: "shreya",
    age: 23,
}

const myFunction = function (){
    console.log("Hello World");
}


