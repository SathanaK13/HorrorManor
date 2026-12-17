import { AssetLoader } from './AssetLoader.js';
import { GameState } from './GameState.js';

export class SceneManager {
    constructor(scene, player) {
        this.scene = scene;
        this.player = player;
    }

    loadLevel(levelNum) {
        GameState.currentLevel = levelNum;
        GameState.resetLevelState();

        this.player.interactables = [];

        const toRemove = [];
        this.scene.children.forEach(child => {
            if (child !== this.player.camera && !child.isLight) {
                toRemove.push(child);
            }
        });
        toRemove.forEach(c => this.scene.remove(c));

        AssetLoader.createManorRoom(this.scene);
        AssetLoader.createProp(this.scene, 'table', 0, 0, -5);
        AssetLoader.createProp(this.scene, 'bookshelf', -12, 0, -10);
        AssetLoader.createProp(this.scene, 'painting', 0, 4, -14.9);
        AssetLoader.createProp(this.scene, 'grandfather_clock', 12, 0, -14);

        const clueGeo = new THREE.BoxGeometry(0.6, 0.6, 0.6);
        const clueMat = new THREE.MeshStandardMaterial({ color: 0x8b0000, metalness: 0.5 });
        const clueMesh = new THREE.Mesh(clueGeo, clueMat);
        clueMesh.position.set(0, 1, -5);
        this.scene.add(clueMesh);

        this.player.addInteractable(clueMesh, () => {
            GameState.addEvidence(`Level ${levelNum} Clue`, `Recovered critical evidence for level ${levelNum}.`);
            GameState.setObjective(`Level ${levelNum} Completed! Proceeding...`);
            this.scene.remove(clueMesh);
            setTimeout(() => {
                if (levelNum < 30) {
                    this.loadLevel(levelNum + 1);
                } else {
                    alert("TRUE ENDING: You survived Hollow Manor and brought Jerry to justice!");
                    location.reload();
                }
            }, 1500);
        });

        GameState.setObjective(`Complete Chapter objective for Level ${levelNum}`);
    }
}
