import { useState } from 'react';
import { X, Save } from 'lucide-react';

export default function WorkoutModal({ card, onClose, onSave }) {
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [exercises, setExercises] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = () => {
    const newWorkout = {
      id: Date.now(),
      cardId: card.id,
      cardName: card.name,
      workoutType: selectedWorkout,
      date: date,
      exercises: exercises
    };
    onSave(newWorkout);
    onClose();
  };

  if (!selectedWorkout) {
    return (
      <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-zinc-900 border-2 border-zinc-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex justify-between items-center">
            <h3 className="text-2xl sm:text-3xl font-black text-white">SELEZIONA WORKOUT</h3>
            <button onClick={onClose} className="text-white hover:scale-110 transition-transform">
              <X size={28} />
            </button>
          </div>
          
          <div className="p-6 space-y-3">
            {Object.keys(card.workouts).map((workoutName) => (
              <button
                key={workoutName}
                onClick={() => setSelectedWorkout(workoutName)}
                className="w-full bg-gradient-to-r from-zinc-800 to-zinc-700 hover:from-blue-600 hover:to-purple-600 text-white p-5 rounded-xl text-left border border-zinc-700 hover:border-transparent transition-all hover:scale-105 group"
              >
                <div className="font-black text-lg group-hover:text-white">{workoutName}</div>
                <div className="text-sm text-zinc-400 group-hover:text-white/80 mt-1 font-semibold">
                  {card.workouts[workoutName].length} ESERCIZI
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen flex items-start sm:items-center justify-center p-0 sm:p-4">
        <div className="bg-zinc-900 border-0 sm:border-2 border-zinc-800 sm:rounded-2xl w-full sm:max-w-6xl sm:my-8 min-h-screen sm:min-h-0 sm:max-h-[90vh] flex flex-col">
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex justify-between items-center z-10">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{selectedWorkout}</h3>
              <p className="text-white/80 text-sm sm:text-base mt-1 font-semibold">{card.name}</p>
            </div>
            <button onClick={onClose} className="text-white hover:scale-110 transition-transform">
              <X size={28} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              <div className="mb-6 bg-zinc-800/50 backdrop-blur p-4 rounded-xl border border-zinc-700">
                <label className="block text-sm font-bold text-zinc-300 mb-2 uppercase">Data Allenamento</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-900 border-2 border-zinc-700 rounded-xl text-white focus:border-blue-500 focus:outline-none font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {card.workouts[selectedWorkout].map((exercise, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 rounded-xl p-4 hover:border-blue-500 transition-all">
                    <div className="font-bold text-white mb-1 text-base">{exercise.name}</div>
                    <div className="text-sm text-blue-400 mb-3 font-semibold">
                      {exercise.sets} • {exercise.weight}
                    </div>
                    <input
                      type="text"
                      placeholder="Es: 12x50kg, 10x50kg, 8x50kg"
                      className="w-full px-4 py-2 bg-zinc-900 border-2 border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-blue-500 focus:outline-none text-sm"
                      onChange={(e) => setExercises({...exercises, [exercise.name]: e.target.value})}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 bg-zinc-900 border-t-2 border-zinc-800 p-6">
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg"
            >
              <Save size={24} />
              SALVA ALLENAMENTO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}