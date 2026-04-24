import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Login from "./Pages/Login"
import Register from "./Pages/Register"
import Products from "./Pages/Products"


function App() {
  return (
<BrowserRouter>
 <Navbar/>
 <Routes>
  <Route path="/" element={<Login/>}/>
  <Route path="/register" element={<Register/>}/>
  <Route path="/products" element={<Products/>}/>
 </Routes>
</BrowserRouter>
     

  )
}

export default App
