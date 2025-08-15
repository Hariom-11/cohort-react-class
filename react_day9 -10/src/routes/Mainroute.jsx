import { Route, Routes } from "react-router-dom"
import Home from "../components/Home"
import Product from "../components/Product"
import Contact from "../components/Contact"
import About from "../components/About"
import Productdetails from "../components/Productdetails"
import Servicedetails from "../components/Servicedetails"


const Mainroute = () => {
  return (
    
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/contact" element={<Contact/>}>
      <Route path="/contact/servicedetails" element={<Servicedetails/>}/>
      </Route>
      <Route path="/about" element={<About/>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path="/product/details/:name" element={<Productdetails/>}/>
      </Routes>
  )
}

export default Mainroute