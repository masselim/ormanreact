import React from 'react'

import { CarouselMain } from './Caroselmain/CarouselMain'
import { Header } from '../../layout/Header/Header'
import { Footer } from '../../layout/Footer/Footer'
import { ActivetiesCard } from './ActivetiesCard/ActivetiesCard'
import { AboutSummary } from './AboutSummary/AboutSummary'
export const Home = () => {
  return (
   <>
  <Header/>
  <CarouselMain/>
  <AboutSummary/>
  <ActivetiesCard/>
  <Footer/>
  
   </>
  )
}
