
import React, { useState, useEffect } from 'react';
import { WorkoutData, Screen } from '../types';
import { calculatePace, calculateCalories } from '../utils';
import AndroidStatusBar from './AndroidStatusBar';

interface SetupScreenProps {
  data: WorkoutData;
  onUpdate: (data: Partial<WorkoutData>) => void;
  onNext: () => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ data, onUpdate, onNext }) => {
  const [paceInfo, setPaceInfo] = useState({ paceStr: "0'00\"", isFast: false });
  const [calories, setCalories] = useState(0);

  useEffect(() => {
    const pace = calculatePace(data.distance, data.duration);
    setPaceInfo(pace);
    const kcal = calculateCalories(data.distance);
    setCalories(kcal);
    onUpdate({ pace: pace.paceStr, calories: kcal });
  }, [data.distance, data.duration]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdate({ bgImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-full bg-black">
      <AndroidStatusBar />
      <div className="max-w-md mx-auto p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 flex-1 overflow-y-auto">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Генератор Тренировок</h1>
          <p className="text-zinc-400 text-sm">Настройте параметры для генерации скриншота</p>
        </header>

        <div className="bg-zinc-900/50 rounded-3xl p-6 border border-zinc-800 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Дата</label>
              <input 
                type="date" 
                value={data.date}
                onChange={(e) => onUpdate({ date: e.target.value })}
                className="w-full bg-zinc-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-orange-500 transition-all outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Время</label>
              <input 
                type="time" 
                value={data.time}
                onChange={(e) => onUpdate({ time: e.target.value })}
                className="w-full bg-zinc-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-orange-500 transition-all outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Дистанция (км)</label>
              <input 
                type="number" 
                step="0.01"
                value={data.distance}
                onChange={(e) => onUpdate({ distance: parseFloat(e.target.value) || 0 })}
                className="w-full bg-zinc-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-orange-500 transition-all outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Длительность (ЧЧ:ММ:СС)</label>
              <input 
                type="text" 
                placeholder="00:40:24"
                value={data.duration}
                onChange={(e) => onUpdate({ duration: e.target.value })}
                className="w-full bg-zinc-800 border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-orange-500 transition-all outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Карта фона (изображение)</label>
            <div className="flex items-center gap-3">
              <label className="flex-1 cursor-pointer bg-zinc-800 hover:bg-zinc-700 transition-colors rounded-xl p-3 text-zinc-400 text-sm flex items-center gap-2 truncate">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{data.bgImage ? "Карта загружена" : "Выбрать файл..."}</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
              {data.bgImage && (
                <button 
                  onClick={() => onUpdate({ bgImage: null })}
                  className="bg-red-500/20 text-red-500 p-3 rounded-xl hover:bg-red-500/30 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
            <div className="text-center p-3 bg-zinc-800/30 rounded-2xl">
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Средний темп</p>
              <p className={`text-xl font-black ${paceInfo.isFast ? 'text-red-500' : 'text-white'}`}>{paceInfo.paceStr}</p>
            </div>
            <div className="text-center p-3 bg-zinc-800/30 rounded-2xl">
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Калории</p>
              <p className="text-xl font-black text-white">{calories} <span className="text-xs font-normal text-zinc-400">ккал</span></p>
            </div>
          </div>

          {paceInfo.isFast && (
            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl flex items-center gap-3 animate-pulse">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-red-500 text-xs font-bold leading-tight">Внимание! Темп слишком высок для человека. Это может быть похоже на ошибку в данных.</p>
            </div>
          )}
        </div>

        <button 
          onClick={onNext}
          disabled={data.distance <= 0}
          className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-black font-black py-4 rounded-2xl text-lg shadow-lg shadow-orange-500/20 active:scale-[0.98]"
        >
          ПОДТВЕРДИТЬ
        </button>

        <div className="text-center text-[10px] text-zinc-600 space-y-1">
          <p>Расчет на вес: 73 кг | Рост: 188 см</p>
        </div>
      </div>
    </div>
  );
};

export default SetupScreen;
