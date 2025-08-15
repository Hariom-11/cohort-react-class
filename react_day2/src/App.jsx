import React from 'react'

const App = () => {
const check=()=>{
  alert("kiya hua")
}
const check2=(checkin)=>{
alert(checkin)
}





  return (<>
  <div>hariom hello world</div>
    <div>App</div>
    <button onClick={check}>click</button>
    <button onClick={()=> check2("ye check kar k deykhta hu na")}>click2</button>
  </>
  )
}

export default App