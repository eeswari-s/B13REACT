import React, { useEffect } from 'react'

function UnmountEffect() {

    useEffect(()=>{
        const timer = setInterval(()=>{
            console.log("running");
        },3000);

        return ()=>{
            clearInterval(timer);
            console.log("cleaned up ");
        };
    },[]);
  return (
    <div>
      <h2>timer running</h2>
    </div>
  )
}

export default UnmountEffect
