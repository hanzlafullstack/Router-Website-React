import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Crumbs = () => {
    const location = useLocation()

    let currentLocation = ""

    const crumbs = location.pathname.split("/")
                    .filter((crumb) => crumb !=="")
                    .map((crumb) => {
                        currentLocation += `/${crumb}`
                        return (
                            <div className='crumb' key={crumb}> 
                                     <Link to={currentLocation}>{crumb}</Link>
                            </div>
                        );
                    })
  return (
    <div className='crumbs-Box'>
        {crumbs}
    </div>
  )
}

export default Crumbs