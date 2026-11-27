
let num='23';

let num1=Number(num);
console.log(num1);

let snum=String(num1);
console.log(snum);

let bool=true;
let bool1=Number(bool);
console.log(bool1); 

let bool2=String(bool1);    
console.log(bool2);


// console.log(true + 5);  // 6 
// console.log(false + 5); // 5
// let a = "10";
// let b = 5;

// console.log(a - b);

let a = "10";
let b = 20;

console.log(a + b);

console.log(Number("25.75"));     // 25.75
console.log(parseInt("25.75"));   // 25
console.log(parseFloat("25.75")); // 25.75

console.log(Number("25abc"));     // NaN
console.log(parseInt("25abc"));   // 25
console.log(parseFloat("25.5abc"));// 25.5

let n=23.3432423432;
console.log(n.toFixed(2)); // toFixed() method is used to round the number to the specified number of decimal places and returns a string representation of the number.