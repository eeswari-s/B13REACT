import React from 'react'

function Map() {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  return (
    <div>
      <h1>Map</h1>
      {numbers.map((n,i)=>(
        <p key={i}> result:   {n * 2} {n}    </p>
      ))}
    </div>
  )
}

export default Map
