export default function ScoreBoard({ moves, seconds, matchedCount, targetCount }) {
const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

const StatBox = ({ label, value, icon, color = "text-white" }) => (
    <div className="relative overflow-hidden bg-white/5 border border-white/10 w-28 h-24 rounded-3xl flex flex-col items-center justify-center shadow-2xl backdrop-blur-xl transition-transform hover:scale-105">

    <div className="absolute -top-10 -left-10 w-20 h-20 bg-white/5 rounded-full blur-2xl"></div>
    
    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1 flex items-center gap-1">
        <span className="opacity-70">{icon}</span> {label}
    </p>
    <p className={`text-2xl font-black ${color} tabular-nums drop-shadow-lg`}>{value}</p>
    </div>
);

return (
    <div className="flex gap-4 p-2">
    <StatBox label="Waktu" value={formatTime(seconds)} icon="🕒" />
    <StatBox label="Percobaan" value={moves} icon="🎮" />
    <StatBox label="Ditemukan" value={`${matchedCount}/${targetCount}`} icon="🎯" color="text-yellow-400" />
    </div>);
}