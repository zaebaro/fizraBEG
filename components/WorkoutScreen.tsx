
import React from 'react';
import { WorkoutData } from '../types';
import RouteCanvas from './RouteCanvas';
import { formatDisplayDate } from '../utils';
import AndroidStatusBar from './AndroidStatusBar';

interface WorkoutScreenProps {
  data: WorkoutData;
  onUpdatePoints: (points: any[]) => void;
  onBack: () => void;
}

const WorkoutScreen: React.FC<WorkoutScreenProps> = ({ data, onUpdatePoints, onBack }) => {
  return (
    <div className="flex flex-col h-full w-full bg-black overflow-hidden relative select-none">
      {/* Status Bar */}
      <AndroidStatusBar />

      {/* Header */}
      <header className="flex-none px-4 pt-4 pb-4 flex items-center justify-between z-20 bg-black">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-white p-1 active:opacity-50 transition-opacity">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-white tracking-tight">Бег на улице</h1>
        </div>
        <button className="text-white p-1 active:opacity-50 transition-opacity">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </header>

      {/* Tabs */}
      <nav className="flex-none flex px-6 pb-2 gap-8 text-zinc-500 text-sm font-bold z-20 bg-black">
        <div className="relative pb-1">
          <span className="text-orange-500">Маршрут</span>
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-orange-500 rounded-full"></div>
        </div>
        <span className="opacity-40">Темп</span>
        <span className="opacity-40">Схемы</span>
        <span className="opacity-40">Подробно</span>
      </nav>

      {/* Main Map Content */}
      <main className="flex-1 relative border-y border-zinc-900/50 min-h-0 bg-black">
        <RouteCanvas 
          bgImage={data.bgImage} 
          onPointsUpdate={onUpdatePoints}
          initialPoints={data.points}
        />
        
        {/* Right side floating icons */}
        <div className="absolute right-4 top-8 flex flex-col items-center gap-6 z-40 pointer-events-none">
          <button className="flex-none w-12 h-12 bg-black/50 backdrop-blur-3xl rounded-full flex items-center justify-center border border-white/20 shadow-2xl pointer-events-auto active:scale-90 transition-transform">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          
          <div className="flex-none w-12 h-12 bg-black/50 backdrop-blur-3xl rounded-full flex items-center justify-center border border-white/20 shadow-2xl">
            <span className="text-[12px] font-black text-white tracking-widest leading-none">KM</span>
          </div>
        </div>
      </main>

      {/* Bottom Stats Section */}
      <footer className="flex-none bg-black pt-8 pb-14 px-6 z-30 shadow-[0_-20px_40px_rgba(0,0,0,0.8)] border-t border-zinc-900">
        <div className="flex items-start justify-between mb-10">
          <div className="flex flex-col">
            <div className="flex items-baseline">
              <span className="text-[5.5rem] font-[1000] tracking-tighter text-white leading-[0.7] mb-2">
                {data.distance.toFixed(2).replace('.', ',')}
              </span>
              <span className="text-xl font-black text-white ml-2">KM</span>
            </div>
            {/* Четкий отступ mt-6 гарантирует, что дата всегда будет под цифрами */}
            <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mt-6 leading-none whitespace-nowrap">
              {formatDisplayDate(data.date, data.time)}
            </p>
          </div>
          
          <div className="mt-3">
            <div className="bg-orange-500/5 border border-orange-500/20 px-4 py-2 rounded-full">
              <span className="text-[10px] font-black text-orange-500 tracking-tighter uppercase whitespace-nowrap">Динамическое отслеживание</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-900">
          <div className="space-y-2">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Длительность</p>
            <p className="text-2xl font-black text-white leading-none">{data.duration}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Темп</p>
            <p className="text-2xl font-black text-white leading-none">{data.pace}</p>
          </div>
          <div className="space-y-2">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Калории</p>
            <p className="text-2xl font-black text-white leading-none">
              {data.calories} <span className="text-xs font-bold text-zinc-500 lowercase">ккал</span>
            </p>
          </div>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-2 opacity-20 grayscale">
          <div className="bg-white h-3 w-16 rounded-sm"></div>
          <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest">Google Maps Engine</span>
        </div>
      </footer>
    </div>
  );
};

export default WorkoutScreen;
