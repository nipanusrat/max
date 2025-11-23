import { useState } from 'react'

import './App.css'
import About from './assets/components/About.jsx'
import Heading from './assets/components/Heading.jsx'
import Button from './assets/components/Button.jsx'
import Image from './assets/components/Image.jsx'
import Imgs from './assets/Screenshot 2025-11-23 222001.png'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <h1 className='bg-amber-900'>hello nipa</h1>
   <About/>
   <Heading className={'bg-amber-100'} text={"Heading 1"}/>
   <Heading className={'bg-amber-300'} text={"Heading 2"}/>
   <Heading className={'bg-amber-500'} text={"Heading 3"}/>
   <Heading className={'bg-amber-600'} text={"Heading 4"}/>
   <Heading className={'bg-amber-700'} text={"Heading 5"}/>
   <Heading className={'bg-amber-800'} text={"Heading 6"}/>
   <Heading className={'bg-amber-900'} text={"Heading 7"}/>
   <Button className={'bg-amber-900'} btnText={"All"}/>
   <Button className={'bg-amber-500'} btnText={"No"}/>
   <Button className={'bg-amber-200'} btnText={"Yes"}/>

   <Image imgsrc={Imgs}/>
   </>

  )
}

export default App
