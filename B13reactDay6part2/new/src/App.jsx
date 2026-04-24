import { useState } from "react"

// import Form from "./Form";
// import Preview from "./Preview";
import UseRefFocus from "./Components/Useref/UseRefFocus";


function App() {
const [formData, setFormData] = useState(null);

  return (
    <>
     {/* {!FormData ? (
      <Form setFormData={setFormData}/>
     ) : (
      <Preview data={formData}/>
     ) } */}

     <UseRefFocus/>
    </>
  );
}

export default App
