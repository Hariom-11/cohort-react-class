
import { useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

const Contact = () => {
  const navigate = useNavigate()
  return (
    <div>
      <h1 className="text-white-500 font-thin text-4xls">
        Servicse
      </h1>
      <button className="bg-yellow-300 text-gray-900 px-4 py-2 rounded" onClick={() => navigate('/contact/servicedetails')}>About services</button>
      <hr className='mb-10' />
      <Outlet />
    </div>
  )
}

export default Contact