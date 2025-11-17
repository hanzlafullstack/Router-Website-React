import React from 'react'
import { Link } from 'react-router-dom'

const NotFound404 = () => {
  return (
    <div className='Error-Element-Box'>
        <h1> Page Not Found : Error 404</h1>
        <h3>The Link might be corrupted!</h3>
        <Link to = "/">
            <button className='Home-Button'>Go Back Home</button>
        </Link>

    </div>
  )
}

export default NotFound404