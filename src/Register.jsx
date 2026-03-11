import { useState } from "react"
import axios from "axios"

function Register (){
  const[data,setData] = useState(
    {
      username:"",
      email:"",
      password:""
    }
  )
  const changeName = (e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }
  const submit = async () =>{
    try{
      //const res = await axios.post("http://localhost:8080/reg",data)
      const res = await axios.post(
        "https://cabsystemsms-1.onrender.com/register",
        data
        )
      alert(res.data)
    }
    catch(xyz){
      alert(xyz.response.data)
    }

  }
  return(
    <>
    <h1> deploy app </h1>
    <input onChange={changeName} name="username" placeholder="Enter your name" /> 
    <input onChange={changeName} name="email" placeholder="Enter email" /> 
    <input onChange={changeName} name="password" placeholder="Enter password" />
    <button onClick={submit}> register </button>


    </>
  )

}
export default Register;
