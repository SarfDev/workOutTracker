import { X, Download, FileText, FileSpreadsheet } from 'lucide-react';

export default function ExportModal({ workoutHistory, weeklyStats, onClose }) {
  const exportToCSV = () => {
    const rows = [['Data', 'Scheda', 'Workout', 'Esercizio', 'Serie/Reps', 'Totale Reps']];
    
    workoutHistory.forEach(workout => {
      Object.entries(workout.exercises).forEach(([exercise, data]) => {
        const reps = data.match(/\d+/g) || [];
        const totalReps = reps.reduce((sum, r) => sum + parseInt(r), 0);
        rows.push([
          workout.date,
          workout.cardName,
          workout.workoutType,
          exercise,
          data,
          totalReps
        ]);
      });
    });

    const csv = rows.map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `workout_data_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const exportToJSON = () => {
    const data = {
      exportDate: new Date().toISOString(),
      weeklyStats,
      workouts: workoutHistory
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `workout_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-zinc-900 border-2 border-zinc-800 rounded-2xl max-w-lg w-full">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 flex justify-between items-center rounded-t-xl">
          <h3 className="text-2xl font-black text-white">ESPORTA DATI</h3>
          <button onClick={onClose} className="text-white hover:scale-110 transition-transform">
            <X size={28} />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <button
            onClick={exportToCSV}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white p-5 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-105"
          >
            <FileSpreadsheet size={24} />
            ESPORTA CSV
          </button>

          <button
            onClick={exportToJSON}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white p-5 rounded-xl font-black text-lg flex items-center justify-center gap-3 transition-all hover:scale-105"
          >
            <FileText size={24} />
            ESPORTA JSON (BACKUP)
          </button>

          <div className="bg-zinc-800/50 backdrop-blur p-4 rounded-xl border border-zinc-700 mt-4">
            <p className="text-zinc-300 text-sm font-semibold">
              <strong className="text-white">CSV:</strong> Dati dettagliati per analisi Excel/Google Sheets
            </p>
            <p className="text-zinc-300 text-sm font-semibold mt-2">
              <strong className="text-white">JSON:</strong> Backup completo per ripristino
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
