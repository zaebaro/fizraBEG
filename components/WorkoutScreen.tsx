
import React from 'react';
import { WorkoutData } from '../types';
import RouteCanvas from './RouteCanvas';
import { formatDisplayDate } from '../utils';

interface WorkoutScreenProps {
  data: WorkoutData;
  onUpdatePoints: (points: any[]) => void;
  onBack: () => void;
}

const WorkoutScreen: React.FC<WorkoutScreenProps> = ({ data, onUpdatePoints, onBack }) => {
  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden max-w-md mx-auto relative select-none">
      {/* Header */}
      <header className="px-4 pt-10 pb-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-medium text-white">Бег на улице</h1>
        </div>
        <button className="text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </header>

      {/* Tabs */}
      <nav className="flex px-6 pb-2 gap-8 text-zinc-500 text-sm font-medium z-20">
        <div className="relative pb-1">
          <span className="text-orange-500">Маршрут</span>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-orange-500"></div>
        </div>
        <span>Темп</span>
        <span>Схемы</span>
        <span>Подробно</span>
      </nav>

      {/* Main Map Content */}
      <main className="flex-1 relative">
        <RouteCanvas 
          bgImage={data.bgImage} 
          onPointsUpdate={onUpdatePoints}
          initialPoints={data.points}
        />
        
        {/* Right side floating icons (simulated) */}
        <div className="absolute right-4 top-10 flex flex-col gap-4">
          <button className="w-10 h-10 bg-black/40 backdrop-blur rounded-full flex items-center justify-center border border-white/10">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button className="w-10 h-10 bg-black/40 backdrop-blur rounded-full flex items-center justify-center border border-white/10">
            <span className="text-[10px] font-bold text-white">KM</span>
          </button>
        </div>
      </main>

      {/* Bottom Stats Section */}
      <footer className="bg-black/80 backdrop-blur-md pt-6 pb-12 px-6 z-30">
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-extrabold tracking-tighter text-white">{data.distance.toString().replace('.', ',')}</span>
              <span className="text-sm font-bold text-zinc-400">KM</span>
            </div>
            <p className="text-[11px] text-zinc-500 mt-1 uppercase tracking-wider">
              {formatDisplayDate(data.date, data.time)}
            </p>
          </div>
          
          <div className="bg-orange-500/10 border border-orange-500/30 px-3 py-1.5 rounded-full">
            <span className="text-[10px] font-black text-orange-500 tracking-wider">ДИНАМИЧЕСКОЕ ОТСЛЕЖИВАНИЕ</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/50 pt-4">
          <div className="space-y-1">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium">Длительность</p>
            <p className="text-xl font-bold text-white tracking-tight">{data.duration}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium">Средний темп</p>
            <p className="text-xl font-bold text-white tracking-tight">{data.pace}</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium">Калории</p>
            <p className="text-xl font-bold text-white tracking-tight">{data.calories} <span className="text-[10px] font-normal text-zinc-500">ккал</span></p>
          </div>
        </div>
        
        {/* Branding placeholder */}
        <div className="mt-6 flex items-center gap-2 opacity-30 grayscale">
          <img src="https://picsum.photos/40/15" alt="Google" className="h-3" />
          <span className="text-[8px] text-zinc-400">Google Карты</span>
        </div>
      </footer>
    </div>
  );
};

export default WorkoutScreen;
