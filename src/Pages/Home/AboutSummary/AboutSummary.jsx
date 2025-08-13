import React from 'react'
import { GoContainer } from 'react-icons/go'

export const AboutSummary = () => {
  return (
    <div className=" bg-gray-100 flex justify-around items-center p-10 flex-wrap ">
        <div className="text w-2xl">
        <h1 className='font-bold  text-3xl text-neutral-950 text-shadow-gray-700'>Dar Al-Orman</h1>
        <p className='text-neutral-500'>Al Orman is an Egyptian non-profit, non-governmental, non-taxable organization.
          It was founded in 1993 and is registered under number 803 in the Ministry of Social Solidarity.
          It started off by serving orphans and offering humanitarian aid. Since its inception,
          the organization has been serving the neediest groups, through well-organized
           and sophisticated institutional work. It was, thus able to emphasize the role of 
           the civil society in the country’s economic and social development. The organization is serving those in 
           need without any religious or political bias through providing its services in a progressive way that stresses 
           the social and economic role of civil services. It depends primarily on financial funds from Egyptians whether living 
           in Egypt or abroad.</p>
        </div>
        <div className="photo w-2xs ">
            <img className='shadow-emerald-600' src="../src/assets/aboutDefinitionGroupImg.png" alt="" />
        </div>
    </div>
  )
}
