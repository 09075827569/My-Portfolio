import { useState,useEffect } from "react";
import React from 'react'

function Blog() {
    const [count, setCount] = useState(0)

    useEffect(
        ()=>{
            document.title = `count ${count}`
        },[count]
    )
    function addCount(){
        setCount(c => c +1)
    }
  return (
    <div>
      <p>count: {count}</p>
      <button onClick={addCount}>Add</button>
    </div>
  )
}

export default Blog
