import React from 'react';

export default function DifficultySelector({ difficulty, setDifficulty }) {
  const levels = [
    { id: 'easy', label: 'Easy', icon: '😊' },
    { id: 'medium', label: 'Medium', icon: '😐' },
    { id: 'hard', label: 'Hard', icon: '💀' },
  ];

  return (
    <div className="flex gap-3 mb-8 bg-white/5 p-2 rounded-3xl border border-white/10 backdrop-blur-md">
      {levels.map((level) => (
        <button
          key={level.id}
          onClick={() => setDifficulty(level.id)}
          className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center gap-2 border 
            ${difficulty === level.id 
              ? 'bg-yellow-400 border-yellow-400 text-black shadow-[0_0_20px_rgba(255,204,0,0.5)] scale-105' 
              : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/5'
            }`}
        >
          <span className="text-lg">{level.icon}</span>
          <span className="uppercase tracking-wider">{level.label}</span>
        </button>
      ))}
    </div>
  );
}