export default function Timer({ seconds }) {
const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

return (
    <div className="bg-[#2A2A4A]/80 border border-white/5 w-28 h-20 rounded-2xl flex flex-col items-center justify-center shadow-lg">
    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter mb-1 flex items-center gap-1">
        <span className="text-blue-400">🕒</span> Waktu
    </p>
    <p className="text-xl font-bold text-white">{formatTime(seconds)}</p>
    </div>
);
}