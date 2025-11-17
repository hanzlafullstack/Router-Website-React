import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlinePhoneEnabled } from "react-icons/md";
import { LiaFaxSolid } from "react-icons/lia";
import { HiOutlineMail } from "react-icons/hi";

import { MdContacts } from "react-icons/md";
import { Form, redirect, useActionData } from 'react-router-dom';
const Contact = () => {
    const data = useActionData()
  return (
    <div className='Contact-Wrapper'>
        <div className="Direct-Contact-Methods-Box">
            <div className="Office-Box">
                <FaLocationDot className='contact-icons'/>
                <h3 className='Contact-'>Our Main Office</h3>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
            </div>
            <div className="Phone-Box">
                <MdOutlinePhoneEnabled className='contact-icons'/>
                <h3 className='Contact-'>Phone Number</h3>
                <p>213-1232-2412-2146-7343(Toll Free)</p>
            </div>
            <div className="Fax-Box">
                <LiaFaxSolid className='contact-icons'/>
                <h3 className='Contact-'>FAX</h3>
                <p>1-234-567-8900</p>
            </div>
            <div className="Email-Box">
                <HiOutlineMail className='contact-icons'/>
                <h3 className='Contact-'>Email</h3>
                <a href="mailto://hanzlafullstack@gmail.com" target='_blanked'>Email : @hanzlafullstack</a>
            </div>
        </div>
        <div className="Contact-Us-Form-Box">
            <div className="Form-Box">
                <h1>Contact us</h1>
            <Form method='post'>
                
            <input type="text" placeholder='Enter Your Name' name='name' required className='Name-input'/>
            <br />
            <input type="email" placeholder='Enter a valid email Address' name='email' required className='Email-input'/>
            <br /><br />
            <p className='text-area-Label'>Your Message : </p>
            <textarea rows={10} className='Message-input' name='message' placeholder='Send a Message' required></textarea>
            <div className="Button-box">
                <button type='submit'>Submit</button>
            {data?.error && <p>{data.error}</p>}

            </div>
            </Form>
        </div>
            <div className="MdContacts-Box">
                <MdContacts className='Md-contact-icon'/>
            </div>
        </div>
    </div>
  )
}

export default Contact

export const contactAction = async ({request}) =>{
    const data = await request.formData()

    const Submission = {
        name : data.get('name'),
        email : data.get("email"),
        message : data.get("message")
    }
    if( !Submission.message ||Submission.message.length < 10){
         return { error : "The message length should be more than 10"} 
    }
    

    return redirect('/')
}


