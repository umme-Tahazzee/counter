//make a counter app
'use client'
import { useEffect, useState } from "react"
import { GrPowerReset } from "react-icons/gr";

const Hero = () => {
 const [counter, setCounter] = useState<number>(0)


 const handleCounter = () => {
    setCounter(counter+1)
 }

  const handleDecrement = () => {
     if(counter > 0){
         setCounter(counter-1)
     }else{
       alert('Not valid')
     }
  }

  const handleDoubleCounter = () => {
     setCounter(counter + 2)
  }

  const HandleReset = () => {
    setCounter(0)
  }

  useEffect(()=>{
   const savedCounter = localStorage.getItem('counter');
   if(savedCounter){
        setCounter(Number(savedCounter))
   }
    
  },[])

  useEffect(()=>{
      localStorage.setItem('counter', counter.toString())
  }, [counter] )


  return (
   <section className="max-w-7xl mx-auto  p-20 ">
     <div className="flex flex-col items-center justify-center pt-20 space-y-5 bg-gray-600/50 p-10 rounded-lg  ">
      <h1 className="text-4xl font-bold font-serif text-white  " >
        This is a counter App</h1>
    
           {/* counter section  */}             
              <div className="text-6xl font-extrabold text-blue-600   " >
                 {counter}
              </div>
              <div className="flex gap-4  ">   
           
             <button onClick={handleCounter}  
             className="bg-yellow-300 border-none px-4 py-4  cursor-pointer
             text-2xl font-serif text-white font-bold"> increament </button>
            
            <button onClick={handleDecrement} 
              className="bg-red-300 border-none px-4 py-4 cursor-pointer
             text-2xl font-serif text-white font-bold"> Decreament
            </button>

            <button onClick={handleDoubleCounter} 
              className="bg-green-600 border-none px-4 py-4 cursor-pointer
             text-2xl font-serif text-white font-bold"> Double
            </button>
           <button onClick={HandleReset} > <GrPowerReset className={`size-8 font-bold 
            ${counter > 0 ?  'text-red-800 couser-pointer' : 'text-gray-500 cursor-not-allowed '  }
          `} /> </button>


 </div>
    </div>
    </section>
  )
}

export default Hero