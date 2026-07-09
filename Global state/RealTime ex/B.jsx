import React, { useContext } from 'react'
import { context } from './A'


function B() {
    let {A,setA}=useContext(context)
    console.log(A)
    let Click=()=>{
        setA({
            ...A,
            City:"Bangloor"

        })
    }
    let Age1=()=>{
        setA({
            ...A,
            Age:A.Age+1,
        });
    };
  return (
    <div>
      <h2>
        <div>{A.name}</div>
        <div>{A.Age}</div>
        <div>{A.City}</div>
      </h2>
      <button onClick={Click}>Click Me</button>
      <button onClick={Age1}>Inc AGE</button>
    </div>
  )
}

export default B
