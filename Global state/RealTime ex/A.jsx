import React, { createContext, useState } from 'react'
import B from './B'

export let context=createContext()
function A() {
    let [A,setA]=useState({
    name:"Jayaprakash",
    City:"Vizag",
    Age:24,
})
// console.log(A)
  return (
    <div>
      <context.Provider value={{A,setA}}>
        <h1>{A.name}</h1>
        <B/>
      </context.Provider>
    </div>
  )
}

export default A
