import React from 'react'

export const CardM = (props) => {
  return (
    <>
    <div className="Card ml-2 rtl:ml-0 bg-white shadow-lg rounded-lg p-4 m-2 w-70"> 
        <img className='w-80' src={props.image} alt="" />
        <h3 className='font-medium'>{props.name}</h3>
        <p className='text-gray-500'>{props.desc}</p>
    </div>
    </>
  )
}
