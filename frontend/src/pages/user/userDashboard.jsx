
import { Link, Outlet } from "react-router-dom"
import Navbar from "../../components/myNav"

function UserDashboard()
{
  return(
    <>
        <Navbar />
        <h1>user Dashboard </h1>
        <Outlet />

        {/* <a href="/dash/home" >Home</a> */}
        
        

    </>
  )

}

export default UserDashboard