import { GameState } from '../engine/GameState.js';
import { audio } from '../audio.js';

export class Player {
    constructor(camera, scene, inputManager) {
        this.camera = camera;
        this.scene = scene;
        this.input = inputManager;

        this.position = this.camera.position;
        this.position.set(0, 1.6, 10);

        this.pitch = 0;
        this.yaw = 0;
        this.mouseSensitivity = 0.002;

        this.moveSpeed = 4.0;
        this.runSpeed = 7.5;
        this.crouchSpeed = 2.0;
        this.stamina = 100;

        this.flashlight = new THREE.SpotLight(0xffffee, 3.5, 25, Math.PI / 6, 0.5, 1);
        this.flashlight.position.set(0, 0, 0);
        this.camera.add(this.flashlight);
        this.flashlight.target = new THREE.Vector3(0, 0, -10);
        this.camera.add(this.flashlight.target);

        this.raycaster = new THREE.Raycaster();
        this.interactables = [];
        this.stepTimer = 0;
    }

    update(delta) {
        if (document.pointerLockElement === document.body) {
            const deltaMouse = this.input.consumeMouseDelta();
            this.yaw -= deltaMouse.x * this.mouseSensitivity;
            this.pitch -= deltaMouse.y * this.mouseSensitivity;
            this.pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, this.pitch));
        }

        this.camera.rotation.set(0, 0, 0);
        this.camera.rotateY(this.yaw);
        this.camera.rotateX(this.pitch);

        let speed = this.moveSpeed;
        GameState.isCrouching = this.input.isDown('KeyC');

        if (GameState.isCrouching) {
            speed = this.crouchSpeed;
            this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, 0.9, delta * 10);
            document.getElementById('stealth-indicator').innerText = "CROUCHED (HIDDEN)";
        } else {
            this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, 1.6, delta * 10);
            document.getElementById('stealth-indicator').innerText = "STAND";

            if (this.input.isDown('ShiftLeft') && this.stamina > 5 && (this.input.isDown('KeyW') || this.input.isDown('KeyA') || this.input.isDown('KeyS') || this.input.isDown('KeyD'))) {
                speed = this.runSpeed;
                this.stamina = Math.max(0, this.stamina - delta * 30);
            } else {
                this.stamina = Math.min(100, this.stamina + delta * 15);
            }
        }

        const moveDir = new THREE.Vector3();
        if (this.input.isDown('KeyW')) moveDir.z -= 1;
        if (this.input.isDown('KeyS')) moveDir.z += 1;
        if (this.input.isDown('KeyA')) moveDir.x -= 1;
        if (this.input.isDown('KeyD')) moveDir.x += 1;
        moveDir.normalize();
        moveDir.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yaw);

        this.position.addScaledVector(moveDir, speed * delta);
        this.position.x = Math.max(-14, Math.min(14, this.position.x));
        this.position.z = Math.max(-14, Math.min(14, this.position.z));

        if (moveDir.lengthSq() > 0) {
            this.stepTimer += delta * speed;
            if (this.stepTimer > 1.8) {
                audio.playFootstep();
                this.stepTimer = 0;
            }
        }

        if (this.input.isDown('KeyF') && !this._fPressed) {
            this._fPressed = true;
            GameState.flashlightOn = !GameState.flashlightOn;
            this.flashlight.visible = GameState.flashlightOn;
            audio.playClick();
        }
        if (!this.input.isDown('KeyF')) {
            this._fPressed = false;
        }

        if (GameState.flashlightOn) {
            GameState.flashlightBattery = Math.max(0, GameState.flashlightBattery - delta * 0.5);
            this.flashlight.intensity = (GameState.flashlightBattery / 100) * 3.5;
            document.getElementById('battery-fill').style.width = GameState.flashlightBattery + '%';
        } else {
            this.flashlight.intensity = 0;
            document.getElementById('battery-fill').style.width = '0%';
        }

        this.raycaster.setFromCamera(new THREE.Vector2(0, 0), this.camera);
        const intersects = this.raycaster.intersectObjects(this.interactables, true);

        const prompt = document.getElementById('interaction-prompt');
        if (intersects.length > 0 && intersects[0].distance < 3) {
            prompt.style.display = 'block';
            if (this.input.isDown('KeyE') && !this._ePressed) {
                this._ePressed = true;
                const obj = intersects[0].object;
                if (obj.userData && typeof obj.userData.onInteract === 'function') {
                    obj.userData.onInteract();
                    audio.playClick();
                }
            }
        } else {
            prompt.style.display = 'none';
        }
        if (!this.input.isDown('KeyE')) {
            this._ePressed = false;
        }
    }

    addInteractable(mesh, callback) {
        mesh.userData.onInteract = callback;
        this.interactables.push(mesh);
    }
}
