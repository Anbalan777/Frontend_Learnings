import { useState } from "react";

import "./App.css";
// import React from "react";
import{Fragment}from "react";

function user()
{
  return "kesavan",546,true,"sdfd";
}
let author="Saravanakumar";
let isLogged=true;
console.log(user());
// function App() {
//   const [count, setCount] = useState(0);
//   // htlm attributes are in jsx we called propery (props)
//   return (
//     <div className="container"> 
     
//       <h1 style={{backgroundColor:"red", padding: "20px"} }>React JSX</h1>
//            <div>
//       <h1>JSX Javascript - XML</h1>
//       <label htmlFor="user">UserName : </label>
//       <input type="text" id="user"/>
//       {/* <button onClick={newgun}></button> */}
//       <br/>
//       {
//         isLogged && <p>Welcome to Our Website</p> // Conditional Rendering
//       }
//       <p>{author}</p>
//     </div>
//     </div>
//   );

function App() {
  const [count, setCount] = useState(0);
  // htlm attributes are in jsx we called propery (props)
  return (
    // This is a Fragment (its avoid to create unnesscery element nodes)
    //<></> // can't able to use any attribut or props in the fragment tag wrong(  <Fragment style={{backgroundColor:"red", padding: "20px"} }> except key props )
    <Fragment> 
     
      <h1 style={{backgroundColor:"red", padding: "20px"} }>React JSX</h1>
           <div>
      <h1>JSX Javascript - XML</h1>
      <label htmlFor="user">UserName : </label>
      <input type="text" id="user"/>
      {/* <button onClick={newgun}></button> */}
      <br/>
      {
        isLogged && <p>Welcome to Our Website</p> // Conditional Rendering
      }
      <p>{author}</p>
    </div>
    </Fragment>
  );
}

export default App;
