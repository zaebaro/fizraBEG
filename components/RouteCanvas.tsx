
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Point } from '../types';

interface RouteCanvasProps {
  bgImage: string | null;
  onPointsUpdate: (points: Point[]) => void;
  initialPoints?: Point[];
}

const RouteCanvas: React.FC<RouteCanvasProps> = ({ bgImage, onPointsUpdate, initialPoints = [] }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [points, setPoints] = useState<Point[]>(initialPoints);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (points.length < 2) return;

    ctx.beginPath();
    ctx.strokeStyle = '#00AAFF';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowBlur = 8;
    ctx.shadowColor = 'rgba(0, 170, 255, 0.4)';

    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Start
    const start = points[0];
    ctx.beginPath();
    ctx.fillStyle = '#22c55e';
    ctx.arc(start.x, start.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();

    // End
    const end = points[points.length - 1];
    ctx.beginPath();
    ctx.fillStyle = '#f97316';
    ctx.arc(end.x, end.y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [points]);

  // Стабильное изменение размера через ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        const { width, height } = entry.contentRect;
        // Устанавливаем размер холста только если он изменился и не равен 0
        if (width > 0 && height > 0) {
          canvas.width = width;
          canvas.height = height;
          draw(); // Перерисовываем после изменения размера
        }
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, [draw]);

  useEffect(() => {
    draw();
  }, [draw]);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    } else {
      return null;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    const coords = getCoordinates(e);
    if (!coords) return;
    setPoints([coords]);
    setIsDrawing(true);
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const coords = getCoordinates(e);
    if (!coords) return;
    setPoints(prev => [...prev, coords]);
    if ('touches' in e && e.cancelable) e.preventDefault();
  };

  const handleEnd = () => {
    if (isDrawing) {
      setIsDrawing(false);
      onPointsUpdate(points);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full bg-[#0a0a0a] overflow-hidden touch-none">
      {bgImage && (
        <img 
          src={bgImage} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none" 
          alt="Map Background" 
          style={{ objectPosition: 'center' }}
        />
      )}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-crosshair z-10"
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
      />
      <div className="absolute top-4 right-4 z-20">
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            setPoints([]); 
            onPointsUpdate([]); 
          }}
          className="bg-black/60 backdrop-blur-md p-3 rounded-full border border-white/10 active:scale-90 transition-transform"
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
