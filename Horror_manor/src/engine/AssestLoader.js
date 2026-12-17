
export class AssetLoader {
    static createManorRoom(scene, color = 0x1a1a1a, floorColor = 0x2b2b2b) {
        const group = new THREE.Group();

        const floorGeo = new THREE.PlaneGeometry(30, 30);
        const floorMat = new THREE.MeshStandardMaterial({ color: floorColor, roughness: 0.8, metalness: 0.2 });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        group.add(floor);

        const ceilGeo = new THREE.PlaneGeometry(30, 30);
        const ceilMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
        const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
        ceiling.rotation.x = Math.PI / 2;
        ceiling.position.y = 8;
        ceiling.receiveShadow = true;
        group.add(ceiling);

        const wallMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.7 });
        
        const wallNorth = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), wallMat);
        wallNorth.position.set(0, 4, -15);
        wallNorth.castShadow = true; wallNorth.receiveShadow = true;
        group.add(wallNorth);

        const wallSouth = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), wallMat);
        wallSouth.position.set(0, 4, 15);
        wallSouth.rotation.y = Math.PI;
        wallSouth.castShadow = true; wallSouth.receiveShadow = true;
        group.add(wallSouth);

        const wallEast = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), wallMat);
        wallEast.position.set(15, 4, 0);
        wallEast.rotation.y = -Math.PI / 2;
        wallEast.castShadow = true; wallEast.receiveShadow = true;
        group.add(wallEast);

        const wallWest = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), wallMat);
        wallWest.position.set(-15, 4, 0);
        wallWest.rotation.y = Math.PI / 2;
        wallWest.castShadow = true; wallWest.receiveShadow = true;
        group.add(wallWest);

        scene.add(group);
        return group;
    }

    static createProp(scene, type, x, y, z, rotY = 0) {
        let mesh;
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x3d2314, roughness: 0.6 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.2 });

        if (type === 'table') {
            const group = new THREE.Group();
            const top = new THREE.Mesh(new THREE.BoxGeometry(4, 0.2, 2), woodMat);
            top.position.y = 2; top.castShadow = true; top.receiveShadow = true;
            group.add(top);
            for (let dx of [-1.8, 1.8]) {
                for (let dz of [-0.8, 0.8]) {
                    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2), woodMat);
                    leg.position.set(dx, 1, dz);
                    leg.castShadow = true;
                    group.add(leg);
                }
            }
            mesh = group;
        } else if (type === 'painting') {
            const group = new THREE.Group();
            const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.2, 0.1), goldMat);
            const canvas = new THREE.Mesh(new THREE.PlaneGeometry(2, 3), new THREE.MeshStandardMaterial({ color: 0x112233, roughness: 0.5 }));
            canvas.position.z = 0.06;
            group.add(frame); group.add(canvas);
            mesh = group;
        } else if (type === 'bookshelf') {
            mesh = new THREE.Mesh(new THREE.BoxGeometry(3, 6, 1), woodMat);
            mesh.castShadow = true; mesh.receiveShadow = true;
        } else if (type === 'grandfather_clock') {
            const group = new THREE.Group();
            const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 6, 1), woodMat);
            body.position.y = 3; body.castShadow = true;
            const face = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 32), goldMat);
            face.rotation.x = Math.PI / 2;
            face.position.set(0, 5, 0.51);
            group.add(body); group.add(face);
            mesh = group;
        } else {
            mesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), woodMat);
            mesh.castShadow = true; mesh.receiveShadow = true;
        }

        mesh.position.set(x, y, z);
        mesh.rotation.y = rotY;
        scene.add(mesh);
        return mesh;
    }
}

