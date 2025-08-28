import { useState, useEffect } from "react";


const Homesection8 = () => {
    const [showFirst, setShowFirst] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowFirst(prev => !prev);
    }, 5000); 
    return () => clearInterval(interval);
  }, []);
  return (
    <div>
       {showFirst ? (
        <div>
           <div>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugiat magnam, distinctio ducimus nobis repellat pariatur molestias vel minima soluta, optio laborum? Nam, maiores! Nobis, magni?</p>
            <h1>Dr jhon</h1>
           </div>
       </div>
       ):(
        <div>
           <div>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Commodi ex sequi aperiam enim earum aspernatur? Non accusamus provident quas facere.</p>
            <h1>Dr smith</h1>
           </div>
        </div>
       )}
    </div>
  )
}

export default Homesection8