import React from 'react'

function Obj({user}) {
  return (
    <div>
      <h1>name:{user.name}</h1>
      <h1>role:{user.role}</h1>
      <h1>exprience:{user.exprience}</h1>
    </div>
  )
}

export default Obj
