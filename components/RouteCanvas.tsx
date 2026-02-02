
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Point } from '../types';

interface RouteCanvasProps {
  bgImage: string | null;
  onPointsUpdate: (points: Point[]) => void;
  initialPoints?: Point[];
}

const RouteCanvas: React.FC<RouteCanvasProps> = ({ bgImage, onPointsUpdate, initialPoints = [] }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [points, setPoints] = useState<Point[]>(initialPoints);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (points.length < 2) return;

    // Draw the main blue path
    ctx.beginPath();
    ctx.strokeStyle = '#00AAFF';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowBlur = 4;
    ctx.shadowColor = 'rgba(0, 170, 255, 0.5)';

    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    // Reset shadow for markers
    ctx.shadowBlur = 0;

    // Start Marker (Green circle with a person icon - simplified)
    const start = points[0];
    ctx.beginPath();
    ctx.fillStyle = '#22c55e'; // green-500
    ctx.arc(start.x, start.y, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Simple stick figure icon for Start
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y - 4);
    ctx.lineTo(start.x, start.y + 4);
    ctx.moveTo(start.x - 3, start.y - 1);
    ctx.lineTo(start.x + 3, start.y - 1);
    ctx.moveTo(start.x, start.y + 4);
    ctx.lineTo(start.x - 3, start.y + 8);
    ctx.moveTo(start.x, start.y + 4);
    ctx.lineTo(start.x + 3, start.y + 8);
    ctx.stroke();

    // End Marker (Orange location pin - simplified)
    const end = points[points.length - 1];
    ctx.beginPath();
    ctx.fillStyle = '#f97316'; // orange-500
    ctx.moveTo(end.x, end.y);
    ctx.lineTo(end.x - 8, end.y - 16);
    ctx.arc(end.x, end.y - 16, 8, Math.PI, 0);
    ctx.lineTo(end.x, end.y);
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Dot in center of pin
    ctx.beginPath();
    ctx.fillStyle = 'white';
    ctx.arc(end.x, end.y - 16, 2, 0, Math.PI * 2);
    ctx.fill();

  }, [points]);

  useEffect(() => {
    draw();
  }, [draw]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setPoints([{ x, y }]);
    setIsDrawing(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setPoints(prev => [...prev, { x, y }]);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
    onPointsUpdate(points);
  };

  return (
    <div className="relative w-full h-full bg-[#1a1a1a] overflow-hidden">
      {bgImage ? (
        <img 
          src={bgImage} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none" 
          alt="Map Background" 
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-zinc-700 pointer-events-none text-center p-4">
          <p>Загрузите карту в настройках или рисуйте здесь на темном фоне</p>
        </div>
      )}
      <canvas
        ref={canvasRef}
        width={500}
        height={500}
        className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      />
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button 
          onClick={() => { setPoints([]); onPointsUpdate([]); }}
          className="bg-black/50 p-2 rounded-full border border-white/20 hover:bg-black/80 transition-colors"
          title="Очистить маршрут"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default RouteCanvas;
