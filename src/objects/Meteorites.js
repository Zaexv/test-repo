import * as THREE from 'three';

export class Meteorites {
  constructor(count = 300) {
    this.group = new THREE.Group();
    this.meteorites = [];
    this.createMeteorites(count);
  }

  createMeteorites(count) {
    const geometry = new THREE.DodecahedronGeometry(1, 0);
    
    for (let i = 0; i < count; i++) {
      // Random size
      const size = 0.5 + Math.random() * 3.5;
      
      // Create material with rocky texture
      const color = new THREE.Color().setHSL(0.05 + Math.random() * 0.1, 0.3, 0.2 + Math.random() * 0.3);
      const material = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.9,
        metalness: 0.1,
        flatShading: true
      });
      
      const mesh = new THREE.Mesh(geometry, material);
      
      // Random position in a MUCH larger sphere
      const radius = 500 + Math.random() * 2000; // Much more spread out
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      mesh.position.x = radius * Math.sin(phi) * Math.cos(theta);
      mesh.position.y = radius * Math.sin(phi) * Math.sin(theta);
      mesh.position.z = radius * Math.cos(phi);
      
      // Random rotation
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      
      // Random scale
      mesh.scale.setScalar(size);
      
      // Store rotation speed
      mesh.userData.rotationSpeed = {
        x: (Math.random() - 0.5) * 0.01,
        y: (Math.random() - 0.5) * 0.01,
        z: (Math.random() - 0.5) * 0.01
      };
      
      this.meteorites.push(mesh);
      this.group.add(mesh);
    }
  }

  update() {
    this.meteorites.forEach(meteorite => {
      meteorite.rotation.x += meteorite.userData.rotationSpeed.x;
      meteorite.rotation.y += meteorite.userData.rotationSpeed.y;
      meteorite.rotation.z += meteorite.userData.rotationSpeed.z;
    });
  }

  getGroup() {
    return this.group;
  }

  dispose() {
    this.meteorites.forEach(meteorite => {
      meteorite.geometry.dispose();
      meteorite.material.dispose();
    });
  }
}
