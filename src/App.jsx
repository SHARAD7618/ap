import './App.css';
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

const[userData,setUserData]= useState([])
const [index, setIndex]= useState(1)
const getData=async()=>{
  const  response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
  setUserData(response.data)
  
 
}

useEffect(function(){
  getData()
},[index])

let printuserData = 'no data aviable '
if (userData.length >0){
  printuserData = userData.map(function(elem,idx){
  return <div> <div className="">
    <img src={elem.download_url} className='h-50 overflow-auto w-50 rounded-2xl ' alt=''/>
    <h2>{elem.author}</h2>
  </div>

  </div>
  })
}
console.log(setIndex)
  return (
    <>
    
   
      
       <div className='flex  flex-wrap gap-4 py-1 px-2 bg-cover m-4'  >{printuserData}</div>
       <div className='flex justify-center gap-6 items-center p-4'>
        <button className="bg-amber-400 text-black px-4 py-2 scale-95" onClick={()=>{
         if(index>1){
          setIndex(index-1)
         }
        
        }}>pre</button>
        <button className="bg-amber-400 text-black px-4 py-2 scale-95" onClick={()=>{
          setIndex(index+1)
        }}>next</button>
       </div>
    </>
  )
}



export default App
