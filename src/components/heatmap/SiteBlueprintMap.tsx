import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TransformWrapper, TransformComponent, useControls } from 'react-zoom-pan-pinch';
import { Minus, Plus, Maximize } from 'lucide-react';
import { BlueprintZone } from '../../data/mockBlueprintZones';
import { useSafety } from '../../context/SafetyContext';

interface SiteBlueprintMapProps {
  imageUrl: string;
  zones: BlueprintZone[];
  selectedZoneId: string | null;
  onZoneSelect: (zone: BlueprintZone) => void;
}


export const SiteBlueprintMap: React.FC<SiteBlueprintMapProps> = ({
  imageUrl,
  zones,
  selectedZoneId,
  onZoneSelect
}) => {
  const { isDarkMode } = useSafety();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    
    // Scale for high DPI
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const W = rect.width * dpr;
    const H = rect.height * dpr;
    canvas.width = W;
    canvas.height = H;

    // 1. Build the true thermal Palette (blue -> cyan -> green -> yellow -> red)
    const buildPalette = () => {
      const c = document.createElement('canvas');
      c.width = 256; c.height = 1;
      const pctx = c.getContext('2d');
      if (!pctx) return new Uint8ClampedArray(256 * 4);
      const grd = pctx.createLinearGradient(0,0,256,0);
      if (isDarkMode) {
        grd.addColorStop(0.00, 'rgba(0,0,255,0)');
        grd.addColorStop(0.18, 'rgba(43,109,255,0.9)');
        grd.addColorStop(0.38, 'rgba(22,214,255,0.95)');
        grd.addColorStop(0.55, 'rgba(53,224,107,0.95)');
        grd.addColorStop(0.75, 'rgba(242,225,29,0.95)');
        grd.addColorStop(0.92, 'rgba(255,77,46,0.98)');
        grd.addColorStop(1.00, 'rgba(226,31,31,1)');
      } else {
        grd.addColorStop(0.00, 'rgba(150,200,255,0)');
        grd.addColorStop(0.18, 'rgba(100,180,255,0.2)');
        grd.addColorStop(0.38, 'rgba(22,214,255,0.6)');
        grd.addColorStop(0.55, 'rgba(53,224,107,0.8)');
        grd.addColorStop(0.75, 'rgba(242,225,29,0.9)');
        grd.addColorStop(0.92, 'rgba(255,77,46,0.95)');
        grd.addColorStop(1.00, 'rgba(226,31,31,1)');
      }
      pctx.fillStyle = grd;
      pctx.fillRect(0,0,256,1);
      return pctx.getImageData(0,0,256,1).data;
    };
    const PALETTE = buildPalette();

    // 2. Draw monochrome alpha blobs
    const heat = document.createElement('canvas');
    heat.width = W; heat.height = H;
    const hctx = heat.getContext('2d');
    if (!hctx) return;

    zones.forEach(zone => {
      let weight = 0.40;
      let radiusScale = 0.12;
      
      if (zone.risk === 'SIF Potential') { weight = 1.0; radiusScale = 0.20; }
      else { weight = 0.40; radiusScale = 0.12; }

      const px = ((zone.x + zone.w / 2) / 100) * W;
      const py = ((zone.y + zone.h / 2) / 100) * H;
      const r = radiusScale * Math.max(W, H);

      const grd = hctx.createRadialGradient(px,py,0,px,py,r);
      grd.addColorStop(0, 'rgba(0,0,0,1)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      hctx.globalAlpha = weight;
      hctx.fillStyle = grd;
      hctx.beginPath(); hctx.arc(px,py,r,0,Math.PI*2); hctx.fill();
    });

    // 3. Colorize based on cumulative alpha
    const heatData = hctx.getImageData(0,0,W,H);
    const out = hctx.createImageData(W,H);
    for (let i=0; i<heatData.data.length; i+=4){
      const a = heatData.data[i+3];
      if (a === 0) continue;
      // Index into palette based on alpha
      const pi = a * 4;
      out.data[i]   = PALETTE[pi];
      out.data[i+1] = PALETTE[pi+1];
      out.data[i+2] = PALETTE[pi+2];
      out.data[i+3] = Math.min(255, a * (PALETTE[pi+3]/255) * 1.15);
    }
    hctx.putImageData(out,0,0);

    // 4. Render to main canvas
    ctx.clearRect(0,0,W,H);
    ctx.globalAlpha = 0.9;
    ctx.drawImage(heat,0,0);
    ctx.globalAlpha = 1;

  }, [zones, isDarkMode]);

  return (
    <div className="relative w-full aspect-[4/3] md:aspect-video min-h-[500px] bg-slate-50 dark:bg-[#0A0F1C] rounded-2xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white overflow-hidden isolate shadow-2xl z-0">
      <TransformWrapper initialScale={1} minScale={0.5} maxScale={4} limitToBounds={true} centerOnInit={true} wheel={{ step: 0.1 }}>
                <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full relative">
          
          {/* Abstract Tactical Grid Background instead of the picture */}
          <div 
            className="absolute inset-0 pointer-events-none z-0 opacity-[0.05] dark:opacity-[0.08]" 
            style={{
              backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }} 
          />

          {/* TRUE THERMAL HEATMAP CANVAS LAYER */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10 mix-blend-multiply dark:mix-blend-screen opacity-75 dark:opacity-100 pointer-events-none" style={{ width: '100%', height: '100%' }} />

          {/* INTERACTIVE ZONES LAYER (Transparent outlines) */}
          <div className="absolute inset-0 w-full h-full p-[2%] z-20">
            <div className="relative w-full h-full">
              {zones.map(zone => {
                const isSelected = selectedZoneId === zone.id;
                
                                  const borderClass = isSelected 
                    ? 'border-2 border-slate-900 dark:border-white shadow-[0_0_15px_rgba(255,255,255,0.15)] z-30 scale-105' 
                    : 'border border-slate-500/80 dark:border-white/40 hover:border-slate-700 dark:hover:border-white/80';
                  
                  const bgClass = isSelected
                    ? 'bg-slate-900/10 dark:bg-white/10'
                    : 'bg-transparent hover:bg-slate-900/5 dark:hover:bg-white/10';

                  const textClass = isSelected ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-white/80';
  
                  return (
                    <motion.div
                      key={zone.id}
                      onClick={(e) => { e.stopPropagation(); onZoneSelect(zone); }}
                      className={`
                        absolute cursor-pointer transition-all duration-200 flex flex-col items-center justify-center
                        rounded-lg ${borderClass} ${bgClass}
                      `}
                    style={{ left: `${zone.x}%`, top: `${zone.y}%`, width: `${zone.w}%`, height: `${zone.h}%` }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex flex-col items-center justify-center p-1 text-center pointer-events-none drop-shadow-lg w-full h-full">
                      <zone.icon className={`w-4 h-4 sm:w-5 sm:h-5 mb-1 ${textClass} shrink-0`} />
                      <span className={`text-[8px] sm:text-[9.5px] font-bold tracking-tight uppercase ${textClass} px-1 break-normal hyphens-none text-center leading-[1.15] drop-shadow-md`}>
                        {zone.name}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </TransformComponent>
      </TransformWrapper>

      {/* Continuous Legend Map Overlay */}
      <div className="absolute bottom-4 left-4 z-30 flex items-center gap-2 px-3 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-lg border border-slate-200 dark:border-slate-700 text-[9px] font-bold tracking-widest uppercase shadow-xl text-slate-700 dark:text-slate-300">
        <span>Low SIF Density</span>
        <div className="w-24 sm:w-32 h-2 rounded-full mx-2" style={{ background: 'linear-gradient(90deg, rgba(0,0,255,0) 0%, #2b6dff 18%, #16d6ff 38%, #35e06b 55%, #f2e11d 75%, #ff4d2e 92%, #e21f1f 100%)' }}></div>
        <span>High SIF Density</span>
      </div>
    </div>
  );
};
