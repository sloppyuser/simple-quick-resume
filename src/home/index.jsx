import React from 'react'
import './home.css'
import scrollIcon from './../assets/scroll_silhouette.png'
import { useNavigate } from 'react-router';



function Home() {
  const Navigate = useNavigate();
  const texts = Array(100).fill("Wanna Resume?");
   const textToRepeat = "React Background";
      const repeatedElements = Array.from({ length: 200 }, (_, i) => (
        <span key={i} className="repeated-text">
          {textToRepeat}
        </span>
      ));
  
  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-900">
      {/* Random floating texts */}
      <div className='top-0 left-0 w-full h-full flex flex-wrap justify-center items-center gap-2 z-0 pointer-events-none'>
        {texts.map((text, index) => (
          <div
            key={index}
            className="floating-text text-xl font-bold text-gray-300"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${5 + Math.random() * 10}s`,
              fontSize: `${12 + Math.random() * 24}px`,                                      
            }}
          >
            {text}
          </div>
        ))}
      </div>

      /* Centered circle with glowing effect */}
        <div className="absolute w-48 h-48 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 overflow-ellipsis " onClick={() => Navigate('/')}>     
          <div className="absolute -z-10 w-full h-full border-t-20 border-amber-100 rounded-full bg-amber-100 animate-spin shadow-[0_0_50px_15px_rgba(255,255,255,0.5)]"> </div>
            <div className="w-45 h-45 rounded-full bg-white z-20 m-auto mt-1.5 shadow-xl">              
            <img src={scrollIcon} alt="Scroll Silhouette" className="w-full h-full object-cover pt-3.5 rounded-full"/>
            </div>
        </div>
          </div>
        )
}

export default Home