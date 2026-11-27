//Parent

function Traversingparent()
{
let getparent=document.querySelector(".child1");
console.log(getparent.parentElement); 
console.log(getparent.parentNode);

let gethtmlparent=document.querySelector("html");
console.log(gethtmlparent.parentElement);
console.log(gethtmlparent.parentNode);

}
// Node -->Element Node , text node, attribute node, document node

function selectchild()
{
    let getchild=document.querySelector(".parent");
    console.log(getchild.childElementCount); // get the child element count 
    console.log(getchild.childNodes ); // its provide the element and text
    console.log(getchild.children ); // its provide the element 
    console.log(getchild.firstChild ); // its provide the first text 
    console.log(getchild.firstElementChild ); // its provide the first element 
    console.log(getchild.lastChild ); // its provide the last text 
    console.log(getchild.lastElementChild ); // its provide the last element 
}

// Siblings

function selectSiblings()
{
    let child1=document.querySelector(".child2");
    console.log(child1.nextSibling); // select next after the current node if its text or element node 
    console.log(child1.nextElementSibling)//select the next element 
    console.log(child1.previousSibling); // select next after the current node if its text or element node 
    console.log(child1.previousElementSibling) //
}
