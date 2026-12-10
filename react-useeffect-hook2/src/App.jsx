import {Example_unmounting} from "./components/example_unmounting"
import { useState } from "react";
function App (){
  const [show, setShow] = useState(false)
  return <div>
    <h3>App</h3>
    <button onClick={()=>setShow(!show)}>{show ? "hide": "show"}</button>
     { show && <Example_unmounting/>}
  </div>
}

export default App;