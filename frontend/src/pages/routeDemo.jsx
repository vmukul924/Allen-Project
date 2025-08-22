
import { useParams } from "react-router-dom"

function RouteDemo()
{
    const p =  useParams()
    console.log(p);
    
  return(
    <>
    <h1>Route Demo</h1>
    
    </>
  )
}

export default RouteDemo