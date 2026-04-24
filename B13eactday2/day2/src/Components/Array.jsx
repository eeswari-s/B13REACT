import React from 'react'
import Search from '../Search';


function Array() {
    const names = ['John', 'Jane', 'Bob', 'Alice'];

    let b=30;
  return (
    <div>
      <h1>Nme list:</h1>
      {names.map((name,index)=>(
        <p key={index}>{name}</p>
      ))}
      <Search b={b}/>
   
    </div>
  )
}

export default Array
