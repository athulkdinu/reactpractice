import { useEffect, useState } from "react";

function App() {

  const[count,setCount]=useState(0);
   
  function increment(){
    setCount(count+1);
  }

 setTimeout(() => {
    increment()
  }, 1000);

    

  return (
    <>
    <h1>counter app</h1>
    <h2>{count}</h2>
    <div className="button">
     
    </div>
     
    </>
  )
}

export default App
