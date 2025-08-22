import { useState } from "react";

function HookDemo1()
{
  
  // console.log(arr); 
  
  // let count = 0
  // function updatefun()
  // {
  //   //  count++;
  //   setCount(count+1)
  //    console.log(count);     
  // }

  console.log("Component Rendered...");
  let [count, setCount] = useState(0)
  return(
    <>
        <h1> Hook Demo 1</h1>
        <div align='center'>
          Count : {count}   <br />

          <button onClick={()=>setCount(count+1)}  >Button</button>

        </div>
    
    </> 
  )

}

export default HookDemo1