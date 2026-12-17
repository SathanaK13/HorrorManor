
import { audio } from '../audio.js';

export class JerryAI {
    constructor(scene, player) {
        this.scene = scene;
        this.player = player;
        this.mesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.5, 0.5, 2.2, 16),
            new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5 })
        );
        this.mesh.position.set(0, 1.1, -10);
        this.mesh.castShadow = true;
        scene.add(this.mesh);

        this.state = 'PATROL';
        this.speed = 3.5;
        this.waypoints = [
            new THREE.Vector3(0, 1.1, -10),
            new THREE.Vector3(10, 1.1, -10),
            new THREE.Vector3(10, 1.1, 10),
            new THREE.Vector3(-10, 1.1, 10)
        ];
        this.currentWaypointIndex = 0;
    }

    update(delta) {
        const distToPlayer = this.mesh.position.distanceTo(this.player.position);

        if (distToPlayer < 8 && !this.player.isCrouching) {
            this.state = 'CHASE';
        } else if (distToPlayer > 15) {
            this.state = 'PATROL';
        }

        if (this.state === 'PATROL') {
            const target = this.waypoints[this.currentWaypointIndex];
            this.mesh.position.lerp(target, delta * 0.8);
            if (this.mesh.position.distanceTo(target) < 1) {
                this.currentWaypointIndex = (this.currentWaypointIndex + 1) % this.waypoints.length;
            }
        } else if (this.state === 'CHASE') {
            this.speed = 5.2;
            this.mesh.position.lerp(this.player.position, delta * 1.5);
            this.mesh.lookAt(this.player.position.x, this.mesh.position.y, this.player.position.z);

            if (distToPlayer < 1.8) {
                audio.playJumpscare();
                alert("Jerry caught you! Caught in the manor's trap.");
                window.location.reload();
            }
        }
    }
}

