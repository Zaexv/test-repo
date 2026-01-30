import * as THREE from 'three';

export class SelectionCursor {
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.createCursor();
    this.time = 0;
  }

  createCursor() {
    // Inner ring
    const ringGeo = new THREE.RingGeometry(1.4, 1.5, 64);
    const ringMat = new THREE.MeshBasicMaterial({ 
      color: 0x40E0D0, 
      side: THREE.DoubleSide, 
      transparent: true, 
      opacity: 0.8 
    });
    this.ring = new THREE.Mesh(ringGeo, ringMat);
    this.group.add(this.ring);

    // Outer rotating ring
    const outerRingGeo = new THREE.RingGeometry(1.9, 2.0, 4);
    const outerRingMat = new THREE.MeshBasicMaterial({ 
      color: 0x00aaff, 
      side: THREE.DoubleSide, 
      transparent: true, 
      opacity: 0.5 
    });
    this.outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    this.group.add(this.outerRing);

    // Add pulsing circle
    const pulseGeo = new THREE.RingGeometry(1.2, 1.3, 64);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x40E0D0,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    this.pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
    this.group.add(this.pulseRing);

    // Add corner brackets
    this.createBrackets();
  }

  createBrackets() {
    const bracketSize = 0.3;
    const bracketDistance = 2.2;
    const bracketMat = new THREE.MeshBasicMaterial({
      color: 0x40E0D0,
      transparent: true,
      opacity: 0.8
    });

    const positions = [
      [bracketDistance, bracketDistance, 0],
      [-bracketDistance, bracketDistance, 0],
      [bracketDistance, -bracketDistance, 0],
      [-bracketDistance, -bracketDistance, 0]
    ];

    positions.forEach(pos => {
      const bracketGeo = new THREE.BoxGeometry(bracketSize, bracketSize * 0.1, 0.01);
      const bracket = new THREE.Mesh(bracketGeo, bracketMat);
      bracket.position.set(pos[0], pos[1], pos[2]);
      this.group.add(bracket);
    });
  }

  show(position, scale, camera) {
    this.group.position.copy(position);
    this.group.scale.set(scale, scale, scale);
    this.group.visible = true;
    this.group.lookAt(camera.position);
  }

  hide() {
    this.group.visible = false;
    this.group.position.set(0, 0, 0);
  }

  update(camera) {
    if (this.group.visible) {
      this.time += 0.016;
      this.group.lookAt(camera.position);
      
      // Rotate outer ring
      this.outerRing.rotation.z += 0.02;
      
      // Pulse effect
      const pulse = Math.sin(this.time * 3) * 0.1 + 0.9;
      this.pulseRing.scale.set(pulse, pulse, 1);
      this.pulseRing.material.opacity = 0.3 + Math.sin(this.time * 3) * 0.3;
    }
  }

  getGroup() {
    return this.group;
  }

  dispose() {
    this.ring.geometry.dispose();
    this.ring.material.dispose();
    this.outerRing.geometry.dispose();
    this.outerRing.material.dispose();
    this.pulseRing.geometry.dispose();
    this.pulseRing.material.dispose();
  }
}
