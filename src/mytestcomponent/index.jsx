
import React from 'react'

function Playground() {
    const isSquare = true; // Change to true for square shape
    const containerClasses = `relative overflow-hidden ${isSquare ? 'w-64 h-64' : 'w-96 h-48'}`;
  const rotatingShadowClasses = 'absolute -inset-10 z-0 animate-spin-slow';
  const innerContentClasses = 'relative z-10 flex h-full w-full border-t-4 border-amber-100 items-center justify-center rounded-lg bg-white p-4 shadow-lg';
  const shadowEffectClasses = 'h-full w-full shadow-[0_0_80px_10px_rgba(0,191,255,0.7)]';
  return (
        // <div class="relative w-24 h-24 rounded-full flex items-center justify-center">
        //     <div class="absolute inset-0 animate-spin border-4 border-transparent border-b-amber-100 rounded-full"></div>
        //     <span class="text-white">Div</span>
        // </div>
        
        <div className={containerClasses}>
            <div className={rotatingShadowClasses}>
                <div className={shadowEffectClasses}></div>
            </div>
            <div className={innerContentClasses}>
                {isSquare ? (<span className="text-xl font-bold text-gray-800">Square</span>):
                (<span className="text-xl font-bold text-gray-800">Rectangle</span>)}
            </div>
        </div>


  )
}

export default Playground;