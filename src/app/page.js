import { useState, useEffect } from 'react';
import { Plus, Calendar, TrendingUp, X, Upload, Download } from 'lucide-react';

export default function Home() {
  const [workoutCards, setWorkoutCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [workoutHistory, setWorkoutHistory] = useState([]);

  useEffect(() => {
    const savedCards = localStorage.getItem('workoutCards');
    const savedHistory = localStorage.getItem('workoutHistory');
    
    if (savedCards) {
      setWorkoutCards(JSON.parse(savedCards));
    } else {
      // Card di default
      const defaultCard = {
        id: 1,
        name: 'PPL + UL',
        workouts: {
          'Forearm + Core': [
            { name: 'Hanging leg raises', sets: '3x12-15', weight: '15kg' },
            { name: 'Crunch machine', sets: '3x12-15', weight: '30kg' },
            { name: 'Wrist curls', sets: '3x12-20', weight: '10kg' }
          ],
          'Upper Body': [
            { name: 'Dips', sets: '3x6-10', weight: '32.25kg' },
            { name: 'Incline chest press', sets: '3x8-12', weight: '50kg' },
            { name: 'Seated flyes', sets: '3x12-15', weight: '45kg' },
            { name: 'Seated flyes (back off)', sets: '1x15-20', weight: '25kg' },
            { name: 'Pull ups', sets: '3x6-9', weight: '20kg' },
            { name: 'Pull ups (back off)', sets: '2x12-15', weight: 'bodyweight' },
            { name: 'Deficit Pendlay Row', sets: '3x6-10', weight: '50kg' },
            { name: 'Bayesian curl', sets: '3x10-12', weight: '12kg' },
            { name: 'Cable overhead triceps press', sets: '3x8-10', weight: '17.5kg' },
            { name: 'Lateral raises', sets: '3x8-10', weight: '5kg' }
          ],
          'Lower Body': [
            { name: 'Seated leg curl', sets: '3x8-10', weight: '50kg' },
            { name: 'Barbell squat', sets: '3x5-8', weight: '90kg' },
            { name: 'Romanian deadlift', sets: '3x6-8', weight: '60kg' },
            { name: 'Walking lunges barbell', sets: '3x18-20', weight: '20kg' },
            { name: 'Leg extension', sets: '3x8-10', weight: '55kg' },
            { name: 'Hip adductor', sets: '3x8-10', weight: '50kg' },
            { name: 'Standing calf raises', sets: '3x10-16', weight: '' }
          ],
          'Upper Body 2': [
            { name: 'Muscle up', sets: '3x3-5', weight: '' },
            { name: 'Pull ups', sets: '3x6-9', weight: '20kg' },
            { name: 'Pull ups (back off)', sets: '1x7-9', weight: '' },
            { name: 'Low row', sets: '3x12-15', weight: '30kg' },
            { name: 'Military press', sets: '3x10-12', weight: '30kg' },
            { name: 'Rear delt', sets: '3x8-12', weight: '20kg' },
            { name: 'Dips', sets: '3x6-10', weight: '35kg' },
            { name: 'Seated flyes', sets: '3x12-15', weight: '40kg' },
            { name: 'Cable hammer curl', sets: '3x12-15', weight: '12kg' },
            { name: 'Preacher curl', sets: '3x12-15', weight: '20kg' },
            { name: 'Cable overhead triceps press', sets: '3x8-10', weight: '15kg' },
            { name: 'French press', sets: '3x8-10', weight: '10kg' }
          ],
          'Leg': [
            { name: 'Lying leg curl', sets: '3x8-10', weight: '25kg' },
            { name: 'Barbell squat', sets: '3x5-8', weight: '80kg' },
            { name: 'Leg extension', sets: '3x8-10', weight: '55kg' },
            { name: 'Hip abductor', sets: '3x8-10', weight: '40kg' },
            { name: 'Walking lunges', sets: '3x12-17', weight: '14kg per lato' },
            { name: 'Standing calf raises', sets: '3x10-16', weight: '20kg' }
          ]
        }
      };
      setWorkoutCards([defaultCard]);
    }

    if (savedHistory) {
      setWorkoutHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    if (workoutCards.length > 0) {
      localStorage.setItem('workoutCards', JSON.stringify(workoutCards));
    }
  }, [workoutCards]);

  useEffect(() => {
    localStorage.setItem('workoutHistory', JSON.stringify(workoutHistory));
  }, [workoutHistory]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const json = JSON.parse(event.target.result);
          const newCard = {
            id: Date.now(),
            name: json.name,
            workouts: json.workouts
          };
          setWorkoutCards([...workoutCards, newCard]);
        } catch (error) {
          alert('Errore nel caricamento del file JSON');
        }
      };
      reader.readAsText(file);
    }
  };

  const exportCard = (card) => {
    const dataStr = JSON.stringify(card, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${card.name.replace(/\s+/g, '_')}.json`;
    link.click();
  };

  const deleteCard = (cardId) => {
    if (confirm('Sei sicuro di voler eliminare questa scheda?')) {
      setWorkoutCards(workoutCards.filter(c => c.id !== cardId));
      setWorkoutHistory(workoutHistory.filter(w => w.cardId !== cardId));
    }
  };

  const getMonthlyStats = (cardId) => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    return workoutHistory.filter(w => {
      const workoutDate = new Date(w.date);
      return w.cardId === cardId && 
             workoutDate.getMonth() === currentMonth && 
             workoutDate.getFullYear() === currentYear;
    });
  };

  const WorkoutModal = ({ card, onClose }) => {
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
      setWorkoutHistory([...workoutHistory, newWorkout]);
      onClose();
    };

    if (!selectedWorkout) {
      return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg max-w-2xl w-full">
            <div className="border-b border-zinc-800 p-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-white">Seleziona Workout</h3>
              <button onClick={onClose} className="text-zinc-400 hover:text-white">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 space-y-3">
              {Object.keys(card.workouts).map((workoutName) => (
                <button
                  key={workoutName}
                  onClick={() => setSelectedWorkout(workoutName)}
                  className="w-full bg-zinc-800 hover:bg-zinc-700 text-white p-4 rounded-lg text-left border border-zinc-700 transition-colors"
                >
                  <div className="font-bold">{workoutName}</div>
                  <div className="text-sm text-zinc-400 mt-1">
                    {card.workouts[workoutName].length} esercizi
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50 overflow-y-auto">
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg max-w-2xl w-full my-8">
          <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-6 flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold text-white">{selectedWorkout}</h3>
              <p className="text-zinc-400 text-sm mt-1">{card.name}</p>
            </div>
            <button onClick={onClose} className="text-zinc-400 hover:text-white">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6">
            <div className="mb-6">
              <label className="block text-sm font-medium text-zinc-300 mb-2">Data</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="space-y-4">
              {card.workouts[selectedWorkout].map((exercise, idx) => (
                <div key={idx} className="bg-zinc-800 border border-zinc-700 rounded-lg p-4">
                  <div className="font-medium text-white mb-1">{exercise.name}</div>
                  <div className="text-sm text-zinc-400 mb-3">{exercise.sets} - {exercise.weight}</div>
                  <input
                    type="text"
                    placeholder="Es: 12, 10, 8 o 12x50kg, 10x50kg, 8x50kg"
                    className="w-full px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
                    onChange={(e) => setExercises({...exercises, [exercise.name]: e.target.value})}
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
            >
              Salva Allenamento
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto p-6">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-2">Workout Tracker</h1>
          <p className="text-zinc-400">Le tue schede di allenamento</p>
        </header>

        <div className="mb-8 flex justify-center">
          <label className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium cursor-pointer inline-flex items-center gap-2 transition-colors">
            <Upload size={20} />
            Carica Nuova Scheda (JSON)
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workoutCards.map((card) => {
            const monthlyStats = getMonthlyStats(card.id);
            const totalWorkouts = Object.keys(card.workouts).length;
            
            return (
              <div key={card.id} className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-blue-500 transition-colors">
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6">
                  <h2 className="text-2xl font-bold text-white mb-2">{card.name}</h2>
                  <p className="text-blue-100">{totalWorkouts} workout disponibili</p>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-800 p-4 rounded-lg border border-zinc-700">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="text-blue-500" size={20} />
                        <span className="text-2xl font-bold">{monthlyStats.length}</span>
                      </div>
                      <p className="text-sm text-zinc-400">Questo mese</p>
                    </div>

                    <div className="bg-zinc-800 p-4 rounded-lg border border-zinc-700">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="text-blue-500" size={20} />
                        <span className="text-2xl font-bold">
                          {monthlyStats.length > 0 ? Math.round(monthlyStats.length / (new Date().getDate()) * 30) : 0}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400">Proiezione</p>
                    </div>
                  </div>

                  <button
                    onClick={() => { setSelectedCard(card); setShowModal(true); }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <Plus size={20} />
                    Aggiungi Sessione
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={() => exportCard(card)}
                      className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-2 rounded-lg text-sm border border-zinc-700 flex items-center justify-center gap-2 transition-colors"
                    >
                      <Download size={16} />
                      Esporta
                    </button>
                    {workoutCards.length > 1 && (
                      <button
                        onClick={() => deleteCard(card.id)}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm transition-colors"
                      >
                        Elimina
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {workoutHistory.length > 0 && (
          <div className="mt-12 bg-zinc-900 border border-zinc-800 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Storico Allenamenti</h2>
            <div className="space-y-3">
              {[...workoutHistory].reverse().slice(0, 15).map((workout) => (
                <div key={workout.id} className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 hover:bg-zinc-750 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-white">{workout.workoutType}</h4>
                      <p className="text-sm text-zinc-400">{workout.cardName}</p>
                    </div>
                    <span className="text-sm text-blue-400">{new Date(workout.date).toLocaleDateString('it-IT')}</span>
                  </div>
                  <div className="text-sm text-zinc-500">
                    {Object.keys(workout.exercises).length} esercizi completati
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showModal && selectedCard && (
        <WorkoutModal card={selectedCard} onClose={() => { setShowModal(false); setSelectedCard(null); }} />
      )}
    </div>
  );
}