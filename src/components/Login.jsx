import { useState , useContext } from "react"
import UserContext from "../context/UserContext"



function Login() {
    
const [username , setUserName] = useState()    
const [password , setPassword] = useState()    

    // how we use useContext  give below

   const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username , password})
    }



return (
    <div className="flex justify-center mt-10 text-2xl p-4 flex-col">
        <h1>Login</h1>
        <input type="text" 
        value={username}
        onChange={(e)=> setUserName(e.target.value)}
        placeholder='Enter your name' name="" id="" />
        <input type="text" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='Enter your password' name="" id="" />
        <button onClick={handleSubmit}>Login</button>
    </div>
  )
}

export default Login
