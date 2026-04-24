import React, { useState } from 'react'

function Onclink() {
    const [count, setCount] =useState(0);

    const handleClick=()=>{
       
            setCount(count+1);
        }    
  return (
    <div>
        <h2>Onclink</h2>
        <button onClick={handleClick}>Click</button>
        <h2>{count}</h2>
      
    </div>
  )
}

export default Onclink
