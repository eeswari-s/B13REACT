import {useNavigate} from 'react-router-dom'
function Login() {
    const navigate = useNavigate();
    const navigateLogin = ()=>{
        alert("Login Successfull");
        navigate("/");
    }
  return (
    <div>
      <h1>Login</h1>
      <button onClick={navigateLogin}>Login</button>
    </div>
  )
}

export default Login
