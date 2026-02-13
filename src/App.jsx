import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GrayScott } from './simulation/GrayScott';
import { Renderer } from './rendering/Renderer';
import { PRESETS, getPreset } from './simulation/presets';
import { COLORMAP_NAMES } from './rendering/colormaps';
import Controls from './ui/Controls';

const GRID_SIZE = 512;

function App() {
  const canvasRef = useRef(null);
  const simulationRef = useRef(null);
  const rendererRef = useRef(null);
  const requestRef = useRef(null);
  const lastTimeRef = useRef(performance.now());
  const isMouseDownRef = useRef(false);

  const [f, setF] = useState(PRESETS.coral.f);
  const [k, setK] = useState(PRESETS.coral.k);
  const [speed, setSpeed] = useState(8);
  const [brushSize, setBrushSize] = useState(10);
  const [presetName, setPresetName] = useState('coral');
  const [colormapName, setColormapName] = useState('viridis');
  const [fps, setFps] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    simulationRef.current = new GrayScott(GRID_SIZE, GRID_SIZE);
    rendererRef.current = new Renderer(canvasRef.current);
    simulationRef.current.seed(GRID_SIZE / 2, GRID_SIZE / 2, 20);
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  useEffect(() => { if (simulationRef.current) simulationRef.current.setParams({ f, k }); }, [f, k]);
  useEffect(() => { if (rendererRef.current) rendererRef.current.setColormap(colormapName); }, [colormapName]);

  const handleReset = useCallback(() => {
    simulationRef.current.reset();
    simulationRef.current.seed(GRID_SIZE / 2, GRID_SIZE / 2, 20);
  }, []);

  const changePreset = useCallback((name) => {
    const preset = getPreset(name);
    setF(preset.f); setK(preset.k); setPresetName(name);
  }, []);

  const cycleColormap = useCallback(() => {
    setColormapName(prev => {
      const idx = COLORMAP_NAMES.indexOf(prev);
      return COLORMAP_NAMES[(idx + 1) % COLORMAP_NAMES.length];
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space') setIsPaused(p => !p);
      if (e.code === 'KeyR') handleReset();
      if (e.code === 'KeyC') cycleColormap();
      if (e.key >= '1' && e.key <= '6') changePreset(Object.keys(PRESETS)[parseInt(e.key) - 1]);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleReset, cycleColormap, changePreset]);

  const animate = useCallback((time) => {
    const dt = time - lastTimeRef.current;
    lastTimeRef.current = time;
    if (dt > 0) setFps(1000 / dt);
    if (simulationRef.current && rendererRef.current && !isPaused) {
      for (let i = 0; i < speed; i++) simulationRef.current.step();
      rendererRef.current.render(simulationRef.current.v);
    }
    requestRef.current = requestAnimationFrame(animate);
  }, [isPaused, speed]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [animate]);

  const handleMouseEvent = (e) => {
    if (!isMouseDownRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * GRID_SIZE;
    const y = ((e.clientY - rect.top) / rect.height) * GRID_SIZE;
    simulationRef.current.seed(x, y, brushSize);
  };

  return (
    <div className="w-screen h-screen bg-black overflow-hidden flex items-center justify-center relative">
      <canvas ref={canvasRef} width={GRID_SIZE} height={GRID_SIZE} className="w-full h-full object-contain cursor-crosshair" onMouseDown={(e) => { isMouseDownRef.current = true; handleMouseEvent(e); }} onMouseMove={handleMouseEvent} onMouseUp={() => { isMouseDownRef.current = false; }} onMouseLeave={() => { isMouseDownRef.current = false; }} />
      <Controls f={f} setF={setF} k={k} setK={setK} speed={speed} setSpeed={setSpeed} brushSize={brushSize} setBrushSize={setBrushSize} presetName={presetName} setPreset={changePreset} colormapName={colormapName} setColormap={setColormapName} fps={fps} isPaused={isPaused} setIsPaused={setIsPaused} onReset={handleReset} />
    </div>
  );
}

export default App;
