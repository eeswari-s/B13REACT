import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ArrayState from './Components/ArrayState'
import StringState from './Components/StringState'
import ObjectState from './Components/ObjectState'
import BooleanState from './Components/BooleanState'
import JsCounter from './Components/JsCounter'
import CounterApp from './Components/CounterApp'
import MountEffect from './Components/MountEffect'
import UpdateEffect from './Components/UpdateEffect'
import UnmountEffect from './Components/UnmountEffect'

function App() {


  return (
    <>
    <ArrayState/>
    <StringState/>
    <ObjectState/>
    <BooleanState/>
    <JsCounter/>
    <CounterApp/>
    <MountEffect/>
    <UpdateEffect/>
    <UnmountEffect/>
       
    </>
  )
}

export default App
