
import { useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import { userContext } from "../context/globalContext"

function Navbar()
{
  const navigate =useNavigate();
  const {userName ,logout} = useContext(userContext);
  const handleLogout=()=>{
    logout()
  };
  return(

    <nav className="navbar navbar-expand-md bg-warning navbar-light">

  <button className="navbar-toggler" data-toggle="collapse" data-target="#myNav">
    <span className="navbar-toggler-icon">
    </span>
  </button>

  <Link to="#" className="navbar-brand">
    <img src="/images/python.png" />
  </Link>

  <div className="collapse navbar-collapse" id="myNav">
    <ul className="navbar-nav">
      
      
      <li className="nav-item"><Link className=" nav-link" to="/dash/home">Home</Link></li>

      
      <li className="nav-item"><Link className=" nav-link" to="/dash/add">Add User</Link></li>

      <li className="nav-item"><Link className=" nav-link" to="/dash/view">Show Users</Link></li>

      <li className="nav-item"><Link className=" nav-link" to="/dash/about">About</Link></li>

      <li className="nav-item dropdown">
        <Link className="nav-link dropdown-toggle" to="#" data-toggle="dropdown">Hook Demo</Link>
        <div className="dropdown-menu">
          <Link className="dropdown-item" to="/hook1">Hook Demo 1</Link>
          <Link className="dropdown-item" to="/hook2">Hook Demo 2</Link>
          <Link className="dropdown-item" to="/hook3">Hook Demo 3</Link>
          <Link className="dropdown-item" to="/hook4">Hook Demo 4</Link>
          
        </div>
      </li>
      <li className="nav-item"><Link className=" nav-link" to="#">Link 4</Link></li>
      <li className="nav-item"><Link className=" nav-link" to="#">Link 5</Link></li>

      <li className="nav-item"><Link className=" nav-link" to="/logout" onClick={handleLogout}>Logout</Link></li>

    </ul>
  </div>

    </nav>





  )
}

export default Navbar