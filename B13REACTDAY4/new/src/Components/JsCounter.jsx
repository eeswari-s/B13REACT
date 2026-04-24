

function JsCounter() {
    let count=0;

    const increse = () =>{
        count = count+1;
        document.getElementById("counter").innerHTML = count;
    };

    const decrese = () =>{
        count = count-1;
        document.getElementById("counter").innerHTML = count;
    };
  return (
    <div>
      <h1 id="counter">0</h1>
      <button onClick={increse}>increse</button>
      <button onClick={decrese}>decrese</button>
    </div>
  )
}

export default JsCounter
