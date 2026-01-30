import * as THREE from 'three';

export class HoverGlow {
  constructor() {
    const geometry = new THREE.SphereGeometry(1.2, 32, 32);
    const material = new THREE.MeshBasicMaterial({
      color: 0x4488ff,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.mesh = new THREE.Mesh(geometry, material);
  }

  show(position, scale) {
    this.mesh.position.copy(position);
    this.mesh.scale.set(scale * 1.3, scale * 1.3, scale * 1.3);
    this.mesh.material.opacity = 0.6;
  }

  hide() {
    this.mesh.material.opacity = 0;
  }

  update(time) {
    if (this.mesh.material.opacity > 0) {
      this.mesh.material.opacity = 0.5 + Math.sin(time * 0.005) * 0.1;
    }
  }

  getMesh() {
    return this.mesh;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
