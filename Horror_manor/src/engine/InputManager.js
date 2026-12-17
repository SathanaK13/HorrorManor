export class InputManager {
    constructor() {
        this.keys = {};
        this.mouseDelta = { x: 0, y: 0 };
        this.pointerLocked = false;

        window.addEventListener('keydown', (e) => this.keys[e.code] = true);
        window.addEventListener('keyup', (e) => this.keys[e.code] = false);

        document.addEventListener('mousemove', (e) => {
            if (this.pointerLocked) {
                this.mouseDelta.x = e.movementX || e.mozMovementX || e.webkitMovementX || 0;
                this.mouseDelta.y = e.movementY || e.mozMovementY || e.webkitMovementY || 0;
            }
        });

        document.addEventListener('pointerlockchange', () => {
            this.pointerLocked = document.pointerLockElement === document.body;
        });
    }

    isDown(code) {
        return !!this.keys[code];
    }

    consumeMouseDelta() {
        const delta = { ...this.mouseDelta };
        this.mouseDelta.x = 0;
        this.mouseDelta.y = 0;
        return delta;
    }

    requestPointerLock() {
        document.body.requestPointerLock();
    }
}

