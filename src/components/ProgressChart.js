import { TrendingUp, TrendingDown, Download } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function ProgressChart({ weeklyStats, workoutHistory, onExport }) {
  const lastWeek = weeklyStats[weeklyStats.length - 2] || { total: 0 };
  const currentWeek = weeklyStats[weeklyStats.length - 1] || { total: 0 };
  const difference = currentWeek.total - lastWeek.total;
  const percentageChange = lastWeek.total > 0 ? ((difference / lastWeek.total) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 shadow-xl">
          <p className="text-white/80 font-bold uppercase text-sm mb-2">Settimana Corrente</p>
          <p className="text-5xl font-black text-white">{currentWeek.total}</p>
          <p className="text-white/80 font-semibold mt-1">REPS TOTALI</p>
        </div>

        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-6 border-2 border-zinc-700 shadow-xl">
          <p className="text-zinc-400 font-bold uppercase text-sm mb-2">Settimana Precedente</p>
          <p className="text-5xl font-black text-white">{lastWeek.total}</p>
          <p className="text-zinc-400 font-semibold mt-1">REPS TOTALI</p>
        </div>

        <div className={`bg-gradient-to-br rounded-2xl p-6 shadow-xl ${
          difference >= 0 
            ? 'from-green-600 to-emerald-600' 
            : 'from-red-600 to-pink-600'
        }`}>
          <p className="text-white/80 font-bold uppercase text-sm mb-2">Differenza</p>
          <div className="flex items-center gap-2">
            {difference >= 0 ? <TrendingUp size={32} /> : <TrendingDown size={32} />}
            <p className="text-5xl font-black text-white">{Math.abs(difference)}</p>
          </div>
          <p className="text-white/80 font-semibold mt-1">{percentageChange}%</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-6 border-2 border-zinc-700">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black">PROGRESSIONE SETTIMANALE</h3>
          <button
            onClick={onExport}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-all"
          >
            <Download size={18} />
            Esporta
          </button>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={weeklyStats}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="week" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#18181b', border: '2px solid #3b82f6', borderRadius: '12px' }}
              labelStyle={{ color: '#fff', fontWeight: 'bold' }}
            />
            <Bar dataKey="total" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {currentWeek.workouts && (
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-6 border-2 border-zinc-700">
          <h3 className="text-2xl font-black mb-4">DETTAGLIO SETTIMANA CORRENTE</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(currentWeek.workouts).map(([workout, reps]) => (
              <div key={workout} className="bg-zinc-800/50 backdrop-blur p-4 rounded-xl border border-zinc-700">
                <p className="text-zinc-400 text-sm font-bold uppercase mb-1">{workout}</p>
                <p className="text-3xl font-black text-white">{reps}</p>
                <p className="text-zinc-400 text-xs font-semibold mt-1">reps</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}