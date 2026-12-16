# 👨‍💻 Development Guide - Extending the Rubik's Cube Solver

## 🏗️ Architecture Overview

The project uses a **modular, class-based architecture** designed for easy extension:

```
┌─────────────────────────────────────────────┐
│          RubiksCubeApp (Controller)         │
│  Orchestrates all subsystems & UI events    │
└──────────────┬──────────────────────────────┘
               │
      ┌────────┴────────┬────────────┬──────────────┐
      │                 │            │              │
   ┌──▼──┐        ┌────▼───┐  ┌────▼────┐  ┌────▼──────┐
   │State│        │Renderer│  │Animation│  │Algorithms │
   │Mgmt │        │ (Three)│  │ System  │  │  (Solver) │
   └─────┘        └────────┘  └─────────┘  └───────────┘
      │
  ┌───┴────────┐
  │            │
┌─▼──┐    ┌───▼──┐
│Move│    │State │
│Log │    │Check │
└────┘    └──────┘
```

## 📂 Code Organization

### File Structure
```
scripts.js:
  ├─ Configuration (CONFIG, COLORS, FACE_COLORS)
  ├─ CubeletState (individual piece representation)
  ├─ CubeState (complete cube state management)
  ├─ CubeRenderer (Three.js visualization)
  ├─ AnimationSystem (animation orchestration)
  ├─ SolvingAlgorithm (solver implementations)
  ├─ RubiksCubeApp (main controller)
  └─ Initialization (DOMContentLoaded listener)
```

## 🔧 Extending Core Features

### 1. Adding Manual Move Controls

**Goal**: Let users perform individual moves like pressing R, L, U, D, F, B

**Implementation**:

```javascript
// In RubiksCubeApp class, add to HTML first:
// <div id="manual-controls">
//   <button id="move-r">R</button>
//   <button id="move-l">L</button>
//   <!-- etc -->
// </div>

class RubiksCubeApp {
    setupEventListeners() {
        // ... existing code ...
        
        // Add manual move buttons
        document.getElementById('move-r').addEventListener('click', () => {
            this.applyManualMove('R');
        });
        document.getElementById('move-l').addEventListener('click', () => {
            this.applyManualMove('L');
        });
        // ... repeat for all 6 faces ...
    }

    applyManualMove(move) {
        this.cubeState.applyMove(move);
        
        // Animate the move
        const axis = this.getMoveAxis(move);
        const layer = this.getMoveLayer(move);
        const clockwise = !move.includes("'");
        
        this.animationSystem.animateSliceRotation(
            axis, layer, clockwise, 
            CONFIG.animationDuration / this.animationSystem.speedMultiplier,
            this.cubeState
        ).then(() => {
            this.renderer.renderCubeState(this.cubeState);
            this.updateUI();
        });
    }

    getMoveAxis(move) {
        const firstChar = move[0];
        if (firstChar === 'R' || firstChar === 'L') return 'x';
        if (firstChar === 'U' || firstChar === 'D') return 'y';
        if (firstChar === 'F' || firstChar === 'B') return 'z';
    }

    getMoveLayer(move) {
        const firstChar = move[0];
        return (firstChar === 'R' || firstChar === 'U' || firstChar === 'F') ? 1 : -1;
    }
}
```

### 2. Implementing Kociemba's Algorithm

**Goal**: Replace dummy solver with true optimal solver

**Implementation**:

```javascript
class KociembaAlgorithm {
    // Requires significant mathematical implementation
    // See: http://kociemba.org/
    
    static async solve(cubeState) {
        // 1. Convert cube state to Kociemba notation
        const coordinateState = this.cubeToCoordinates(cubeState);
        
        // 2. Use two-phase algorithm
        const phase1Solution = this.solvePhase1(coordinateState);
        const phase2Solution = this.solvePhase2(
            this.applyMoves(coordinateState, phase1Solution)
        );
        
        // 3. Convert back to Rubik's notation
        return [...phase1Solution, ...phase2Solution];
    }

    static cubeToCoordinates(cubeState) {
        // Convert 27 cubelets to mathematical coordinates
        // Requires permutation theory
        return {
            corners: this.getCornerPermutation(cubeState),
            edges: this.getEdgePermutation(cubeState),
            // ... other coordinates ...
        };
    }

    static solvePhase1(state) {
        // Reduce problem to subgroup
        // Find moves to reach G1 group
    }

    static solvePhase2(state) {
        // Solve within G1 group
        // Find optimal final moves
    }
}

// Usage in SolvingAlgorithm:
static solveKociemba(cubeState) {
    return KociembaAlgorithm.solve(cubeState);
}
```

### 3. Adding Notation Parser

**Goal**: Support input like "R U R' U'"

**Implementation**:

```javascript
class NotationParser {
    static parseSequence(notation) {
        // "R U R' U R U2 R'" → ['R', 'U', "R'", 'U', 'R', 'U2', "R'"]
        
        const moves = [];
        const tokens = notation.trim().split(/\s+/);
        
        tokens.forEach(token => {
            if (this.isValidMove(token)) {
                moves.push(token);
            }
        });
        
        return moves;
    }

    static isValidMove(move) {
        const valid = /^[RLUDFBMXYZ]'?2?$/.test(move);
        return valid;
    }
}

// Usage in UI:
class RubiksCubeApp {
    setupEventListeners() {
        // ... existing code ...
        
        document.getElementById('notation-input').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const sequence = NotationParser.parseSequence(e.target.value);
                this.playSolutionMoves(sequence);
            }
        });
    }
}
```

### 4. Adding Slice Moves (M, E, S)

**Goal**: Support middle-layer rotations

**Implementation**:

```javascript
class CubeState {
    applyMove(move) {
        const moves = {
            // ... existing moves ...
            
            // Middle layer moves
            'M': () => this.rotateSlice('x', 0, true),
            "M'": () => this.rotateSlice('x', 0, false),
            'M2': () => { this.rotateSlice('x', 0, true); this.rotateSlice('x', 0, true); },
            
            'E': () => this.rotateSlice('y', 0, true),
            "E'": () => this.rotateSlice('y', 0, false),
            'E2': () => { this.rotateSlice('y', 0, true); this.rotateSlice('y', 0, true); },
            
            'S': () => this.rotateSlice('z', 0, true),
            "S'": () => this.rotateSlice('z', 0, false),
            'S2': () => { this.rotateSlice('z', 0, true); this.rotateSlice('z', 0, true); },
        };

        if (moves[move]) {
            moves[move]();
            this.moveHistory.push(move);
        }
    }
}
```

## 🎨 UI Enhancements

### 1. Dark/Light Mode Toggle

```javascript
// In style.css, create two themes:
:root {
    --bg-primary: #1a1a1a;
    --bg-secondary: #2a2a2a;
    --text-primary: #e0e0e0;
    --accent: #00d4ff;
}

body.light-mode {
    --bg-primary: #f5f5f5;
    --bg-secondary: #ffffff;
    --text-primary: #333333;
    --accent: #0066ff;
}

// In JavaScript:
class RubiksCubeApp {
    setupEventListeners() {
        document.getElementById('theme-toggle').addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
        });
    }
}
```

### 2. Keyboard Shortcuts

```javascript
class KeyboardControl {
    static init() {
        document.addEventListener('keydown', (e) => {
            const app = window.rubiksCubeApp;
            
            switch(e.key.toUpperCase()) {
                case 'S': app.scramble(); break;
                case 'O': app.solve(); break;  // "sOlve"
                case 'R': app.reset(); break;
                case 'P': app.togglePause(); break;
                case 'ArrowLeft': app.stepPrev(); break;
                case 'ArrowRight': app.stepNext(); break;
            }
        });
    }
}

// Initialize in RubiksCubeApp constructor:
constructor() {
    // ... existing code ...
    KeyboardControl.init();
}
```

## 🚀 Performance Optimizations

### 1. Use InstancedMesh for Cubelets

```javascript
class CubeRenderer {
    renderCubeStateOptimized(cubeState) {
        const geometry = new THREE.BoxGeometry(size - gap, size - gap, size - gap);
        const materials = [];
        
        // Create 6 materials (one per face color)
        for (let i = 0; i < 6; i++) {
            materials.push(new THREE.MeshPhongMaterial({ color: FACE_COLORS[i] }));
        }
        
        // Use InstancedMesh for better performance
        const mesh = new THREE.InstancedMesh(geometry, materials, 27);
        
        let index = 0;
        cubeState.cubelets.forEach(cubelet => {
            const position = new THREE.Vector3(
                cubelet.position.x * size,
                cubelet.position.y * size,
                cubelet.position.z * size
            );
            const quaternion = new THREE.Quaternion();
            const scale = new THREE.Vector3(1, 1, 1);
            
            mesh.setMatrixAt(index, new THREE.Matrix4().compose(position, quaternion, scale));
            index++;
        });
        
        mesh.instanceMatrix.needsUpdate = true;
        this.scene.add(mesh);
    }
}
```

### 2. WebWorker for Solving

```javascript
// solver.worker.js
self.addEventListener('message', (e) => {
    const { cubeState } = e.data;
    
    // Expensive calculation in separate thread
    const solution = solveCube(cubeState);
    
    self.postMessage({ solution });
});

// In main app:
class RubiksCubeApp {
    constructor() {
        this.solverWorker = new Worker('solver.worker.js');
        this.solverWorker.addEventListener('message', (e) => {
            this.playSolutionMoves(e.data.solution);
        });
    }

    async solve() {
        this.solverWorker.postMessage({ cubeState: this.cubeState });
    }
}
```

## 📊 Testing New Features

### Unit Testing Pattern

```javascript
class TestRunner {
    static testMoveValidity() {
        const cube = new CubeState();
        const initialState = cube.clone();
        
        // Apply move and reverse
        cube.applyMove('R');
        cube.applyMove("R'");
        
        // Check state matches
        const isSolved = cube.cubelets.every((c, i) => {
            return c.position.x === initialState.cubelets[i].position.x &&
                   c.position.y === initialState.cubelets[i].position.y &&
                   c.position.z === initialState.cubelets[i].position.z &&
                   c.colors.every((color, j) => color === initialState.cubelets[i].colors[j]);
        });
        
        console.log('Move Validity Test:', isSolved ? '✓ PASS' : '✗ FAIL');
    }

    static testAnimationPerformance() {
        const startTime = performance.now();
        
        for (let i = 0; i < 100; i++) {
            const cube = new CubeState();
            cube.applyMove('R');
        }
        
        const duration = performance.now() - startTime;
        console.log(`100 moves in ${duration.toFixed(2)}ms (${(duration/100).toFixed(3)}ms per move)`);
    }
}
```

## 🔗 Integration Points

### Add External Solver Libraries

```javascript
// Import Kociemba solver (if library available)
// <script src="kociemba.js"></script>

class ExternalSolverBridge {
    static solveWithKociemba(cubeState) {
        // Convert to library format
        const notation = this.cubeStateToString(cubeState);
        
        // Call external solver
        const solution = window.kociemba.solve(notation);
        
        // Convert back to moves
        return NotationParser.parseSequence(solution);
    }
}
```

## 📚 Adding Documentation

### Code Comments Template

```javascript
/**
 * Applies a single legal Rubik's cube move
 * @param {string} move - Move notation (e.g., 'R', "R'", 'R2')
 * @returns {void}
 * @throws {Error} If move is invalid
 * 
 * @example
 * const cube = new CubeState();
 * cube.applyMove('R U R\' U\'');  // Basic algorithm
 */
applyMove(move) {
    // Implementation
}
```

## 🎯 Development Checklist

When adding new features:

- [ ] Write code following existing patterns
- [ ] Update relevant comments
- [ ] Add event listeners if UI-related
- [ ] Test with multiple move sequences
- [ ] Verify performance impact
- [ ] Update documentation
- [ ] Test on different browsers
- [ ] Check mobile responsiveness

## 🔄 Contribution Workflow

```bash
# 1. Create feature branch
git checkout -b feature/new-feature

# 2. Make changes
# - Follow existing code style
# - Add comments for complex logic
# - Test thoroughly

# 3. Verify no breaking changes
# - Test all existing features
# - Check performance

# 4. Commit with clear message
git commit -m "feat: add new feature description"

# 5. Create pull request
```

## 📝 Useful Patterns

### Async Animation Pattern
```javascript
async applyMoveSequence(moves) {
    for (const move of moves) {
        this.cubeState.applyMove(move);
        await this.animateMove(move);
        this.renderer.render();
    }
}
```

### State Cloning for Undo
```javascript
class UndoManager {
    constructor() {
        this.history = [];
        this.currentIndex = -1;
    }

    saveState(state) {
        this.history = this.history.slice(0, this.currentIndex + 1);
        this.history.push(state.clone());
        this.currentIndex++;
    }

    undo() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            return this.history[this.currentIndex];
        }
    }

    redo() {
        if (this.currentIndex < this.history.length - 1) {
            this.currentIndex++;
            return this.history[this.currentIndex];
        }
    }
}
```

---

**Happy developing! The architecture is designed to support your innovations.** 🚀

