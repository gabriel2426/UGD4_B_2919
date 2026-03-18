'use client';
import React, { useState, useEffect } from 'react';
import GameBoard from '../components/gameboard';
import ScoreBoard from '../components/scoreboard';
import DifficultySelector from '../components/difficulty';
import { GiCardJoker } from 'react-icons/gi';
import { FaAppleAlt, FaLemon, FaHeart, FaStar, FaBolt, FaGem, FaGhost, FaIceCream } from 'react-icons/fa';

// Data Ikon Game
const ICONS_DATA = [
    { icon: FaLemon, color: '#FFD700' },   
    { icon: FaStar, color: '#FF4500' },    
    { icon: FaBolt, color: '#4169E1' },    
    { icon: FaHeart, color: '#FF69B4' },   
    { icon: FaGem, color: '#9932CC' },     
    { icon: FaAppleAlt, color: '#FF0000' }, 
    { icon: FaGhost, color: '#94a3b8' },
    { icon: FaIceCream, color: '#fbbf24' },
];

// Komponen Efek Kemenangan (Confetti)
const Confetti = () => {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(60)].map((_, i) => (
                <div 
                    key={i}
                    className="confetti-piece"
                    style={{
                        left: `${Math.random() * 100}%`,
                        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                        animationDelay: `${Math.random() * 3}s`,
                        width: `${Math.random() * 8 + 6}px`,
                        height: `${Math.random() * 8 + 6}px`
                    }}
                />
            ))}
        </div>
    );
};

export default function Home() {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedCards, setMatchedCards] = useState([]);
    const [mismatchedCards, setMismatchedCards] = useState([]);
    const [moves, setMoves] = useState(0);
    const [difficulty, setDifficulty] = useState('easy');
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(true);

    const getPairCount = () => difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;

    const initGame = () => {
        const pairCount = getPairCount();
        const selected = ICONS_DATA.slice(0, pairCount);
        const paired = selected.flatMap((item, index) => [
            { id: `card-${index}-a`, icon: item.icon, color: item.color, pairId: index },
            { id: `card-${index}-b`, icon: item.icon, color: item.color, pairId: index },
        ]);
        setCards(paired.sort(() => Math.random() - 0.5));
        setFlippedCards([]);
        setMatchedCards([]);
        setMismatchedCards([]);
        setMoves(0);
        setSeconds(0);
        setIsActive(true);
    };

    useEffect(() => { initGame(); }, [difficulty]);

    useEffect(() => {
        let interval;
        if (isActive) interval = setInterval(() => setSeconds(s => s + 1), 1000);
        return () => clearInterval(interval);
    }, [isActive]);

    const handleFlip = (id) => {
        if (flippedCards.length === 2) return;
        const newFlipped = [...flippedCards, id];
        setFlippedCards(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(m => m + 1);
            const first = cards.find(c => c.id === newFlipped[0]);
            const second = cards.find(c => c.id === newFlipped[1]);

            if (first.pairId === second.pairId) {
                const newMatched = [...matchedCards, first.id, second.id];
                setMatchedCards(newMatched);
                setFlippedCards([]);
                if (newMatched.length === cards.length) setIsActive(false);
            } else {
                setMismatchedCards(newFlipped);
                setTimeout(() => {
                    setFlippedCards([]);
                    setMismatchedCards([]);
                }, 800);
            }
        }
    };

    return (
        <main className="min-h-screen bg-[#0f0f2d] flex flex-col items-center justify-center p-4 text-white font-sans overflow-hidden relative">
            {/* Munculkan Confetti saat menang */}
            {!isActive && matchedCards.length > 0 && <Confetti />}

            {/* HEADER MODERN (Floating & Gradient) */}
            <div className="flex items-center gap-4 mb-8 select-none group animate-float">
                <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-yellow-400 p-3 rounded-2xl shadow-[0_0_25px_rgba(168,85,247,0.5)] group-hover:rotate-12 transition-transform duration-300 animate-pulse-slow">
                    <GiCardJoker className="text-white text-4xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]" />
                </div>
                <div className="flex flex-col">
                    <h1 className="text-5xl font-extrabold italic tracking-wide bg-gradient-to-r from-yellow-300 via-white to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] uppercase">
                        Memory Card
                    </h1>
                    <div className="h-1.5 w-full bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full mt-1 shadow-[0_0_15px_rgba(236,72,153,0.6)]"></div>
                </div>
            </div>

            <DifficultySelector difficulty={difficulty} setDifficulty={setDifficulty} />
            
            <ScoreBoard 
                moves={moves} 
                seconds={seconds} 
                matchedCount={matchedCards.length / 2} 
                targetCount={getPairCount()} 
            />

            {!isActive && matchedCards.length > 0 && (
                <div className="mt-6 p-5 bg-white/10 border border-white/20 rounded-2xl text-yellow-400 font-bold text-center max-w-md shadow-2xl backdrop-blur-xl animate-bounce z-10">
                    🎉 Selamat! Selesai dalam {seconds} detik dengan {moves} percobaan!
                </div>
            )}

            <button 
                onClick={initGame} 
                className="bg-[#FFCC00] hover:bg-[#FFD633] text-black font-black py-3 px-10 rounded-full my-8 shadow-[0_0_20px_rgba(255,204,0,0.4)] active:scale-95 transition-all uppercase tracking-widest text-sm flex items-center gap-2 z-10"
            >
                {matchedCards.length === cards.length ? '🔄 Main Lagi' : '🔄 Acak Ulang'}
            </button>

            <GameBoard 
                cards={cards} 
                flippedCards={flippedCards} 
                matchedCards={matchedCards}
                mismatchedCards={mismatchedCards}
                onFlip={handleFlip} 
            />
        </main>
    );
}