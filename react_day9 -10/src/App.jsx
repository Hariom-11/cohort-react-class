
import Nav from "./Nav"
import Mainroute from "./routes/Mainroute"
import Home from "./components/Home"

const App = () => {
  return (
    <div className="p-5 h-screen bg-gray-900 text-white">
      <Nav />
      <Mainroute/>

    </div>
  )
}

export default App