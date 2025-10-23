import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("")
  function changecolor(newcolor){
    setColor(newcolor);
    console.log("color changed",)
  }


  return (
 <div className="w-full h-screen duration-200"
    style={{backgroundColor: color}}
    >
      <div className="flex justify-center align-middle text-white text-5xl">
        <h1>This is {color}</h1>
      </div>

      <div className="fixed flex flex-wrap justify-center bottom-6 inset-x-0 px-2">
        <div className="flex flex-wrap px-4 py-2 justify-center gap-3 align-middle rounded-3xl bg-white font-semibold
        " >

          <button className=" px-4 py-2 outline-none cursor-pointer rounded-4xl text-white shadow-lg bg-green-600"
          // style={{backgroundColor : "green"}}
           onClick={() => 
           changecolor("green")
           }>
            Green
            </button>
            <button className=" px-4 py-2 cursor-pointer outline-none rounded-4xl text-white shadow-lg bg-red-600"
          // style={{backgroundColor : "red"}} 
          onClick={() => changecolor("red")} >
            Red
            </button>
            <button className=" px-4 py-2 outline-none rounded-4xl text-white bg-blue-600 cursor-pointer shadow-lg"
          // style={{backgroundColor : "Blue"}} 
          onClick={() => changecolor("blue")}>
            Blue
            </button>
            <button className=" px-4 py-2 outline-none rounded-4xl   bg-purple-600 cursor-pointer text-white shadow-lg"
          // style={{backgroundColor : "purple"}}
           onClick={() => changecolor("purple")} >
            Purple
            </button>
            <button className=" px-4 py-2 outline-none rounded-4xl bg-yellow-600 text-white  cursor-pointer shadow-lg"
          // style={{backgroundColor : "yellow"}} 
           onClick={() => changecolor("yellow")}>
            Yellow
            </button>
            <button className=" px-4 py-2 outline-none rounded-4xl bg-orange-600 text-white shadow-lg cursor-pointer"
          // style={{backgroundColor : "orange"}}
           onClick={() => changecolor("orange")}>
            Orange
            </button>
            <button className=" px-4 py-2 outline-none rounded-4xl bg-violet-600 text-white shadow-lg cursor-pointer"
          // style={{backgroundColor : "violet"}} 
          onClick={() => changecolor("violet")}>
            Violet
            </button>

        </div>

      </div>

    </div>

  )
}

export default App
