import React from 'react';

export default function Card({ icon: IconComponent, color, isFlipped, onClick, isWrong, isMatched }) {
    return (
        <div 
            onClick={onClick} 
            className={`relative w-20 h-24 cursor-pointer perspective-1000 group 
                ${isWrong ? 'animate-shake' : ''} 
                ${isMatched ? 'animate-success' : ''}`}
        >
            <div className={`absolute inset-0 w-full h-full transition-all duration-700 preserve-3d 
                ${isFlipped ? 'rotate-y-180' : 'group-hover:[transform:rotateY(10deg)_translateY(-5px)]'}`}>
                
                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-indigo-600 via-purple-700 to-fuchsia-800 rounded-2xl flex items-center justify-center text-white shadow-2xl border border-white/20 group-hover:border-white/40 transition-all overflow-hidden">
                    <span className="text-4xl font-bold opacity-20 absolute -bottom-2 -right-2 rotate-12">?</span>
                    <span className="text-4xl font-bold group-hover:scale-110 transition-transform duration-300">?</span>
                </div>

                <div className={`absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-2xl flex items-center justify-center shadow-2xl border-2 transition-colors duration-300
                    ${isWrong ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]' : 'border-white'}
                    ${isMatched ? 'border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' : ''}`}>
                    
                    {IconComponent && (
                        <div className="animate-zoom">
                            <IconComponent style={{ color: color }} className="text-4xl drop-shadow-md" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}