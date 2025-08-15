import { useState } from "react"

const Create = (props) => {


    console.log(props)
    const [Fullname, setFullname] = useState('')
    const [age, setage] = useState(19)

    const submitHandeler = (e) => {
        e.preventDefault()
        const newuser = { Fullname, age }
        // console.log(newuser)
    }
    
    return (
        <div>
            <form onSubmit={submitHandeler} >
                <input
                    onChange={(e) => setFullname(e.target.value)}
                    value={Fullname}
                    type="text" placeholder='Your Name' />
                <input
                    onChange={(e) => setage(e.target.value)}
                    value={age}
                    type="number" />
                <button>submit</button>
            </form>
        </div>
    )
}

export default Create