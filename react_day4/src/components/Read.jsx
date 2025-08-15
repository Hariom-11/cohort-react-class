

const Read = (props) => {

    const user= props.user
    // const setuser= props.setuser


      const render = user.map((user, index) => {
        return (<li key={index}>Name: {user.name}</li>
    
        )
      })

  return (
    <div>
        <h1>users</h1>
      <ul>{render}</ul>
      </div>
  )
}

export default Read