

import React, { useRef } from 'react'

const App = () => {


  const prevNameRef=useRef(null);

  const handleFocus=()=>{
    prevNameRef.current.focus();
  }


  return (
    <div className='container'>
      <h2>Input field button</h2>
      <input type='text' placeholder='type here ...' ref={prevNameRef} className='input-field'/>
      <br/>
      <button onClick={handleFocus} className='focus-button'>Focus Button</button>
      
    </div>
  )
}

export default App


