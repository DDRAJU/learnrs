import React, { useEffect, useRef } from 'react'

const HookUseRef = () => {

     const inputRef = useRef(null); // Initialize with null

     console.log("Input Element "+inputRef.current);

     useEffect(() => {
    // Focus the input element after the component mounts

    console.log("Use Effect Render"+inputRef.current);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []); 

  return (
    <div>HookUseRef

       <input type="text" ref={inputRef} placeholder="Enter text here" />

    </div>
  )
}

export default HookUseRef