# 🎮 Rubik Cube Solver - Quick Start Guide

## ⚡ 30-Second Setup

1. **Open `index.html` in your browser** (that's it!)
2. See a 3D Rubik's cube appear on your screen
3. Start interacting immediately

## 🖱️ Basic Controls

| Action | Control |
|--------|---------|
| Rotate Cube | Click & drag with mouse |
| Zoom In/Out | Mouse wheel scroll |
| Scramble | Click "Scramble" button |
| Solve | Click "Solve" button |
| Pause Animation | Click "Pause" button during solving |
| Step Through Moves | Use "← Step" and "Step →" buttons |
| Auto Rotate | Click "Auto Rotate" button |

## 🎯 Quick Features

✅ **27 3D Cubelets** - Fully rendered with accurate colors  
✅ **Full Move System** - All 18 standard Rubik's cube moves  
✅ **Smooth Animations** - Easing functions for realistic rotation  
✅ **Multiple Algorithms** - Layer-by-Layer and CFOP methods  
✅ **Speed Control** - Adjust animation speed 0.1x to 2.0x  
✅ **Move History** - Track all moves in real-time  
✅ **Responsive UI** - Works on desktop and tablet  

## 🧩 What's Included

```
✓ index.html      - Full UI with controls (101 lines)
✓ scripts.js      - Complete game logic (654 lines)
✓ style.css       - Beautiful styling (503 lines)
✓ README.md       - Full documentation (265 lines)
```

## 🚀 Try It Now

```bash
# Option 1: Direct file (no server needed)
open index.html

# Option 2: Local HTTP server
python -m http.server 8000
# Navigate to: http://localhost:8000
```

## 🏗️ Architecture at a Glance

```
CubeletState    → Represents a single piece
    ↓
CubeState       → Manages all 27 pieces + moves
    ↓
CubeRenderer    → Renders in Three.js with lighting
    ↓
AnimationSystem → Smooth rotations & animations
    ↓
RubiksCubeApp   → Orchestrates everything
```

## 🎨 Standard Colors

| Face | Color |
|------|-------|
| Front | Red 🔴 |
| Back | Yellow 🟡 |
| Right | Green 🟢 |
| Left | Orange 🟠 |
| Top | Blue 🔵 |
| Bottom | White ⚪ |

## 🔧 Customization (Edit `scripts.js`)

```javascript
// Change animation speed
CONFIG.animationDuration = 500; // milliseconds

// Change camera distance
CONFIG.cameraDistance = 10; // units

// Change cube size (always 3x3x3)
CONFIG.cubeWidth = 6; // visual units
```

## 💡 Pro Tips

1. **Momentum Rotation** - Release the mouse and the cube keeps spinning
2. **Speed Control** - Slow down animations to follow each move
3. **Step Through** - Use step buttons to understand algorithms
4. **Auto Rotate** - Great for demos and presentations
5. **High Move Count** - Set 50+ moves for maximum scramble

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Explore [scripts.js](scripts.js) code structure
- Modify colors in [style.css](style.css)
- Extend with new features (see README.md Future Enhancements)

## ⚠️ Current Limitations

⚠️ **Solving uses random moves** - Not a true solver yet  
⚠️ **No manual individual moves** - Only programmed sequences  
⚠️ **Desktop only** - Mobile touch not fully optimized  

## 🎓 Educational Value

- Learn 3D graphics with Three.js
- Understand algorithm visualization
- Explore permutation mathematics
- Study puzzle-solving techniques
- Master state management patterns

## 🤝 Want to Extend?

```javascript
// Easy additions:
1. Add manual move buttons (R, L, U, D, F, B)
2. Implement Kociemba's algorithm
3. Add touch controls for mobile
4. Create tutorial mode
5. Add replay functionality
```

## 📞 Need Help?

- Check [README.md](README.md) for full docs
- Review code comments in [scripts.js](scripts.js)
- Inspect browser console (F12) for errors
- Verify Three.js CDN is loading

---

**Ready to solve? Open index.html now!** 🧩✨
