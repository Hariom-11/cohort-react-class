import { useNavigate } from "react-router-dom"


const Product = () => {
const navigate = useNavigate()
  const navigatehandeler =(name)=>{
    navigate(`/product/details/${name}`)
  }
  return (
    <div>
      <h1 className='text-4xl font-thin mb-10'>
      Products
      </h1>
      <div >
        <h1 className='text-2xl font-thin'>Product 1</h1>
         <button onClick={()=>navigatehandeler('product 1')} className="bg-yellow-400 px-4 py-2 rounded text-gray-900">Go Back</button>
         <h1 className='text-2xl font-thin'>Product 2</h1>
         <button onClick={()=>navigatehandeler('product 2')} className="bg-yellow-400 px-4 py-2 rounded text-gray-900">Go Back</button>
         <h1 className='text-2xl font-thin'>Product 3</h1>
         <button onClick={()=>navigatehandeler('product 3')} className="bg-yellow-400 px-4 py-2 rounded text-gray-900">Go Back</button>
      </div>
      </div>
  )
}

export default Product