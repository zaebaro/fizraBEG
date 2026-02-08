
import React, { useState, useEffect } from 'react';

const AndroidStatusBar: React.FC = () => {
  const [time, setTime] = useState('');
  const [battery] = useState(() => Math.floor(Math.random() * 70) + 15); // От 15% до 85%

  useEffect(() => {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    setTime(`${h}:${m}`);
  }, []);

  return (
    <div className="flex justify-between items-center px-5 pt-2 pb-1 text-[12px] font-medium text-white/90 z-50 select-none pointer-events-none bg-black">
      <div className="flex-none">{time}</div>
      
      {/* Центральный вырез удален по запросу пользователя */}
      
      <div className="flex items-center gap-2 justify-end">
        <div className="flex items-center gap-0.5">
           <span className="text-[9px] font-bold leading-none mr-0.5">4G</span>
           <div className="flex items-end gap-[1.5px] h-2.5">
             <div className="w-[2.5px] h-[30%] bg-white rounded-t-[0.5px]"></div>
             <div className="w-[2.5px] h-[50%] bg-white rounded-t-[0.5px]"></div>
             <div className="w-[2.5px] h-[75%] bg-white rounded-t-[0.5px]"></div>
             <div className="w-[2.5px] h-[100%] bg-white rounded-t-[0.5px]"></div>
           </div>
        </div>
        
        <div className="flex items-center gap-1 ml-1">
          <div className="w-5 h-2.5 border border-white/40 rounded-[2px] relative flex items-center p-[1px]">
             <div className="h-full bg-white rounded-[0.5px]" style={{ width: `${battery}%` }}></div>
             <div className="absolute -right-[2.5px] top-1/2 -translate-y-1/2 w-[1.5px] h-[40%] bg-white/60 rounded-r-[0.5px]"></div>
          </div>
          <span className="text-[10px] tabular-nums">{battery}%</span>
        </div>
      </div>
    </div>
  );
};

export default AndroidStatusBar;
