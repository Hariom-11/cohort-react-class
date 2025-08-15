import { useNavigate, useParams } from "react-router-dom"


const Productdetails = () => {
    const Navigate=useNavigate()
    const params=useParams();

  return (
    <div>
        <h1>{params.name}</h1>
        <p>Product description</p>
        <button onClick={()=> Navigate(-1)} className="bg-yellow-400 px-4 py-2 text-gray-900">Go Back</button>
    </div>
  )
}

export default Productdetails