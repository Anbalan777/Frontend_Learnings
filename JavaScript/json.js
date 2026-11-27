let a={name:"Anbalan",age:25,city:"Covai"};

console.log(JSON.stringify(a));
console.log(typeof JSON.stringify(a));

let b= '{"Name":"Anbalan","Age":25}';

console.log(typeof(JSON.parse(b)));
console.log((JSON.parse(b)));


// Date ad time
let date=new Date(); // Current date and time
let date1=new Date('2006-06-22'); // custom date and time
console.log(date1);

console.log(date1.getDay());
console.log(date1.getMonth());
console.log(date1.getDate());
console.log(date1.getMonth());

