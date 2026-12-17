import { InputManager } from './engine/InputManager.js';
import { Player } from './entities/Player.js';
import { JerryAI } from './entities/JerryAI.js';
import { SceneManager } from './engine/SceneManager.js';
import { GameState } from './engine/GameState.js';
import { audio } from './audio.js';

class GameApp {
    constructor() {
        this.container = document.getElementById('game-container');
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x020202);
        this.scene.fog = new THREE.FogExp2(0x020202, 0.05);

        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);

        this.input = new InputManager();
        this.player = new Player(this.camera, this.scene, this.input);
        this.jerry = new JerryAI(this.scene, this.player);
        this.sceneManager = new SceneManager(this.scene, this.player);

        const ambientLight = new THREE.AmbientLight(0x222233, 0.6);
        this.scene.add(ambientLight);

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        window.addEventListener('keydown', (e) => {
            if (e.code === 'Tab') {
                e.preventDefault();
                const journal = document.getElementById('journal-ui');
                const isOpen = journal.style.display === 'flex';
                journal.style.display = isOpen ? 'none' : 'flex';
                if (!isOpen) {
                    this.updateJournalUI();
                }
            }
        });

        this.clock = new THREE.Clock();
    }

    startNewGame() {
        audio.init();
        audio.playClick();
        audio.startAmbient();
        document.getElementById('menu-ui').style.display = 'none';
        this.input.requestPointerLock();
        this.sceneManager.loadLevel(1);
        this.animate();
    }

    openLevelSelect() {
        audio.playClick();
        const lvl = prompt("Enter Level Number (1 to 30):", "1");
        if (lvl) {
            const num = parseInt(lvl);
            if (num >= 1 && num <= 30) {
                audio.init();
                audio.startAmbient();
                document.getElementById('menu-ui').style.display = 'none';
                this.input.requestPointerLock();
                this.sceneManager.loadLevel(num);
                this.animate();
            }
        }
    }

    updateJournalUI() {
        const objDiv = document.getElementById('journal-objectives');
        const evDiv = document.getElementById('journal-evidence');

        objDiv.innerHTML = GameState.objectives.map(o => `<p>- ${o}</p>`).join('');
        evDiv.innerHTML = GameState.evidenceLog.length === 0 
            ? '<p>No evidence collected yet.</p>' 
            : GameState.evidenceLog.map(e => `<div style="margin-bottom:10px;"><strong style="color:#ff3333;">${e.title}</strong><br/>${e.desc}</div>`).join('');
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const delta = this.clock.getDelta();

        if (GameState.timerActive && !GameState.gameEnded) {
            GameState.timer -= delta;
            const mins = Math.floor(GameState.timer / 60);
            const secs = Math.floor(GameState.timer % 60);
            document.getElementById('timer').innerText = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

            if (GameState.timer <= 0) {
                GameState.gameEnded = true;
                alert("Time Expired! You failed to escape Hollow Manor.");
                location.reload();
            }
        }

        this.player.update(delta);
        this.jerry.update(delta);

        this.renderer.render(this.scene, this.camera);
    }
}

const app = new GameApp();
window.GameApp = app;
