import React from 'react'
import { Link } from "react-router-dom"
export const NotFoundPage = () => {
  return (
    <div className='flex items-center justify-center h-screen' >
      <div className="card text-center ">

      
        <div className='w-2xs'>
          <img src="../src/assets/404.png" alt="" /></div>
        <Link to ="/">
        <button >
          <div className='bg-amber-600 p-4  rounded-2xl font-bold text-amber-50 cursor-pointer hover:bg-emerald-900 '>
            Go Back Home 
            
          </div></button>
        </Link>
        </div>
    </div>
  )
}
