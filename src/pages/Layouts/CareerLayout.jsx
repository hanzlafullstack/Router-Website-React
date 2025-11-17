import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'


const CareerLayout = () => {
  return (
    <div>
        <div className="Career-Layout-Wrapper">

        <div className="Careers-Layout-Heading-Description">
          <h1>Careers ~ </h1>
        <p>Explore job opportunities that match your skills and interests.</p>
        </div>
        <div className="NavLinks-Career-Layout">
          <NavLink to="">All Careers</NavLink>
        <br />
        <NavLink to="FaqCareer">Faq Career</NavLink>
        <br />
        <NavLink to="Application">How to Apply an Application for Career</NavLink>
        </div>
        
        </div>
        <Outlet/>
    </div>
  )
}

export default CareerLayout