import { useEffect, useState } from 'react'



function App() {

  const [track, setTrack] = useState({ x: 0, y: 0 });

  
  useEffect(() => {
    const handleMouseTrack = (e) => {
      setTrack({ x: e.clientX, y: e.clientY });
    };

     window.addEventListener('mousemove', handleMouseTrack);

     return () => {
      window.removeEventListener('mousemove', handleMouseTrack);
    };
  }, []);


  return (
    <div>

      <h2>Mouse X: {track.x}</h2>
      <h2>Mouse Y: {track.y}</h2>
     

    </div>
      
    
  )
};

export default App;
