# Gray-Scott Reaction-Diffusion Simulator

A real-time simulation of chemical reaction-diffusion patterns using the Gray-Scott model.

## The Science

The Gray-Scott model simulates two virtual chemicals U and V reacting and diffusing across a 2D grid.

**The equations:**
```
dU/dt = Du * ∇²U  -  U*V²  +  f*(1 - U)
dV/dt = Dv * ∇²V  +  U*V²  -  (f + k)*V
```

- `U`: Feed chemical (starts at 1.0)
- `V`: Seed chemical (injected by user)
- `Du`, `Dv`: Diffusion rates
- `f`: Feed rate
- `k`: Kill rate
- `∇²`: Discrete Laplacian (5-point stencil)

## Tech Stack
- **React**: UI components and state management.
- **Vite**: Build tool and dev server.
- **Tailwind CSS**: Styling.
- **Vitest**: Unit testing.
- **Canvas 2D**: High-performance rendering with `ImageData`.
- **Float32Array**: Optimized simulation grid.

## Features
- Real-time 512x512 simulation.
- 6 Presets (Coral, Spots, Stripes, Mitosis, Labyrinth, Worms).
- 4 Colormaps (Viridis, Plasma, Inferno, Grayscale).
- Interactive mouse painting.
- Keyboard shortcuts for all major functions.

## How to Run
```bash
npm install
npm run dev
```

## How to Test
```bash
npm test
```

## Controls
- **Space**: Pause/Resume
- **R**: Reset simulation
- **C**: Cycle Colormaps
- **1-6**: Load Presets
- **Mouse Drag**: Inject Chemical V
