import React from 'react'
import Search from './Search';
import Array from './Components/Array';
import Obj from './Components/Obj';
import ArrObj from './Components/ArrObj';

function App() {
    let  a=10;

    const user={
      name:"ali",
      role:"developer",
      exprience:"2 years"
    };
  return (
    <div>
      <h1 className="w-1/2 bg-red-500 text-white text-3xl font-bold ">
        Hello world!
      </h1>
      <h2>my price:{a} </h2>
    
      <Search a={a}/>
      <Array/>
      <Obj user={user}/>
      <ArrObj/>
    </div>
  )
}

export default App
