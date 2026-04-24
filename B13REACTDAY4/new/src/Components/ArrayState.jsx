import { useState } from "react"


function ArrayState() {
    const [students, setStudents] = useState(["logesh", "shiva", "bala", "bala"]);
  return (
    <div>
      <ul>
        {students.map((s,index)=>(
            <li key={index}> name: {s}</li>
        ))}

        <button onClick={()=>setStudents([...students,"ram"])}>Add </button>
      </ul>
    </div>
  )
}

export default ArrayState
