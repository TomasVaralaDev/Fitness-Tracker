export const getWeeklySummary = (workouts) => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
  
    const weekWorkouts = workouts.filter(w => w.date > weekAgo);
  
    return {
      totalDuration: weekWorkouts.reduce((acc, curr) => acc + curr.duration, 0),
      totalDistance: weekWorkouts.reduce((acc, curr) => acc + (curr.distance || 0), 0),
      totalCalories: weekWorkouts.reduce((acc, curr) => acc + (curr.calories || 0), 0),
      count: weekWorkouts.length
    };
  };
  
  export const getMonthlySummary = (workouts) => {
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
  
    const monthWorkouts = workouts.filter(w => w.date > monthAgo);
  
    return {
      totalDuration: monthWorkouts.reduce((acc, curr) => acc + curr.duration, 0),
      totalDistance: monthWorkouts.reduce((acc, curr) => acc + (curr.distance || 0), 0),
      totalCalories: monthWorkouts.reduce((acc, curr) => acc + (curr.calories || 0), 0),
      count: monthWorkouts.length
    };
  };
  