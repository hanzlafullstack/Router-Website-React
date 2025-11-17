import { Outlet } from "react-router-dom"

export const ContactLayout = () => {
  return (
    <div className="Contact-Component-Layout">
        <h1 className="Contact-Heading">Contact</h1>
        <p className="contact-description">If you have any questions or need assistance, you're in the right place. 
        Choose an option below to get in touch with us.</p> 
        <Outlet/>
    </div>  
  )
}
