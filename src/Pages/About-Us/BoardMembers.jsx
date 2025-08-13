import React from 'react'

import { CardM } from '../../components/Cards/CardM'

export const BoardMembers = () => {

 const cardData = [
    {
      id: 1,
      name: "م/ حسام الدين احمد عبد الحليم القبانى",
      image: "../src/assets/Members/M-Hossam.png",
      description: "مؤسس الأورمان والرئيس الشرفي مدى الحياة وعضو مجلس الإدارة"
    },
    {
      id: 2,
      name: "أ/ أحمد الجندي",
      image: "../src/assets/Members/1713828104933.png",
      description: "رئيس مجلس الإدارة وعضو مؤسس للأورمان"
    },
    {
      id: 3,
      name: "أ/ محمد محب توفيق",
      image: "../src/assets/Members/Moheb.png",
      description: "نائب رئيس مجلس الإدارة"
    },
    {
      id: 4,
      name: "م/ محمد عادل زغلول",
      image: "../src/assets/Members/Zaghlol.png",
      description: "أمين الصندوق"
    },]
    
  return (

    <>
    <div className="Cards  ">
      <h2 className='text-2xl text-center font-bold' >Board Members</h2>
        <div className="container flex flex-wrap items-center justify-center">
          {cardData.map((card) => (
            <CardM
            key={card.id} 
            image={card.image}
            name={card.name}
            desc={card.description}/> 
          ))}
          {/* Render CardM components for each card in cardData */}

    
        
      </div>
    </div>
    
    </>

  )
}

