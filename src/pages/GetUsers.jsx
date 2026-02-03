import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom";
const GetUsers=()=>{
    let[users,setUsers]=useState([]);
    let theadData=["Id","Name","UserName","Email","Operations"]
    let api_base_url="http://localhost:4040/users"
    let getUsers_data=()=>{
        axios.get(api_base_url).then(response=>{
            console.log(response.data);
            setUsers(response.data)
        })
    }
    useEffect(()=>{
        //read data from server
        getUsers_data();
    },[])

    //deletes data and refreshs automatically by using get method
    let deletes=(id)=>{axios.delete(`${api_base_url}/${id}`)
        // .then(()=>{
        //    getUsers_data();
        //     }      
       // })
       .then(()=>setUsers(prevUsers=>prevUsers.filter(user=>user.id!==id))).catch(error=>console.log(error))
    }
    let navigate=useNavigate();
    return(
        <div className="container">
  <h2>Users List</h2>

  <button className="btn-add" onClick={() => navigate("/add")}>
    Add User +
  </button>

  <table>
    <thead>
      <tr>
        {theadData.map((thead,index)=><th key={index}>{thead}</th>)}
      </tr>
    </thead>
    <tbody>
      {users.map((user, index) => (
        <tr key={user.id}>
          <td>{index + 1}</td>
          <td>{user.name}</td>
          <td>{user.username}</td>
          <td>{user.email}</td>
          <td>
            <Link to={`/edit/${user.id}`}>
              <button className="btn-edit">Edit</button>
            </Link>
            <button
              className="btn-delete"
              onClick={() => deletes(user.id)}
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    )
}
export default GetUsers