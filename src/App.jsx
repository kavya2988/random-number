import { useState } from "react"

function Random()
{
  const[random,setrandom]=useState(0)
 
  function generate()
  {

const num=Math.floor(Math.random()*100) +1
setrandom(num)
  }
return(<div>
   {random === 0 && <h1>No number generated yet</h1>}
  <h1>{random}</h1>
  <button onClick={generate}>Click</button>

</div>)
}


export default Random