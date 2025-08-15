import { NavLink } from "react-router-dom"

const Nav = () => {
  return (
    <div className=" ml-[25%]  mb-5  w-[50%] flex w-screenv gap-[4rem] mt-[5%]  justify-center">
        <NavLink className={(e)=> e.isActive? 'text-yellow-500':''} to="/">Home</NavLink>
        <NavLink className={(e)=> e.isActive? 'text-yellow-500':''} to="/about">About</NavLink>
        <NavLink className={(e)=> e.isActive? 'text-yellow-500':''} to="/contact">Contact</NavLink>
        <NavLink className={(e)=> e.isActive? 'text-yellow-500':''} to="/product">Product</NavLink>
    </div>
  )
}

export default Nav