// Number datatype
let infi=Infinity;
let neginfi=-Infinity;
let nan=NaN;

nan=NaN+23; // if you add any number to NaN it will return NaN
console.log(nan);

nan=NaN**0; // if you poweer of zero it will return 1
console.log(nan);
console.log(typeof(infi)); // max positive value
console.log(typeof(neginfi)); // max negative value
console.log(infi);

console.log(1/0);

//Trivia question
let sum=543+235;

console.log(typeof(sum));
console.log("------------------------------------------------------------   ---------------------------------------------------");

//BigInt datatype - if need to large than 2^53-1 then we can use BigInt datatype
//2**53-1=9007199254740991
console.log(2**53-1+1);
console.log(2**53-1+2);
 let bigInt=9007199254740991n+1n; // we can use n at the end of the number to make it BigInt and if we want to add two BigInt we need to use n at the end of both numbers
 console.log(typeof(bigInt));

 // Trivia question
 let onetoten=12345678910n;
 onetoten=onetoten+20062006n;
 console.log(onetoten);

 // String Datatype
 let intro ="Hello, World!"; 
 let channel="JavaScript";
 let quote='I am a "JavaScript" developer'; // we can use single quote or double quote for string

 let embed=`I am a ${channel} developer`; // we can use backtick for string and we can embed variable in string using ${variable name}
 let embed1=`sum is ${34+3} developer`; // we can use backtick for string and we can embed variable in string using ${variable name}
 console.log(embed);
 console.log(embed1);
 // Trivia question
 let name ="Anbalan";
 let embed2=`My name is ${name}`;
 console.log(embed2);