"use client";
import { useState, useEffect } from 'react';
import { Upload, TrendingUp, Calendar, Dumbbell, BarChart3 } from 'lucide-react';
import WorkoutCard from '../components/WorkoutCard';
import WorkoutModal from '../components/WorkoutModal';
import WorkoutHistory from '../components/WorkoutHistory';
import ProgressChart from '../components/ProgressChart';
import ExportModal from '../components/ExportModal';
import { defaultWorkoutCard } from '../data/defaultWorkout';
import { parseExerciseData, calculateWeeklyStats } from '../utils/dataParser';

export default function Home() {
  const [workoutCards, setWorkoutCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [selectedView, setSelectedView] = useState('overview');

  useEffect(() => {
    const savedCards = localStorage.getItem('workoutCards');
    const savedHistory = localStorage.getItem('workoutHistory');
    
    if (savedCards) {
      setWorkoutCards(JSON.parse(savedCards));
    } else {
      setWorkoutCards([defaultWorkoutCard]);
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

  const saveWorkout = (newWorkout) => {
    setWorkoutHistory([...workoutHistory, newWorkout]);
  };

  const updateWorkout = (updatedWorkout) => {
    setWorkoutHistory(workoutHistory.map(w => 
      w.id === updatedWorkout.id ? updatedWorkout : w
    ));
  };

  const deleteWorkout = (workoutId) => {
    if (confirm('Eliminare questo allenamento?')) {
      setWorkoutHistory(workoutHistory.filter(w => w.id !== workoutId));
    }
  };

  const weeklyStats = calculateWeeklyStats(workoutHistory);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-2">
                WORKOUT<br />TRACKER
              </h1>
              <p className="text-lg sm:text-xl text-white/80 font-medium">
                Track. Improve. Dominate.
              </p>
            </div>
            <label className="bg-white text-black px-6 py-3 rounded-full font-bold cursor-pointer inline-flex items-center gap-2 hover:scale-105 transition-transform shadow-xl">
              <Upload size={20} />
              <span className="hidden sm:inline">Carica Scheda</span>
              <span className="sm:hidden">Carica</span>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedView('overview')}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold whitespace-nowrap transition-all ${
                selectedView === 'overview'
                  ? 'bg-white text-black shadow-xl'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Dumbbell className="inline mr-2" size={18} />
              Schede
            </button>
            <button
              onClick={() => setSelectedView('progress')}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold whitespace-nowrap transition-all ${
                selectedView === 'progress'
                  ? 'bg-white text-black shadow-xl'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <BarChart3 className="inline mr-2" size={18} />
              Progressi
            </button>
            <button
              onClick={() => setSelectedView('history')}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-bold whitespace-nowrap transition-all ${
                selectedView === 'history'
                  ? 'bg-white text-black shadow-xl'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Calendar className="inline mr-2" size={18} />
              Storico
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {selectedView === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {workoutCards.map((card) => {
              const monthlyStats = getMonthlyStats(card.id);
              
              return (
                <WorkoutCard
                  key={card.id}
                  card={card}
                  monthlyStats={monthlyStats}
                  onAddSession={() => { setSelectedCard(card); setShowModal(true); }}
                  onExport={() => exportCard(card)}
                  onDelete={() => deleteCard(card.id)}
                  canDelete={workoutCards.length > 1}
                />
              );
            })}
          </div>
        )}

        {selectedView === 'progress' && (
          <ProgressChart 
            weeklyStats={weeklyStats} 
            workoutHistory={workoutHistory}
            onExport={() => setShowExportModal(true)}
          />
        )}

        {selectedView === 'history' && (
          <WorkoutHistory 
            workouts={workoutHistory}
            onEdit={updateWorkout}
            onDelete={deleteWorkout}
          />
        )}
      </div>

      {showModal && selectedCard && (
        <WorkoutModal 
          card={selectedCard} 
          onClose={() => { setShowModal(false); setSelectedCard(null); }}
          onSave={saveWorkout}
        />
      )}

      {showExportModal && (
        <ExportModal
          workoutHistory={workoutHistory}
          weeklyStats={weeklyStats}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
}