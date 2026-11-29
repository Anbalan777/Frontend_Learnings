import React from "react";
import styled from 'styled-components'
import Counterapp from "./Counterapp";
let Button=styled.button
  `background-color:blue;
  color:white;
  width:100px;
  height:50px;
  `
  let NewButto=styled(Button)
  `
  box-shadow:5px 5px 5px black;
 
  `
  let user ="Kesavan"
  
const Content = () => {
  let headingStyle={backgroundColor:"red",color:"White",padding :"20px", boxShadow:"10px 10px 20px black"}

  
  function printsomething(e)
  {
    console.log(e.target);
    console.log("This HFT Game");
  }
    function printsomething1(user,event)
  {
    console.log(event.target.innerText);

    console.log(`This is ${user}`);
  }
  function  change_trainner()
  {
    user ="Athis";
    console.log(user);

  }
  
  function  change_trainner1()
  {
    user ="Karan";
    console.log(user);
    
  }

  return (
    <main>
      <h1 style={headingStyle}>Main Content </h1>
      {/* <Button onClick={(e)=>{printsomething1("Karan",e)}}>Click me</Button>
      <NewButto onClick={printsomething}>Click me</NewButto> */}
<br/>
      <Button onClick={change_trainner}>Trainner 1</Button><br/>
      <Button onClick={change_trainner1}>Trainner 2</Button>
      <Counterapp/>
      
    </main>
  );
};

export default Content;
