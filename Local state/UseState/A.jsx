import React, { useState } from 'react'

function A() {
    let [A,seta]=useState(0)
  return (
    <div>
      <h1>{A}</h1>
    </div>
  )
}

export default A
