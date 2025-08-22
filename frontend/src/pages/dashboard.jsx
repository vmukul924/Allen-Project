
import { Link, Outlet } from "react-router-dom"
import Navbar from "../components/myNav"
function Dashboard()
{
  return(
    <>
        <Navbar />
        <h1>Dashboard Component</h1>
        <Outlet />

        {/* <a href="/dash/home" >Home</a> */}
        
        

    </>
  )

}

export default Dashboard