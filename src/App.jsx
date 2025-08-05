import React from 'react'
import "./App.css"
import Navigation from './components/Navigation/Navigation'
import ContectHeader from './components/ContectHeader/ContectHeader'
import ContectForm from './components/ContectForm/ContectForm'


const App = () => {
  return (
    <div>
  <Navigation />
  <main className='main_container'>
  <ContectHeader />
  <ContectForm />
  
  </main>

      
    </div>
  )
}

export default App
