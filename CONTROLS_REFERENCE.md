# 🎮 Rubik Cube Solver - Controls Reference Card

## 🖱️ Mouse & Keyboard Controls

### View Controls
| Control | Action |
|---------|--------|
| **Click + Drag** | Rotate cube in 3D space |
| **Mouse Wheel Up** | Zoom in (closer to cube) |
| **Mouse Wheel Down** | Zoom out (farther from cube) |
| **Release Mouse** | Cube continues with momentum (gradually slows) |

## 🔘 Button Controls

### Primary Actions
| Button | Action | Hotkey |
|--------|--------|--------|
| **Scramble** | Generate random 20-move scramble | - |
| **Solve** | Auto-solve using selected algorithm | - |
| **Reset** | Return to solved state | - |

### Animation Control
| Button | Action | When Active |
|--------|--------|-------------|
| **Pause** | Pause active animation | During solve |
| **Resume** | Continue paused animation | Paused |
| **← Step** | Go back one move | Disabled during play |
| **Step →** | Go forward one move | Disabled during play |

### View Modes
| Button | Action | Toggle |
|--------|--------|--------|
| **Auto Rotate** | Enable background rotation | YES |
| **Reset View** | Return to default camera | - |

## 📊 Slider Controls

| Control | Range | Purpose |
|---------|-------|---------|
| **Speed Slider** | 0.1× to 2.0× | Control animation speed |

## 🔽 Dropdown Selection

| Control | Options | Effect |
|---------|---------|--------|
| **Algorithm** | Layer-by-Layer, CFOP | Choose solving method |

## 📝 Input Fields

| Field | Range | Purpose |
|-------|-------|---------|
| **Number of Moves** | 1 - 100 | Set scramble length |

## 📊 Information Display

### Real-Time Stats
| Display | Shows |
|---------|-------|
| **State** | SOLVED or SCRAMBLED |
| **Moves** | Total move count |
| **Speed** | Current animation multiplier |

### Move History
| Display | Shows |
|---------|-------|
| **Move List** | All moves executed (R U R' etc.) |

## 🎯 Standard Rubik's Moves

### Face Rotations
```
R  - Right face clockwise      L  - Left face clockwise
R' - Right face counter-clock  L' - Left face counter-clock
R2 - Right face 180°           L2 - Left face 180°

U  - Up face clockwise         D  - Down face clockwise
U' - Up face counter-clock     D' - Down face counter-clock
U2 - Up face 180°              D2 - Down face 180°

F  - Front face clockwise      B  - Back face clockwise
F' - Front face counter-clock  B' - Back face counter-clock
F2 - Front face 180°           B2 - Back face 180°
```

## 🎨 Cube Coloring

```
         BLUE (Top/U)
         ┌─────────┐
 ORANGE  │    B    │  GREEN
 (Left)  │ O   G   │  (Right)
         │    W    │
         └─────────┘
         WHITE (Bottom/D)

RED = Front (F)
YELLOW = Back (B)
```

## ⌨️ Interaction Tips

### Smooth Rotation
1. Click and **hold** mouse button
2. Drag smoothly in desired direction
3. **Release** mouse
4. Cube continues spinning with decaying momentum

### Perfect Zoom
- Scroll **slowly** for precise distance
- Scroll to **50% distance** for good viewing angle
- Reset to default with "Reset View" button

### Speed Optimization
- **Fast (2.0×)**: For quick reviews
- **Normal (1.0×)**: For following algorithm
- **Slow (0.1×)**: For learning step-by-step

### Solving Workflow
1. Click **Scramble** (20 default moves)
2. Watch animation complete
3. Click **Solve** to begin solving
4. Click **Pause** to study moves
5. Click **Resume** to continue
6. Use **Step →** to progress manually

### Learning Mode
1. Set **Speed to 0.5×** for slow motion
2. Click **Scramble** (try 10 moves)
3. Click **Solve**
4. Use **Step →** to follow algorithm
5. Rotate cube to view progress
6. Pause after each move to understand

## 🎓 Move Notation Guide

### Standard Notation
- **R** = Clockwise when looking at that face
- **R'** = Counter-clockwise ("prime" symbol)
- **R2** = Double turn (180°)

### Examples
- **R U R'** = Basic sequence
- **R U R' U'** = Common algorithm
- **F R U' R' F'** = Another pattern

### How Moves Work
1. **Face identifies location**: R=Right, L=Left, U=Up, etc.
2. **Prime (') means reverse**: Normal ↔ Counter-clockwise
3. **Number 2 means rotate twice**: Double rotation

## 📱 Mobile/Tablet Tips

- **Landscape mode** recommended for best view
- **Tap and drag** to rotate (same as mouse)
- **Pinch to zoom** on supported devices
- **Buttons sized** for touch accuracy
- **Panel scrolls** if content exceeds screen

## 🔧 Pro Tips

### For Speed
- Use **2.0× speed** for rapid solving
- Pre-select algorithm before scrambling
- Keyboard-less workflow (all buttons accessible)

### For Learning
- Use **Step buttons** for move-by-move learning
- **Pause frequently** to analyze each turn
- **Rotate the cube** to verify work
- Use **0.5× speed** to follow algorithm easily

### For Presentation
- Enable **Auto Rotate** for background spinning
- Keep **Speed at 1.0×** for comfortable viewing
- Use **Reset View** between demos
- Try **High move counts** (40-50) for impressive scrambles

### For Exploration
- Experiment with **different algorithms**
- Try **multiple scramble lengths**
- Rotate cube **360°** to understand structure
- Pause after **specific moves** to study patterns

## 🎯 State Indicators

### Top of Control Panel
```
State: SOLVED      ← Current cube condition
       or SCRAMBLED

Moves: 25          ← Total moves applied

Speed: 1.0×        ← Animation multiplier
```

### Move History
```
Shows every move as it happens:
R U R' U R U2 R' U'

Can scroll if many moves executed
```

## ⚠️ Common Actions & Their Effects

| Action | Effect | Recovery |
|--------|--------|----------|
| Click Scramble | Disables solve until done | Auto-enables after |
| Click Pause | Freezes current animation | Click Resume |
| Move steps past end | No effect | Step back or reset |
| Reset during solve | Clears and restarts | Manual scramble again |
| Zoom too far | Cube small/hard to see | Use Reset View |

---

**Master these controls and become a Rubik's Cube solver!** 🧩✨
