function manipulatingElement()
{
    
    // newElement.innerText='sads'; // add text for the created element
    // newElement.innerHTML='<a>Link</a>Item-5'; // add text and and element tag  for the created element

let newElement=document.createElement("li"); // createlement is used to create new element

    let inputt=document.querySelector("input") // get a value from the input box
    // console.log(inputt.value); 
    newElement.innerText=inputt.value;
    // console.log(newElement);
    
  
    let olnew=document.querySelector("ol");
    //  olnew.append("Text Node",newElement);
    //  olnew.append(newElement); // able to add text and elemetn node 
    //  olnew.appendChild(newElement); //only element node
    // olnew.insertBefore(newElement,olnew.children[2]);
    // olnew.replaceChild(newElement,olnew.children[2]);
    // olnew.removeChild(olnew.children[0]); // remove from top per click

    // olnew.remove(olnew.children); // remove all list element in one click
  
    olnew.prepend(newElement);

   
}

 let col=document.querySelector("div")
 col.style.backgroundColor="red";
