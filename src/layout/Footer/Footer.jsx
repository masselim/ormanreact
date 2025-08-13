import React from 'react'
import { ContactUs } from './ContactUs'

export const Footer = () => {
  return (
    <footer className="bg-neutral-900  ">
      <div className=" flex items-center  justify-evenly py-10">
      <ContactUs />
      <div className="Brand flex-col items-center justify-baseline ">
          <div className="logo">
          <img src="../src/assets/orman.png" alt="Company Logo" className=" w-100 mx-auto m-6" />
          <img src="../src/assets/PhoneImg.png" alt="Company Logo" className="h-10 w-auto mx-auto mt-2" />

          </div>  
        <div className="text ml-4 text-center">
        
        <p className="text-xs mt-6 ">
            Follow us on 
            <a href="https://twitter.com" className="text-blue-400 ml-1">Twitter</a>, 
            <a href="https://facebook.com" className="text-blue-600 ml-1">Facebook</a>, 
            <a href="https://instagram.com" className="text-pink-500 ml-1">Instagram</a>
        </p>
        </div> 
      
      </div>
      
      </div>
      <p className="text-sm text-gray-400  mt-4">
            &copy; {new Date().getFullYear()} Your Company Name. All rights reserved.
        </p>
    </footer>
  )
}
