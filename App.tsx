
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
    <div className="h-[100dvh] w-full bg-black flex items-center justify-center">
      {/* Container simulating a phone screen. On mobile it's 100% of the viewport */}
      <div className="w-full h-full md:h-[844px] md:max-w-[390px] bg-black md:rounded-[3rem] md:shadow-[0_0_100px_rgba(249,115,22,0.15)] overflow-hidden relative md:border-[8px] border-zinc-900">
        {currentScreen === Screen.SETUP ? (
          <div className="h-full overflow-y-auto pb-safe">
            <SetupScreen 
              data={workoutData} 
              onUpdate={handleUpdateData} 
              onNext={() => setCurrentScreen(Screen.PREVIEW)} 
            />
          </div>
        ) : (
          <div className="h-full w-full">
            <WorkoutScreen 
              data={workoutData} 
              onUpdatePoints={handleUpdatePoints}
              onBack={() => setCurrentScreen(Screen.SETUP)} 
            />
          </div>
        )}
      </div>
      
      {/* Decoration for Desktop only */}
      <div className="hidden xl:block fixed left-12 bottom-12 pointer-events-none">
        <h2 className="text-zinc-900 text-8xl font-black rotate-[-3deg] select-none leading-none opacity-50">
          WORKOUT<br/>MAKER
        </h2>
      </div>
    </div>
  );
};

export default App;
