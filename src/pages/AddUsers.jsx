import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";

const AddUsers=()=>{
    let navigate=useNavigate()
    let[values,setValues]=useState({name:"",username:"",email:""});
    let updateValues=(e)=>{
        setValues({...values,[e.target.name]:e.target.value})
    }
    console.log(values);
    function sendUserData(e){
       e.preventDefault()
        axios.post("http://localhost:4040/users",values)
        .then(()=>navigate("/")).catch(error=>console.log(error))
    }
    return(
        <div className="container">
  <h2>Add User</h2>

  <form onSubmit={sendUserData}>
    <input
      type="text"
      placeholder="Name"
      name="name"
      onChange={updateValues}
      value={values.name}
    />

    <input
      type="text"
      placeholder="Username"
      name="username"
      onChange={updateValues}
      value={values.username}
    />

    <input
      type="email"
      placeholder="Email"
      name="email"
      onChange={updateValues}
      value={values.email}
    />

    <button className="form-btn" type="submit">
      Add User
    </button>
  </form>
</div>
    )
}
export default AddUsers