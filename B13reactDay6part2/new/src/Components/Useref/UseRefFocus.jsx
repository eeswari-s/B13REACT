import React, { useEffect, useRef } from 'react'

function UseRefFocus() {
    const inputRef = useRef(null);

    useEffect(()=>{
        inputRef.current.focus();
    },[]);
  return (
    <div>
        <h1>UseRefFocus</h1>
        <input type='text'
        placeholder='autofocus'
        ref={inputRef}/>
      
    </div>
  )
}

export default UseRefFocus
