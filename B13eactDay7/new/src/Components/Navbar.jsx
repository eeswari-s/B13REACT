import {Link} from "react-router-dom";

function Navbar() {
  return (
    <div>
<div style={{display:"flex",gap:"20px"}}>

    <Link to="/">Home</Link>

    <Link to="/about">About</Link>

    <Link to="/login">Login</Link>
</div>
    </div>
  )
}

export default Navbar
