import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'

const CareerDetails = () => {
        const {slug} = useParams()
        const career = useLoaderData()
  return (
    <div className='Career-Details-Wrapper'>
        <h1>Career Details</h1>
        <div className="Career-Details-Box">

            <h2>Career Details for : {career.title}</h2>
            <p>Based in {career.location}</p>
            <h3>Starting salary depending on Skills : {career.salary}</h3>
            <p>Description : {career.description}</p>
        </div>

    </div>
  )
}

export default CareerDetails

export const FetchCareersDetails = async ({params}) =>{
  const { slug } = params;

  const res = await fetch("http://localhost:4000/careers");
  const careers = await res.json();

  // find by slug instead of id
  const career = careers.find(c => c.slug === slug);

  if(!career){
          throw new Error("Could not Fetch the Data from Server")
  }

  return career;
}


