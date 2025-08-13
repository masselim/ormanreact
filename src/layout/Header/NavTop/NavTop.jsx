import React from 'react'
import { FaUser } from 'react-icons/fa'
import { ImEarth } from 'react-icons/im'
import { Link  } from 'react-router-dom'

export const NavTop = () => {
  return (
   
        <nav className="bg-gray-950 p-2">
        <div className="container flex items-center  justify-between">

            {/* -----Start Logo and Account Section ----- */}
            <div className="logo-account flex items-center ">

            

            {/* ----- Logo ----- */}
            
            <div className="logo w-15 mr-7">
                <img src="../src/assets/orman.png" alt="orman logo" />
                
            </div>
            
            {/* ----- Login ---- */}
            
             <div className="account flex items-center cursor-pointer">
                <FaUser className="text-white text-1.5" />
                <Link to="/Login" className="text-white ml-2 hover:underline">Login |</Link>
              
             </div>
             <div className="langauge flex  items-center cursor-pointer mr-4 ml-4" >
              <ImEarth className="text-white text-1.5" />
              <span className="text-white ml-2">Eg</span>
             </div>
             
             </div>
            {/* -----End Logo and Account Section ----- */}
            
            {/* -----Start Nav Links ----- */}  
            <div className="nav-links flex items-center mr-10">
                <ul className="flex space-x-2 text-white text-sm justify-around items-center">
                    <li className="hover:text-amber-400 cursor-pointer">Our Branches</li>
                    <li> |</li>
                    <li className="hover:text-amber-400 cursor-pointer">Ways To Donate</li>
                    <li> |</li>
                    <li className="hover:text-amber-400 cursor-pointer">Bank Accounts</li>
                    
                </ul>
            </div>
            {/* -----End Nav Links ----- */}

            
             
        </div>
    </nav>
    
  )
}
