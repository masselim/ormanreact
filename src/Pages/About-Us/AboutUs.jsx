import React from 'react'
import { Header } from '../../layout/Header/Header'
import { Footer } from '../../layout/Footer/Footer'
import { AboutSummary } from '../Home/AboutSummary/AboutSummary'
import { BoardMembers } from './BoardMembers'
import { MainPhoto } from '../../layout/MainPhoto'
export const AboutUs = () => {
  return (
    <>
    <Header/>
    <MainPhoto/>
    <AboutSummary/>
    <BoardMembers/>
    <Footer/>
    </>
  )
}
