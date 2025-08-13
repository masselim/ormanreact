import React from 'react'
import './CarouselMain.css'
        
export const CarouselMain = () => {
  return (
   <>
    <div className='carousel-main'>
      <div className='carousel-main__container'>
        <div className='carousel-main__item'>
          <img src='../src/assets/WebsiteCover.png' alt='Carousel Item 1  ' value='1'/>
        </div>
        <div className='carousel-main__item'>
          <img src='../src/assets/WebsiteCover2.png' alt='Carousel Item 2' value='2'  />
        </div>
        <div className='carousel-main__item'>
          <img src='../src/assets/WebsiteCover.png' alt='Carousel Item 3' value='3' />
        </div>
      </div>
      <div className='carousel-main__controls'>
        <button className='carousel-main__control carousel-main__control--prev '>Prev</button>
        <button className='carousel-main__control carousel-main__control--next'>Next</button>
      </div>
      <div className='carousel-main__indicators'>
        <span className='carousel-main__indicator'></span>
        <span className='carousel-main__indicator'></span>
        <span className='carousel-main__indicator'></span>
      </div>
      
    </div>
      
      
    </>
  )
}

