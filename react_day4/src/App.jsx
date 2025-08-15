import React, { useState } from 'react'
import Read from './components/Read'
import Create from './components/Create'

const App = () => {

  const [user, setuser] = useState([
    { name: "hariom" },
    { name: "ankit" },
    { name: "jayveer" }
  ])

  return (
    <div>
      <Create />
      <Read user={user} setuser={setuser}  />
     
    </div>
  )
}

export default App