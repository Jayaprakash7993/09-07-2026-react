import React, { createContext, useState } from 'react'
import B from './B'
export let context=createContext()
function A() {
    let [a,seta]=useState(100)
  return (
    <div>
      <context.Provider value={{a,seta}}>

      <h1>{a}</h1>
      <B/>
      </context.Provider>
      
    </div>
  )
}

export default A
