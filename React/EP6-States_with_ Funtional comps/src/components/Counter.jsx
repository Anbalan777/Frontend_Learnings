import React, { use, useState } from 'react'

const Counter = () => {
    let [count,setCount]=useState(0);
    console.log(typeof setCount);
    
  return (
    <div>
      <h2 >Counter Application  {count}</h2>
      <button style={{backgroundColor:"black", color:"white", padding: "5px",  borderRadius:'6px', borderColor:"white", boxShadow: "4px 3px 5px black",marginRight:"200px"}} onClick={()=>{setCount(--count);console.log(count);
      }}>Decrease</button>
      <button style={{backgroundColor:"black", color:"white", padding: "5px",  borderRadius:'6px', borderColor:"white", boxShadow: "4px 3px 5px black"}} onClick={()=>{setCount(++count);console.log(count);
      }}>Increase</button>
      
    </div>
  )
}

export default Counter
