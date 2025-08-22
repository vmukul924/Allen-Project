import axios from "axios";
import { useState } from "react";

function HookDemo2()
{ 

  const [ formData , setFormData ] = useState({})  
  const [msg , setMsg ] = useState(null)

  function inputData(e)
  {
      setFormData({ ...formData , [e.target.name] : e.target.value })      
  }
  
 async function formHandler(event)
  {      
      event.preventDefault()      
      const res = await axios.post("http://localhost:8000/admin/addUser",formData)
      setMsg(res.data.msg)    
  }
  
  return(
    <>
        <h1> Hook Demo 2</h1>
        <div align='center'>
          <form method="post" onSubmit={formHandler} >
            User Name : <input type="text" name="unm" onInput={(e)=>inputData(e)}  /> <br />
            Password  : <input type="password" name="pwd" onInput={inputData}  /> <br />
            Email     : <input type="email" name="mailId" onInput={inputData}  /> <br />
                      <input type="submit" name="subBtn" /> <br />
          </form>

          { msg && ( 
            <p className="alert alert-success w-50 mx-auto " > { msg } </p>
             ) }


        </div>
    
    </> 
  )
}

export default HookDemo2