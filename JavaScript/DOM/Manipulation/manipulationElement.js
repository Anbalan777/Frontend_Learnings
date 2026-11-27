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
   
    olnew.appendChild(newElement);
}

