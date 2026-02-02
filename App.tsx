
import React, { useState } from 'react';
import { WorkoutData, Screen, Point } from './types';
import SetupScreen from './components/SetupScreen';
import WorkoutScreen from './components/WorkoutScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SETUP);
  const [workoutData, setWorkoutData] = useState<WorkoutData>({
    date: new Date().toISOString().split('T')[0],
    time: '19:18',
    distance: 5.12,
    duration: '00:40:24',
    pace: "7'53\"",
    calories: 371,
    bgImage: null,
    points: []
  });

  const handleUpdateData = (updates: Partial<WorkoutData>) => {
    setWorkoutData(prev => ({ ...prev, ...updates }));
  };

  const handleUpdatePoints = (points: Point[]) => {
    setWorkoutData(prev => ({ ...prev, points }));
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-0 md:p-4">
      <div className="w-full max-w-md bg-black md:rounded-[3rem] md:shadow-2xl md:shadow-orange-500/10 overflow-hidden min-h-screen md:min-h-[844px] border-0 md:border-[8px] border-zinc-900">
        {currentScreen === Screen.SETUP ? (
          <SetupScreen 
            data={workoutData} 
            onUpdate={handleUpdateData} 
            onNext={() => setCurrentScreen(Screen.PREVIEW)} 
          />
        ) : (
          <WorkoutScreen 
            data={workoutData} 
            onUpdatePoints={handleUpdatePoints}
            onBack={() => setCurrentScreen(Screen.SETUP)} 
          />
        )}
      </div>
      
      {/* Decorative desktop elements */}
      <div className="hidden lg:block fixed left-10 bottom-10">
        <h2 className="text-zinc-800 text-6xl font-black rotate-[-5deg]">WORKOUT<br/>RECORDER</h2>
      </div>
    </div>
  );
};

export default App;
