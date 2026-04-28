import {useState} from 'react'
import { motion } from 'framer-motion'
import './App.css'

const App = () => {
const [count, setCount] = useState(0)
const [theme, setTheme] = useState("light")

const handleIncrease = () => {
  setCount(prev => prev + 1)
}

const handleDecrease = () => {
  setCount(prev => prev - 1)
}

const handleReset= () => {
  setCount(0)
}

const toggleTheme = () => {
  setTheme(prev => prev === "light" ? "dark" : "light")
}

  return (
    <div className={`min-h-screen flex flex-col justify-center items-center ${
  theme === "light" ? "bg-white text-gray-900" : "bg-gray-900 text-white"
}`}>
      <h1 className="text-3xl font-bold mb-6">Animated Counter</h1>

      <motion.div 
      initial = {{opacity: 0, scale: 0.5}}
      animate = {{opacity: 1, scale: 1}}
      transition = {{duration: 0.5}}
      key = {count}
      className ='text-5xl font-extrabold text-center '>{count}</motion.div>
  
       <div className='flex flex-col gap-5 mt-8'>
      <button className= "px-10 py-2 rounded text-white bg-blue-500 cursor-pointer hover:bg-blue-600" 
       onClick={toggleTheme}>Toggle{theme === "light" ? "dark" : "light"}
       </button>

      <button className= "px-10 py-2 rounded text-white bg-green-500 cursor-pointer hover:bg-green-600" 
       onClick={handleIncrease}>Increase
      </button>

      <button className= "px-10 py-2 rounded text-white bg-red-500 cursor-pointer hover:bg-red-600" 
      onClick={handleDecrease}>Decrease
      </button>

      <button className= "px-10 py-2 rounded text-white bg-gray-500 cursor-pointer hover:bg-gray-600" 
      onClick={handleReset}>Reset
      </button>
      </div>
      </div>

  )
};

export default App;

