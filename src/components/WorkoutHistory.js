import { useState } from 'react';
import { Edit2, Trash2, X, Save } from 'lucide-react';

export default function WorkoutHistory({ workouts, onEdit, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const startEdit = (workout) => {
    setEditingId(workout.id);
    setEditData(workout);
  };

  const saveEdit = () => {
    onEdit(editData);
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  return (
    <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl p-6 border-2 border-zinc-700">
      <h2 className="text-3xl font-black mb-6">STORICO ALLENAMENTI</h2>
      <div className="space-y-3">
        {[...workouts].reverse().map((workout) => {
          const isEditing = editingId === workout.id;
          const totalReps = Object.values(workout.exercises).reduce((sum, data) => {
            if (!data) return sum;
            const reps = data.match(/\d+/g);
            return sum + (reps ? reps.reduce((a, b) => a + parseInt(b), 0) : 0);
          }, 0);

          return (
            <div key={workout.id} className="bg-zinc-800/50 backdrop-blur border border-zinc-700 rounded-xl p-4 hover:border-blue-500 transition-all">
              {isEditing ? (
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <input
                        type="date"
                        value={editData.date}
                        onChange={(e) => setEditData({...editData, date: e.target.value})}
                        className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-white font-bold mb-2"
                      />
                      <p className="text-zinc-400 text-sm font-semibold">{workout.cardName} • {workout.workoutType}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={saveEdit}
                        className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-all"
                      >
                        <Save size={18} />
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="bg-zinc-700 hover:bg-zinc-600 text-white p-2 rounded-lg transition-all"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {Object.entries(workout.exercises).map(([exercise, data]) => (
                      <div key={exercise} className="bg-zinc-900 p-3 rounded-lg">
                        <p className="text-white text-sm font-bold mb-1">{exercise}</p>
                        <input
                          type="text"
                          value={editData.exercises[exercise] || data}
                          onChange={(e) => setEditData({
                            ...editData,
                            exercises: {...editData.exercises, [exercise]: e.target.value}
                          })}
                          className="w-full bg-zinc-800 border border-zinc-700 rounded px-2 py-1 text-white text-sm"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-3">
                    <div>
                      <h4 className="font-black text-white text-lg">{workout.workoutType}</h4>
                      <p className="text-zinc-400 text-sm font-semibold">{workout.cardName}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-2xl font-black text-blue-400">{totalReps}</p>
                        <p className="text-xs text-zinc-400 font-semibold">REPS</p>
                      </div>
                      <span className="text-sm text-zinc-400 font-semibold">
                        {new Date(workout.date).toLocaleDateString('it-IT')}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(workout)}
                          className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-all"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => onDelete(workout.id)}
                          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-zinc-500 font-semibold">
                    {Object.keys(workout.exercises).length} esercizi completati
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}