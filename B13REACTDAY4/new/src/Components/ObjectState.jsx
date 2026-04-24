import React, { useState } from 'react'

function ObjectState() {
    const [user, setUser] = useState({ 
     email:" ",
     password:" "  
    });

    const handleChange = (e)=>{
      setUser({
        [e.target.name]: e.target.value
      });
    };
  return (
    <div>
      <input 
      type="email"
      name="email"
      placeholder='enter your email'
      onChange={handleChange}/>
<br/>
<br/>
<br/>
      <input 
      type="password"
      name="password"
      placveholder='enter your password'
      onChange={handleChange}/>

      <h1>email: {user.email}</h1>
      <h1>email: {user.password}</h1>
    </div>
  )
}

export default ObjectState
