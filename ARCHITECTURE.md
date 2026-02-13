# Architecture

## Simulation Engine
- **Data Structure**: `Float32Array` for `u`, `v`, `nextU`, `nextV`. Double-buffering is used to avoid race conditions during the Laplacian computation.
- **Algorithm**: Euler method for time integration. The discrete Laplacian uses a 5-point stencil with toroidal (wrapping) boundary conditions.
- **Performance**: The loop is optimized by pre-calculating neighbor indices and using typed arrays.

## Rendering Pipeline
- **Canvas 2D**: Uses `putImageData` for direct pixel manipulation.
- **Colormaps**: Pre-computed 256-entry Look-Up Tables (LUTs) for fast color mapping from chemical concentration to RGBA pixels.
- **Optimization**: Rendering is decoupled from the simulation steps. Multiple simulation steps can run per animation frame.

## UI Design
- **React**: Manages the parameter state (f, k, speed) and handles keyboard/mouse events.
- **Controls**: Minimal dark theme overlaying the simulation.
