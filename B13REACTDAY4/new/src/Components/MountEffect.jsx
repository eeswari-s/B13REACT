import { useEffect } from "react"


function MountEffect() {
    useEffect(()=>{
        console.log("mount");
    },[]);
  return (
    <div>
      <h1>this is MountEffect</h1>
    </div>
  )
}

export default MountEffect
