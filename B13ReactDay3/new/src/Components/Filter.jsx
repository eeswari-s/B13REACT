import React from 'react'

function Filter() {
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const result = nums.filter((n)=> n % 2 === 0); 
  return (
    <div>
        <h1>Filter</h1>
        <h2>Numbers: {nums.join("-")}</h2>
        <h2>Result: {result.join("-")}</h2>
      
    </div>
  )
}

export default Filter
