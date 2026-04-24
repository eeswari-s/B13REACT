import { useEffect, useState } from "react"


function UpdateEffect() {
    const[count,setCount] = useState(0);

    useEffect(()=>{
        console.log("count changed: ",count);
    },[count]);
  return (
    <div>
      <button onClick={()=>setCount(count+1)}>increment</button>
    </div>
  )
}

export default UpdateEffect
