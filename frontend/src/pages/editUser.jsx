import axios from "axios"
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

function EditUser()
{
  const params =  useParams()
  const [userData , setUserData] = useState({})
  const [formData , setFormData] = useState({})
  async function fetchUser()
  {
    const res = await axios.get(`http://localhost:8000/admin/editUser/${params.uid}`)
    setUserData(res.data.user)   
  }

  useEffect(()=>{
    fetchUser()
  },[])


function inpHandler(e)
{
  setFormData({...formData , [e.target.name]:e.target.value})
}
async function formHandler(e)
{
  e.preventDefault()
  const res = await axios.patch(`http://localhost:8000/admin/editUser/${params.uid}`,formData)

  if(res.data.user)
    alert(res.data.msg)  
}
 
  return(
    <>
        <h1>Edit User Page</h1>
        <form onSubmit={formHandler} >
          <table class="table table-bordered w-50 mx-auto mt-5 table-info">
            <tbody>
              <tr>
                <td>User Name</td> 
                <td><input type="text" name='unm' value={userData.userName} /></td> 
              </tr>
              <tr>
                <td>Password</td> 
                <td><input type="text" name='pwd' defaultValue={userData.password} onInput={inpHandler} /></td> 
              </tr>
              <tr>
                <td>Email ID</td> 
                <td><input type="email" name='mailId' defaultValue={userData.emailId} onInput={inpHandler} /></td> 
              </tr>
              <tr>              
                <td><input type="submit" name='subBtn' value='Update' /></td> 
              </tr>
            </tbody>
          </table>
        </form>
    </>
  )
}

export default EditUser