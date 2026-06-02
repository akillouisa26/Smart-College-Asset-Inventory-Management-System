import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Side from './Side'
import Top from './Top'
import Content from './Content'
import Middle from './middle'
import Quickacsess from './Quickacsess'
import Table from './Table'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <Side className="Side"></Side>
        <div className="main">
          <Top></Top>
          <Content></Content>
          <Middle></Middle>
          <Quickacsess></Quickacsess>
          <Table ></Table>
        </div>
        
      </div>
    </>
  )
}

export default App
