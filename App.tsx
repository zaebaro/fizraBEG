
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
    <div className="min-h-screen w-full flex flex-col items-center justify-start gap-12">
      {/* Container for the "Phone" */}
      <div className="relative group">
        {/* Device Frame */}
        <div className="w-[414px] h-[896px] bg-black rounded-[3.5rem] shadow-[0_0_150px_rgba(0,0,0,0.8),0_0_50px_rgba(249,115,22,0.1)] overflow-hidden relative border-[12px] border-zinc-900 flex flex-col scale-90 sm:scale-100 origin-top transition-transform">
          
          {/* Inner Content */}
          <div className="flex-1 overflow-hidden relative bg-black">
            {currentScreen === Screen.SETUP ? (
              <div className="h-full overflow-y-auto">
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
        </div>

        {/* Decorative elements for the frame */}
        <div className="absolute -left-3 top-32 w-1.5 h-16 bg-zinc-800 rounded-l-md"></div>
        <div className="absolute -left-3 top-52 w-1.5 h-12 bg-zinc-800 rounded-l-md"></div>
        <div className="absolute -right-3 top-44 w-1.5 h-24 bg-zinc-800 rounded-r-md"></div>
      </div>
      
      <div className="text-center max-w-sm px-6 pb-20">
        <h2 className="text-zinc-500 text-sm font-bold uppercase tracking-[0.2em] mb-4">Инструкция</h2>
        <p className="text-zinc-600 text-xs leading-relaxed">
          Настройте данные, нарисуйте маршрут и сделайте скриншот области выше. 
          Ширина области зафиксирована (414px) для идеальной пропорции.
        </p>
      </div>
    </div>
  );
};

export default App;
