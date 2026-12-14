const name = "Malti"
const repoCount = 50

// console.log(name + repoCount = "Value"); not mostly used method


console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('Clash-Of-Clans')

console.log(gameName[0]);
console.log(gameName.__proto__);


console.log(gameName.length);
console.log(gameName.toUpperCase);
console.log(gameName.charAt(3));
console.log(gameName.charAt(2));
console.log(gameName.indexOf('s'));

const newString = gameName.substring(0,4) // substring ma chai yesare lidaina (-9, 6)
console.log(newString);

const nextString = gameName.slice(-9, 6)
console.log(nextString);

const thirdString = " Malti "
console.log(thirdString);
console.log(thirdString.trim());

const url = "https://google.com/?zx=1797227039707"

console.log(url.replace('?', '-')); 
console.log(url.includes('shreya'));
console.log(gameName.split('-'));

