export function parseExerciseData(dataString) {
  if (!dataString) return { reps: [], weights: [], totalReps: 0, totalVolume: 0 };
  
  const sets = dataString.split(',').map(s => s.trim());
  const reps = [];
  const weights = [];
  let totalReps = 0;
  let totalVolume = 0;

  sets.forEach(set => {
    const match = set.match(/(\d+)(?:x(\d+(?:\.\d+)?)kg)?/i);
    if (match) {
      const rep = parseInt(match[1]);
      const weight = match[2] ? parseFloat(match[2]) : 0;
      reps.push(rep);
      weights.push(weight);
      totalReps += rep;
      totalVolume += rep * weight;
    }
  });

  return { reps, weights, totalReps, totalVolume };
}

export function calculateWeeklyStats(workoutHistory) {
  const weeklyData = {};

  workoutHistory.forEach(workout => {
    const date = new Date(workout.date);
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());
    const weekKey = weekStart.toISOString().split('T')[0];

    if (!weeklyData[weekKey]) {
      weeklyData[weekKey] = {
        week: `${weekStart.getDate()}/${weekStart.getMonth() + 1}`,
        total: 0,
        workouts: {}
      };
    }

    Object.entries(workout.exercises).forEach(([exercise, data]) => {
      const { totalReps } = parseExerciseData(data);
      weeklyData[weekKey].total += totalReps;
      
      if (!weeklyData[weekKey].workouts[workout.workoutType]) {
        weeklyData[weekKey].workouts[workout.workoutType] = 0;
      }
      weeklyData[weekKey].workouts[workout.workoutType] += totalReps;
    });
  });

  return Object.values(weeklyData).sort((a, b) => a.week.localeCompare(b.week));
}