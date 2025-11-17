import React from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import Crumbs from './Crumbs'

const Navigation = () => {
  return (
    <>
        <div className='Navigation-Box'>
               <div className="Heading-Box">
                     <h2 className='Website-heading'>hanzlafullstack</h2>
                     <Crumbs/>
               </div>

                <div className="Navigation-Links-Box">
                    <nav>
                        <NavLink to="/" className="NavLink">Home</NavLink>
                        <NavLink to="about" className="NavLink">about</NavLink>
                        <NavLink to="contact" className="NavLink">contact</NavLink>
                        <NavLink to="careers" className="NavLink">careers</NavLink>
                    </nav>
                </div>
        </div>

        <main>
            <Outlet/>
        </main>
    </>
  )
}

export default Navigation