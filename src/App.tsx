import { useState } from 'react'
import logo from './assets/logo.svg';
import './App.css'

function App() {
  return (
    <>
      <div>
        <a href="https://theulabel.com" target="_blank">
          <img src={logo} className="the-u-label-logo" alt="The U Label logo" />
        </a>
      </div>
      {/*<h1>THE U LABEL</h1>*/}
    </>
  )
}

export default App
