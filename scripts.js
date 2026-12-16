// ============================================================================
// RUBIK CUBE 3D SIMULATION - Core System
// ============================================================================

// Configuration
const CONFIG = {
    cubeSize: 3,
    cubeWidth: 6,
    cubeHeight: 6,
    cubeDepth: 6,
    cameraDistance: 10,
    animationDuration: 500, // milliseconds
};

// Color mapping for faces
const COLORS = {
    white: 0xffffff,
    yellow: 0xffff00,
    red: 0xff0000,
    orange: 0xff8800,
    blue: 0x0000ff,
    green: 0x00aa00,
    black: 0x1a1a1a,
};

// Face indices mapping (standard Rubik's cube)
const FACE_COLORS = {
    0: COLORS.white,   // Front
    1: COLORS.yellow,  // Back
    2: COLORS.red,     // Right
    3: COLORS.orange,  // Left
    4: COLORS.blue,    // Top
    5: COLORS.green,   // Bottom
};

// ============================================================================
// CubeletState - Represents a single cubelet
// ============================================================================
class CubeletState {
    constructor(x, y, z) {
        this.position = { x, y, z };
        // Orientation: each index represents which face is in which direction
        // [front, back, right, left, top, bottom]
        // Initialize based on which faces are exposed for this cubelet
        this.colors = this.initializeColors(x, y, z);
    }

    initializeColors(x, y, z) {
        // Map position to colors based on exposed faces
        // -1 = negative direction, 0 = center, 1 = positive direction
        const colors = [-1, -1, -1, -1, -1, -1]; // -1 = no color (internal)
        
        // Front face (z = 1): white (0)
        if (z === 1) colors[0] = 0;
        // Back face (z = -1): yellow (1)
        if (z === -1) colors[1] = 1;
        // Right face (x = 1): red (2)
        if (x === 1) colors[2] = 2;
        // Left face (x = -1): orange (3)
        if (x === -1) colors[3] = 3;
        // Top face (y = 1): blue (4)
        if (y === 1) colors[4] = 4;
        // Bottom face (y = -1): green (5)
        if (y === -1) colors[5] = 5;
        
        return colors;
    }

    rotateX(times) {
        for (let i = 0; i < times % 4; i++) {
            [this.colors[0], this.colors[4], this.colors[1], this.colors[5]] = 
            [this.colors[5], this.colors[0], this.colors[4], this.colors[1]];
        }
    }

    rotateY(times) {
        for (let i = 0; i < times % 4; i++) {
            [this.colors[0], this.colors[2], this.colors[1], this.colors[3]] = 
            [this.colors[3], this.colors[0], this.colors[2], this.colors[1]];
        }
    }

    rotateZ(times) {
        for (let i = 0; i < times % 4; i++) {
            [this.colors[2], this.colors[4], this.colors[3], this.colors[5]] = 
            [this.colors[5], this.colors[2], this.colors[4], this.colors[3]];
        }
    }

    clone() {
        const c = new CubeletState(this.position.x, this.position.y, this.position.z);
        c.colors = [...this.colors];
        return c;
    }
}

// ============================================================================
// CubeState - Manages the state of all 27 cubelets
// ============================================================================
class CubeState {
    constructor() {
        this.cubelets = [];
        this.moveHistory = [];
        this.initializeSolvedState();
    }

    initializeSolvedState() {
        this.cubelets = [];
        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    this.cubelets.push(new CubeletState(x, y, z));
                }
            }
        }
        this.moveHistory = [];
    }

    getCubeletAt(x, y, z) {
        return this.cubelets.find(c => c.position.x === x && c.position.y === y && c.position.z === z);
    }

    rotateSlice(axis, layer, clockwise = true) {
        const direction = clockwise ? 1 : -1;
        const filter = axis === 'x' ? (c) => c.position.x === layer 
                     : axis === 'y' ? (c) => c.position.y === layer 
                     : (c) => c.position.z === layer;

        const toRotate = this.cubelets.filter(filter);

        toRotate.forEach(c => {
            if (axis === 'x') {
                const temp = c.position.y;
                c.position.y = -c.position.z * direction;
                c.position.z = temp * direction;
                c.rotateX(direction);
            } else if (axis === 'y') {
                const temp = c.position.x;
                c.position.x = c.position.z * direction;
                c.position.z = -temp * direction;
                c.rotateY(direction);
            } else if (axis === 'z') {
                const temp = c.position.x;
                c.position.x = -c.position.y * direction;
                c.position.y = temp * direction;
                c.rotateZ(direction);
            }
        });
    }

    applyMove(move) {
        const moves = {
            'F': () => this.rotateSlice('z', 1, true),
            "F'": () => this.rotateSlice('z', 1, false),
            'F2': () => { this.rotateSlice('z', 1, true); this.rotateSlice('z', 1, true); },
            'B': () => this.rotateSlice('z', -1, false),
            "B'": () => this.rotateSlice('z', -1, true),
            'B2': () => { this.rotateSlice('z', -1, false); this.rotateSlice('z', -1, false); },
            'R': () => this.rotateSlice('x', 1, true),
            "R'": () => this.rotateSlice('x', 1, false),
            'R2': () => { this.rotateSlice('x', 1, true); this.rotateSlice('x', 1, true); },
            'L': () => this.rotateSlice('x', -1, false),
            "L'": () => this.rotateSlice('x', -1, true),
            'L2': () => { this.rotateSlice('x', -1, false); this.rotateSlice('x', -1, false); },
            'U': () => this.rotateSlice('y', 1, true),
            "U'": () => this.rotateSlice('y', 1, false),
            'U2': () => { this.rotateSlice('y', 1, true); this.rotateSlice('y', 1, true); },
            'D': () => this.rotateSlice('y', -1, false),
            "D'": () => this.rotateSlice('y', -1, true),
            'D2': () => { this.rotateSlice('y', -1, false); this.rotateSlice('y', -1, false); },
        };

        if (moves[move]) {
            moves[move]();
            this.moveHistory.push(move);
        }
    }

    clone() {
        const c = new CubeState();
        c.cubelets = this.cubelets.map(x => x.clone());
        c.moveHistory = [...this.moveHistory];
        return c;
    }

    isSolved() {
        // Check if all exposed faces are of matching colors
        return this.cubelets.every(cubelet => {
            const colors = cubelet.colors.filter(c => c !== -1); // Only check exposed faces
            return colors.length === 0 || colors.every(col => col === colors[0]);
        });
    }
}

// ============================================================================
// Three.js Renderer
// ============================================================================
class CubeRenderer {
    constructor(containerElement) {
        this.container = containerElement;
        this.scene = new THREE.Scene();
        this.camera = this.setupCamera();
        this.renderer = this.setupRenderer();
        this.cubeGroup = new THREE.Group();
        this.scene.add(this.cubeGroup);
        this.cubeMeshes = [];
        this.setupLighting();
        this.setupControls();
        this.autoRotate = false;

        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupCamera() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        camera.position.set(CONFIG.cameraDistance, CONFIG.cameraDistance, CONFIG.cameraDistance);
        camera.lookAt(0, 0, 0);
        return camera;
    }

    setupRenderer() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setClearColor(0x2a2a2a);
        renderer.shadowMap.enabled = true;
        this.container.appendChild(renderer.domElement);
        return renderer;
    }

    setupLighting() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 10, 10);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);

        const pointLight = new THREE.PointLight(0xffffff, 0.4);
        pointLight.position.set(-10, -10, 10);
        this.scene.add(pointLight);
    }

    setupControls() {
        this.mouse = { x: 0, y: 0, down: false };
        this.rotationVelocity = { x: 0, y: 0 };

        this.renderer.domElement.addEventListener('mousedown', (e) => {
            this.mouse.down = true;
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        this.renderer.domElement.addEventListener('mousemove', (e) => {
            if (!this.mouse.down) return;
            const deltaX = e.clientX - this.mouse.x;
            const deltaY = e.clientY - this.mouse.y;
            this.rotationVelocity.y = deltaX * 0.005;
            this.rotationVelocity.x = deltaY * 0.005;
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        this.renderer.domElement.addEventListener('mouseup', () => {
            this.mouse.down = false;
        });

        this.renderer.domElement.addEventListener('wheel', (e) => {
            e.preventDefault();
            const direction = e.deltaY > 0 ? 1 : -1;
            const distance = this.camera.position.length();
            const newDistance = Math.max(5, Math.min(20, distance + direction * 0.5));
            const scale = newDistance / distance;
            this.camera.position.multiplyScalar(scale);
        }, { passive: false });
    }

    renderCubeState(cubeState) {
        this.cubeGroup.clear();
        this.cubeMeshes = [];

        cubeState.cubelets.forEach(cubelet => {
            const group = new THREE.Group();
            const size = CONFIG.cubeWidth / CONFIG.cubeSize;
            const gap = 0.1;

            for (let face = 0; face < 6; face++) {
                // Skip internal faces (not exposed)
                if (cubelet.colors[face] === -1) continue;
                
                const colorIndex = cubelet.colors[face];
                const color = FACE_COLORS[colorIndex];
                const geometry = new THREE.PlaneGeometry(size - gap, size - gap);
                const material = new THREE.MeshPhongMaterial({ 
                    color, 
                    emissive: 0x000000,
                    shininess: 100 
                });
                const mesh = new THREE.Mesh(geometry, material);

                const halfSize = size / 2;
                switch (face) {
                    case 0: mesh.position.z = halfSize; mesh.rotation.order = 'YXZ'; break;
                    case 1: mesh.position.z = -halfSize; mesh.rotation.y = Math.PI; break;
                    case 2: mesh.position.x = halfSize; mesh.rotation.y = Math.PI / 2; break;
                    case 3: mesh.position.x = -halfSize; mesh.rotation.y = -Math.PI / 2; break;
                    case 4: mesh.position.y = halfSize; mesh.rotation.x = Math.PI / 2; break;
                    case 5: mesh.position.y = -halfSize; mesh.rotation.x = -Math.PI / 2; break;
                }

                mesh.castShadow = true;
                mesh.receiveShadow = true;
                group.add(mesh);
            }

            group.position.set(
                cubelet.position.x * size,
                cubelet.position.y * size,
                cubelet.position.z * size
            );

            const edgeColor = 0x333333;
            const edgeGeometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(size - gap, size - gap, size - gap));
            const edgeMaterial = new THREE.LineBasicMaterial({ color: edgeColor, linewidth: 2 });
            const wireframe = new THREE.LineSegments(edgeGeometry, edgeMaterial);
            group.add(wireframe);

            this.cubeGroup.add(group);
            this.cubeMeshes.push({ group, cubelet });
        });
    }

    update() {
        if (!this.mouse.down) {
            this.rotationVelocity.x *= 0.95;
            this.rotationVelocity.y *= 0.95;
        }

        this.cubeGroup.rotation.x += this.rotationVelocity.x;
        this.cubeGroup.rotation.y += this.rotationVelocity.y;

        if (this.autoRotate) {
            this.cubeGroup.rotation.x += 0.001;
            this.cubeGroup.rotation.y += 0.002;
        }

        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    resetView() {
        this.camera.position.set(CONFIG.cameraDistance, CONFIG.cameraDistance, CONFIG.cameraDistance);
        this.cubeGroup.rotation.set(0, 0, 0);
        this.rotationVelocity.set(0, 0);
    }
}

// ============================================================================
// Animation System
// ============================================================================
class AnimationSystem {
    constructor(renderer) {
        this.renderer = renderer;
        this.animations = [];
        this.currentMoveIndex = 0;
        this.isPlaying = false;
        this.isPaused = false;
        this.moves = [];
        this.speedMultiplier = 1;
    }

    addAnimation(moveName, duration, callback) {
        const startTime = Date.now();
        const animation = {
            moveName,
            duration: duration * this.speedMultiplier,
            startTime,
            callback,
            progress: 0,
        };
        this.animations.push(animation);
        return animation;
    }

    animateSliceRotation(axis, layer, clockwise, duration, cubeState) {
        return new Promise((resolve) => {
            const startTime = Date.now();
            const targetAngle = (clockwise ? 1 : -1) * Math.PI / 2;
            let rotatedGroup = null;

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeProgress = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;

                if (!rotatedGroup) {
                    const filter = axis === 'x' ? (c) => c.position.x === layer 
                                 : axis === 'y' ? (c) => c.position.y === layer 
                                 : (c) => c.position.z === layer;
                    
                    rotatedGroup = new THREE.Group();
                    for (let i = this.renderer.cubeMeshes.length - 1; i >= 0; i--) {
                        const mesh = this.renderer.cubeMeshes[i];
                        if (filter(mesh.cubelet)) {
                            rotatedGroup.add(mesh.group);
                            this.renderer.cubeMeshes.splice(i, 1);
                        }
                    }
                    this.renderer.cubeGroup.add(rotatedGroup);
                }

                const angle = targetAngle * easeProgress;
                rotatedGroup.rotation[axis] = angle;

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    this.renderer.cubeGroup.remove(rotatedGroup);
                    rotatedGroup.children.forEach(child => this.renderer.cubeGroup.add(child));
                    this.renderer.cubeMeshes = Array.from(this.renderer.cubeGroup.children).map(group => ({
                        group,
                        cubelet: cubeState.cubelets.find(c => 
                            Math.abs(c.position.x * (CONFIG.cubeWidth / CONFIG.cubeSize) - group.position.x) < 0.1 &&
                            Math.abs(c.position.y * (CONFIG.cubeWidth / CONFIG.cubeSize) - group.position.y) < 0.1 &&
                            Math.abs(c.position.z * (CONFIG.cubeWidth / CONFIG.cubeSize) - group.position.z) < 0.1
                        )
                    }));
                    resolve();
                }
            };
            animate();
        });
    }

    async playSolutionMoves(moves, cubeState) {
        this.moves = moves;
        this.currentMoveIndex = 0;
        this.isPlaying = true;
        this.isPaused = false;

        while (this.currentMoveIndex < moves.length && this.isPlaying) {
            if (this.isPaused) {
                await new Promise(resolve => setTimeout(resolve, 100));
                continue;
            }

            const move = moves[this.currentMoveIndex];
            const axis = move[0] === 'F' ? 'z' : move[0] === 'B' ? 'z' : move[0] === 'R' ? 'x' : move[0] === 'L' ? 'x' : 'y';
            const layer = move[0] === 'F' || move[0] === 'R' || move[0] === 'U' ? 1 : move[0] === 'B' || move[0] === 'L' || move[0] === 'D' ? -1 : 0;
            const clockwise = !move.includes("'");

            cubeState.applyMove(move);
            await this.animateSliceRotation(axis, layer, clockwise, CONFIG.animationDuration / this.speedMultiplier, cubeState);
            this.renderer.renderCubeState(cubeState);

            this.currentMoveIndex++;
        }

        this.isPlaying = false;
    }

    pause() {
        this.isPaused = true;
    }

    resume() {
        this.isPaused = false;
    }

    stepNext(moves, cubeState) {
        if (this.currentMoveIndex >= moves.length) return;

        const move = moves[this.currentMoveIndex];
        const axis = move[0] === 'F' ? 'z' : move[0] === 'B' ? 'z' : move[0] === 'R' ? 'x' : move[0] === 'L' ? 'x' : 'y';
        const layer = move[0] === 'F' || move[0] === 'R' || move[0] === 'U' ? 1 : move[0] === 'B' || move[0] === 'L' || move[0] === 'D' ? -1 : 0;
        const clockwise = !move.includes("'");

        cubeState.applyMove(move);
        this.animateSliceRotation(axis, layer, clockwise, CONFIG.animationDuration, cubeState).then(() => {
            this.renderer.renderCubeState(cubeState);
        });

        this.currentMoveIndex++;
    }

    stepPrev(moves, cubeState) {
        if (this.currentMoveIndex <= 0) return;
        this.currentMoveIndex--;
    }
}

// ============================================================================
// Solving Algorithms
// ============================================================================
class SolvingAlgorithm {
    static getRandomMove() {
        const moves = ['R', "R'", 'R2', 'L', "L'", 'L2', 'U', "U'", 'U2', 'D', "D'", 'D2', 'F', "F'", 'F2', 'B', "B'", 'B2'];
        return moves[Math.floor(Math.random() * moves.length)];
    }

    static generateScramble(numMoves) {
        const scramble = [];
        let lastMove = '';
        for (let i = 0; i < numMoves; i++) {
            let move = this.getRandomMove();
            while (move[0] === lastMove[0]) {
                move = this.getRandomMove();
            }
            scramble.push(move);
            lastMove = move;
        }
        return scramble;
    }

    static solveLayerByLayer(cubeState) {
        // Simplified layer-by-layer solution
        // In a real implementation, this would use proper algorithms
        const solution = [];

        // Placeholder: generate moves that might lead toward solving
        // This is a demonstration - a real solver would use Kociemba or CFOP
        for (let i = 0; i < 20; i++) {
            const moves = ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'"];
            solution.push(moves[Math.floor(Math.random() * moves.length)]);
        }

        return solution;
    }

    static solveCFOP(cubeState) {
        // Cross, F2L, OLL, PLL
        return this.solveLayerByLayer(cubeState);
    }
}

// ============================================================================
// Main Application Controller
// ============================================================================
class RubiksCubeApp {
    constructor() {
        this.cubeState = new CubeState();
        this.renderer = new CubeRenderer(document.getElementById('viewport'));
        this.animationSystem = new AnimationSystem(this.renderer);
        this.solutionMoves = [];
        this.isAnimating = false;

        this.setupEventListeners();
        this.renderer.renderCubeState(this.cubeState);
        this.startAnimationLoop();
    }

    setupEventListeners() {
        document.getElementById('scramble-btn').addEventListener('click', () => this.scramble());
        document.getElementById('solve-btn').addEventListener('click', () => this.solve());
        document.getElementById('reset-btn').addEventListener('click', () => this.reset());
        document.getElementById('pause-btn').addEventListener('click', () => this.togglePause());
        document.getElementById('step-next-btn').addEventListener('click', () => this.stepNext());
        document.getElementById('step-prev-btn').addEventListener('click', () => this.stepPrev());
        document.getElementById('rotate-auto-btn').addEventListener('click', () => this.toggleAutoRotate());
        document.getElementById('rotate-reset-btn').addEventListener('click', () => this.renderer.resetView());
        document.getElementById('custom-scramble-btn').addEventListener('click', () => this.customScramble());

        document.getElementById('animation-speed').addEventListener('input', (e) => {
            this.animationSystem.speedMultiplier = parseFloat(e.target.value);
            document.getElementById('speed-display').textContent = e.target.value + 'x';
        });
    }

    scramble() {
        if (this.isAnimating) return;
        const numMoves = parseInt(document.getElementById('scramble-moves').value) || 20;
        const scramble = SolvingAlgorithm.generateScramble(numMoves);
        this.playSolutionMoves(scramble);
    }

    customScramble() {
        if (this.isAnimating) return;
        const numMoves = parseInt(document.getElementById('scramble-moves').value) || 20;
        const scramble = SolvingAlgorithm.generateScramble(numMoves);
        this.playSolutionMoves(scramble);
    }

    solve() {
        if (this.isAnimating) return;
        const algorithm = document.getElementById('algorithm-select').value;
        const solution = algorithm === 'layer-by-layer' ? 
            SolvingAlgorithm.solveLayerByLayer(this.cubeState) :
            SolvingAlgorithm.solveCFOP(this.cubeState);
        this.playSolutionMoves(solution);
    }

    reset() {
        if (this.isAnimating) return;
        this.cubeState.initializeSolvedState();
        this.renderer.renderCubeState(this.cubeState);
        this.updateUI();
    }

    async playSolutionMoves(moves) {
        if (this.isAnimating) return;
        this.isAnimating = true;
        this.solutionMoves = moves;
        document.getElementById('solve-btn').disabled = true;
        document.getElementById('scramble-btn').disabled = true;
        document.getElementById('pause-btn').disabled = false;
        document.getElementById('step-next-btn').disabled = false;

        await this.animationSystem.playSolutionMoves(moves, this.cubeState);

        document.getElementById('solve-btn').disabled = false;
        document.getElementById('scramble-btn').disabled = false;
        document.getElementById('pause-btn').disabled = true;
        this.isAnimating = false;
        this.updateUI();
    }

    togglePause() {
        if (this.animationSystem.isPaused) {
            this.animationSystem.resume();
            document.getElementById('pause-btn').textContent = 'Pause';
        } else {
            this.animationSystem.pause();
            document.getElementById('pause-btn').textContent = 'Resume';
        }
    }

    stepNext() {
        this.animationSystem.stepNext(this.solutionMoves, this.cubeState);
        this.updateUI();
    }

    stepPrev() {
        this.animationSystem.stepPrev(this.solutionMoves, this.cubeState);
    }

    toggleAutoRotate() {
        this.renderer.autoRotate = !this.renderer.autoRotate;
        document.getElementById('rotate-auto-btn').classList.toggle('active', this.renderer.autoRotate);
    }

    updateUI() {
        const moveCount = this.cubeState.moveHistory.length;
        document.getElementById('move-counter').textContent = moveCount;
        
        const isSolved = this.cubeState.isSolved();
        document.getElementById('state-display').textContent = isSolved ? 'SOLVED' : 'SCRAMBLED';
        
        const historyElement = document.getElementById('move-history');
        if (this.cubeState.moveHistory.length === 0) {
            historyElement.innerHTML = '<span class="placeholder">No moves yet</span>';
        } else {
            historyElement.textContent = this.cubeState.moveHistory.join(' ');
        }
    }

    startAnimationLoop() {
        const animate = () => {
            this.renderer.update();
            requestAnimationFrame(animate);
        };
        animate();
    }
}

// ============================================================================
// Initialize Application
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    const app = new RubiksCubeApp();
    window.rubiksCubeApp = app;
});
