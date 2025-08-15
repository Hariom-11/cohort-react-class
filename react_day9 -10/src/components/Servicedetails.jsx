import { useNavigate } from "react-router-dom"


const Servicedetails = () => {
    const navigate = useNavigate();
  return (
    <div>
        <h1 className="text-white-500 font-thin text-4xls">
            Home Service
        </h1>
        <button className="bg-yellow-300 px-4 py-2 rounded" onClick={()=>navigate(-1) }>Go back</button>
    </div>
  )
}

export default Servicedetails