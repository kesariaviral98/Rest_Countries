import React from 'react'
import Navbar from './components/Navbar'
import BackButton from './components/BackButton'
import CardDetail from './components/CardDetail'

const Details = ({ darkMode, setDarkMode }) => {

  return (
    <>
    <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>
    <BackButton darkMode={darkMode}/>
    <CardDetail darkMode={darkMode}/>
    </>
  )
}

export default Details