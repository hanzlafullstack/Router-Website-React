import React from 'react'
import { NavLink, useLoaderData } from 'react-router-dom'

const Careers = () => {
    const careers = useLoaderData()
  return (
    <div >
        <h2 style={{textAlign : "center" , margin : "20px 0px" , animation: "PopUpFade 0.5s ease-in-out alternate"}}>Available Careers : </h2>
        {careers.map((Career) => (
            <NavLink to={Career.slug} key={Career.id} >
                <div className='Career-Box' key={Career.id}>
                <h2 className='h1-career-box'>{Career.title}</h2>
                <p>Based in  {Career.location}</p>
                </div>
            </NavLink>
            
        ))}
    </div>
  )
}

export default Careers

export const FetchCareers = async () =>{
        const res = await fetch("http://localhost:4000/careers")
        if (!res.ok) {
    throw new Response("Could not fetch careers", { status: res.status });
  }

        return res.json()
}