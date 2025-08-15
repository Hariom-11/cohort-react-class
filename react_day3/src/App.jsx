import { useState } from "react"


const App = () => {

  const [myname, setmyname]= useState("hariom");

  const change= ()=>{
    setmyname("rohit")
  }

  return (
    <div>

      <h2>{myname}</h2>
      <button onClick={change}>click</button>
    </div>
  )
}

export default App