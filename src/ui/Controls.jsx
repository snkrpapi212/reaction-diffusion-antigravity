import React from 'react';
import { COLORMAP_NAMES } from '../rendering/colormaps';
import { PRESETS } from '../simulation/presets';

const Controls = ({ f, setF, k, setK, speed, setSpeed, brushSize, setBrushSize, presetName, setPreset, colormapName, setColormap, fps, isPaused, setIsPaused, onReset }) => {
  return (
    <div className="absolute top-4 left-4 p-4 bg-black/70 text-white rounded-lg backdrop-blur-md w-72 border border-white/20 select-none">
      <h1 className="text-xl font-bold mb-4 border-b border-white/20 pb-2">Gray-Scott RD</h1>
      <div className="flex justify-between items-center mb-4 text-xs font-mono">
        <span>FPS: {Math.round(fps)}</span>
        <span className={isPaused ? "text-red-400" : "text-green-400"}>{isPaused ? "PAUSED" : "RUNNING"}</span>
      </div>
      <div className="space-y-4">
        <ControlSlider label="Feed Rate (f)" value={f} min={0.01} max={0.1} step={0.0001} onChange={setF} />
        <ControlSlider label="Kill Rate (k)" value={k} min={0.04} max={0.07} step={0.0001} onChange={setK} />
        <ControlSlider label="Speed" value={speed} min={1} max={16} step={1} onChange={setSpeed} />
        <ControlSlider label="Brush Size" value={brushSize} min={5} max={30} step={1} onChange={setBrushSize} />
        <div className="flex flex-col gap-1">
          <label className="text-xs uppercase font-bold text-gray-400">Preset</label>
          <select value={presetName} onChange={(e) => setPreset(e.target.value)} className="bg-gray-800 border border-gray-600 rounded p-1 text-sm outline-none focus:border-blue-500">
            {Object.keys(PRESETS).map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs uppercase font-bold text-gray-400">Colormap</label>
          <select value={colormapName} onChange={(e) => setColormap(e.target.value)} className="bg-gray-800 border border-gray-600 rounded p-1 text-sm outline-none focus:border-blue-500">
            {COLORMAP_NAMES.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button onClick={() => setIsPaused(!isPaused)} className={`p-2 rounded font-bold text-sm ${isPaused ? 'bg-green-600 hover:bg-green-500' : 'bg-yellow-600 hover:bg-yellow-500'}`}>{isPaused ? 'RESUME' : 'PAUSE'}</button>
          <button onClick={onReset} className="bg-red-600 hover:bg-red-500 p-2 rounded font-bold text-sm">RESET</button>
        </div>
      </div>
      <div className="mt-6 text-[10px] text-gray-400 font-mono leading-tight">
        <p>SHORTCUTS: SPACE: Pause, R: Reset, C: Colormap, 1-6: Presets</p>
      </div>
    </div>
  );
};

const ControlSlider = ({ label, value, min, max, step, onChange }) => (
  <div className="flex flex-col gap-1">
    <div className="flex justify-between text-xs"><label className="uppercase font-bold text-gray-400">{label}</label><span className="font-mono">{value.toFixed(4)}</span></div>
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500" />
  </div>
);

export default Controls;
