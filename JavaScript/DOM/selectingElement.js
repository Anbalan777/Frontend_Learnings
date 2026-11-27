console.log(document) 

let head= document.getElementsByTagName("h1");
let para1=document.getElementsByClassName("para1")
let para2=document.getElementById("para1")

console.log(head)
console.log(para2);

let name=document.getElementsByName("input-1")
console.log(name[0])

let selectone=document.querySelector("h1");
let selectonee=document.querySelector(".para1"); // using class name start with .
let selectoe=document.querySelector("#para1"); // using id for select the tag
let multielement=document.querySelectorAll(".para1");
console.log(selectone);
console.log(selectonee);
console.log(selectoe);
console.log(multielement[0].innerHTML);

let newelement= document.createElement("h1");
newelement.innerText="xcvhbjlmk;,"
document.body.append(newelement)
console.log(newelement);