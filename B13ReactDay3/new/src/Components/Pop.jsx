import React from 'react'

function Pop() {
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    function remove(){
        numbers.pop();
        console.log(numbers);
        alert(numbers.join("-"));
    }
  return (
    <div>
        <h1>Pop</h1>
        <h2>Numbers: {numbers.join("-")}</h2>
        <button onClick={remove}>REMOVE NUMBER</button>
      
    </div>
  )
}

export default Pop
