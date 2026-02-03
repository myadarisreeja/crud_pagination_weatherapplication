import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"

const EditUsers=()=>{
  let {id}=useParams();
  let[edit,setEdit]=useState({name:"",username:"",email:""});
  let navigate=useNavigate()
  useEffect(()=>{
    axios.get(`http://localhost:4040/users/${id}`)
    .then (response=>setEdit(response.data)).catch(error=>console.log(error))
  }
  ,[])
  let updateValues=(e)=>{
        setEdit({...edit,[e.target.name]:e.target.value})
    }
  function updateUsersData(e){
       e.preventDefault()
        axios.put(`http://localhost:4040/users/${id}`,edit)
        .then(()=>navigate("/")).catch(error=>console.log(error))
    }
  
    return(
    <div className="container">
  <h2>Edit User</h2>

  <form onSubmit={updateUsersData}>
    <input type="text" placeholder="Name" name="name" onChange={updateValues} value={edit.name}/>
    <input type="text" placeholder="Username" name="username" onChange={updateValues} value={edit.username}/>
    <input type="email" placeholder="Email" name="email" onChange={updateValues} value={edit.email}/>

    <button className="form-btn" type="submit">
      Update User
    </button>
  </form>
</div>
    )
}
export default EditUsers