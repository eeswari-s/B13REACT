import  { useState } from 'react'

function StringState() {
    const [name, setName] = useState("guest");
  return (
    <div>
      <h1> hello {name}</h1>
      <button onClick={()=>setName("logesh")}>change name  </button>
    </div>
  )
}

export default StringState
