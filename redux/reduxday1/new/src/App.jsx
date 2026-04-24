import { useDispatch, useSelector } from "react-redux"
import { decrement, increment } from "./Redux/CounterSlice";

function App() {
  const count = useSelector((state)=> state.counter.value);
  const dispatch=useDispatch();
  return (
    <>
      <div style={{textAlign:"center",marginTop:"50px"}}>
        <h1>Counter:{count}</h1>

        <button onClick={()=>dispatch(increment())}>increment</button>

        <button onClick={()=>dispatch(decrement())}>decrement</button>
      </div>
    </>
  )
}

export default App
