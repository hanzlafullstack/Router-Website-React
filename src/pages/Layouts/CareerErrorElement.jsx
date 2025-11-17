import React from 'react'
import { NavLink, useRouteError } from 'react-router-dom'

const CareerErrorElement = () => {
    const error = useRouteError()
  return (
    <div className='Error-Element-Box'>
            <h1>Error</h1>
            <h3>{error.message}</h3>
            <NavLink to="/">Redirect to Home</NavLink>
    </div>
  )
}

export default CareerErrorElement