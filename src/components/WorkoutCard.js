import { Calendar, TrendingUp, Plus, Download, Trash2 } from 'lucide-react';

export default function WorkoutCard({ card, monthlyStats, onAddSession, onExport, onDelete, canDelete }) {
  const totalWorkouts = Object.keys(card.workouts).length;
  const projection = monthlyStats.length > 0 
    ? Math.round(monthlyStats.length / (new Date().getDate()) * 30) 
    : 0;

  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 hover:border-blue-500 transition-all hover:shadow-2xl hover:shadow-blue-500/20">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
        <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">{card.name}</h2>
        <p className="text-sm sm:text-base text-white/90 font-semibold">{totalWorkouts} WORKOUT</p>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-800/50 backdrop-blur p-4 rounded-xl border border-zinc-700">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="text-blue-400" size={20} />
              <span className="text-3xl font-black">{monthlyStats.length}</span>
            </div>
            <p className="text-xs text-zinc-400 font-semibold uppercase">Questo Mese</p>
          </div>

          <div className="bg-zinc-800/50 backdrop-blur p-4 rounded-xl border border-zinc-700">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="text-green-400" size={20} />
              <span className="text-3xl font-black">{projection}</span>
            </div>
            <p className="text-xs text-zinc-400 font-semibold uppercase">Proiezione</p>
          </div>
        </div>

        <button
          onClick={onAddSession}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg"
        >
          <Plus size={24} />
          AGGIUNGI SESSIONE
        </button>

        <div className="flex gap-2">
          <button
            onClick={onExport}
            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl text-sm font-bold border border-zinc-700 flex items-center justify-center gap-2 transition-all"
          >
            <Download size={16} />
            Export
          </button>
          {canDelete && (
            <button
              onClick={onDelete}
              className="flex-1 bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white py-3 rounded-xl text-sm font-bold border border-red-600/50 flex items-center justify-center gap-2 transition-all"
            >
              <Trash2 size={16} />
              Elimina
            </button>
          )}
        </div>
      </div>
    </div>
  );
}



