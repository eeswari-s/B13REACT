import React from 'react'

function ArrObj() {
    const products = [
        {
            id:1,
            name:"laptop",
            price:50000
        },
        {
            id:2,
            name:"mobile",
            price:50000
        },
        {
            id:3,
            name:"tv",
            price:50000
        }
    ];
  return (
    <div>
      <h1>products</h1>
      {products.map((item)=>(
        <div key={item.id}>
            <p>name:{item.name}</p>
            <p>price:{item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default ArrObj
