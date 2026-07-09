import React, { useContext } from 'react'
import { context } from './A'

function F() {
    let {a,seta}=useContext(context)
    // console.log(a)
  return (
    <div>
      <h2>data from A is{a}</h2>
      <button onClick={()=>seta(a+1)}>Click me</button>
    </div>
  )
}

export default F
