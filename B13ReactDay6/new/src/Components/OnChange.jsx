import React, { useState } from 'react'

function OnChange() {
    const[name, setName] = useState('');

    const handleChange = (event)=>{
        setName(event.target.value);
    }
  return (
    <div>
        <input 
        type='text'
        placeholder='enter your name'
        onChange={handleChange}/>
        <h2>{name}</h2>
      
    </div>
  )
}

export default OnChange
