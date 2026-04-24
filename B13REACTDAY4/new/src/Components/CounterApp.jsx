import  { useState } from 'react'

function CounterApp() {
    const[count,seCount] = useState(0);
  return (
    <div>
      <h1>count: {count}</h1>
      <button onClick={()=>seCount(count+1)}>increase</button>
      <button onClick={()=>seCount(count-1)}>decrease</button>
    </div>
  )
}

export default CounterApp
