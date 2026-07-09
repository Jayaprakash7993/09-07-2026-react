import React, { useState } from 'react'

function B() {
    let [B,setB]=useState(10)
    let set=()=>{
        setB(B+1)
    }
    let [details, setdetails]=useState(
        {
            Name:"Jayaprakash",
            city:"Vizag"
        }
    )
    let setdetail=()=>{
        setdetails({
             ...details,
            city:"Bangloor"
        })
       
    }
  return (
    <div>
        <h3>This is B value</h3>
      <h2>{B}</h2>
      <button onClick={set}>Click me</button>
      <h3>{details.Name}</h3>
      <h3>{details.city}</h3>
      <button onClick={setdetail}>ClickHere</button>
    </div>
  )
}

export default B