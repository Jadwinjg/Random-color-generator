import React, { useEffect, useState } from 'react'

function Random_color_generator() {
  const [typeOfColor, setTypeOfColor] = useState("hex")
  const [color, setColor] = useState("#000000")

  function RandomColorGenerator(length){
    return Math.floor(Math.random()*length)
  }

  function handleCreateHexColor(){
        const Hex = [0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"]
        
        let hexColor = "#"

        for(let i=0; i<6; i++){
          hexColor = hexColor + Hex[RandomColorGenerator(Hex.length)]
        }
        setColor(hexColor)
        console.log(hexColor);      
  }

  function handleCreateRgbColor(){
     let r = RandomColorGenerator(256);
     let g = RandomColorGenerator(256);
     let b= RandomColorGenerator(256)

     setColor(`rgb(${r},${g},${b})`)
  }

  useEffect(()=>{
    (typeOfColor==="rgb" ? handleCreateRgbColor() : handleCreateHexColor())
  },[typeOfColor])
  
  return (
    <div style={{ backgroundColor: color, height: "100vh" }} className='text-center space-x-6 pt-6'>
      <button onClick={()=>setTypeOfColor('hex')} className=' border-2 bg-white text-black border-gray-500 px-4 rounded-md'>Create Hex Color</button>
      <button onClick={()=>setTypeOfColor('rgb')} className=' border-2 bg-white text-black border-gray-500 rounded-md px-4'>Create Rgb Color</button>
      <button onClick={typeOfColor === 'hex' ? handleCreateHexColor : handleCreateRgbColor} className='border-2 bg-white text-black border-gray-500 rounded-md px-4'>Create Random Color</button>
    <div className='mt-12 grid gap-20 text-center text-2xl font-semibold'>
      <h3>{typeOfColor === 'hex' ? "Hex Color" : "RGB Color"}</h3>
      <h1 className='text-5xl'>{color}</h1>
    </div>
    </div>
  )
}

export default Random_color_generator