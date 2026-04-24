import React from 'react'

function Push() {
    let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    function add(){
        numbers.push("abcd");
        console.log(numbers);
        alert(numbers.join("-"));
    }
  return (
    <div>
        <h1>Push</h1>
        <h2>Numbers: {numbers.join("-")}</h2>
        <button onClick={add}>ADD NUMBER</button>
      
    </div>
  )
}

export default Push
