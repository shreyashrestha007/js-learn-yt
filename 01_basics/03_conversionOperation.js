let score = "33hasb"

//console.log(typeof score);
//console.log(typeof (score));

let valueInNumber = Number(score) 
//console.log(typeof valueInNumber); 
//console.log(valueInNumber) 
     /*score is not purely number so when converted in 
     number it gets converted 
      but print garera herda NaN dekhaucha
       */

// "33" =>33
//"33abc" => Nan
//true => 1; false => 0

let isLoggedIn =1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)

//1 => true; 0 => false
// "" => false
//"daisy" => true 


// try these seperately too
/*
let isLoggedIn = null

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)
*/

/*
let isLoggedIn = undefined

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)
*/

/*
let isLoggedIn = "Daisy"

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)
*/

//let ranNumber = 47

//let stringNumber = String(ranNumber)
//console.log(stringNumber);
//console.log(typeof stringNumber);

// ******************************OPERATIONS *************************************

let value = 2
let negNum = -value
console.log(negNum);

// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**2);
// console.log(2/3);
// console.log(2%2);

let str1 = "Shreya"
let str2 = " Shrestha"

let str3 = str1 + str2
// console.log(str3);

// // console.log("1" + 2);
// // console.log(1 + "2");
// // console.log("1" + "2");
// // console.log("1" + 2 + 2);
// // console.log(1 + 2 + "2");

// console.log((3+4)*5);

// console.log(+true);
// console.log(+"");
 
let prefixCount = 100
++prefixCount;
console.log(prefixCount);

// let postfixCount = 100
// postfixCount++;
// console.log(postfixCount);

// let x=4 //post & prefix to learn in js mdn
// const y= x++;
// console.log(y);