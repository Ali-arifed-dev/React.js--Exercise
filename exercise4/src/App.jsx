
import { useState } from 'react';




function App() {
const [isVisible, setIsVisible] = useState(false)
const toggle = ()=> {
  setIsVisible(!isVisible);
}

  return (
    <>
      <p>The button is  {isVisible ? 'ON' : 'OF'}</p> 
      <button onClick={toggle}>Turn {isVisible ? 'OF' : 'ON'}</button> 
    </>
  )
}

export default App;
