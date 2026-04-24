import  { useState } from 'react'

function BooleanState() {
    const [show, setshow] = useState(false);
  return (
    <div>
      <button onClick={()=>setshow(!show)}>show</button>


      {show && <h1>this text is visible</h1>}
    </div>
  )
}

export default BooleanState
