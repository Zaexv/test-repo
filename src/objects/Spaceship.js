import * as THREE from 'three';

export class Spaceship {
  constructor() {
    this.group = new THREE.Group();
    this.createSpaceship();
    this.group.visible = false;
  }

  createSpaceship() {
    // Main body (cockpit)
    const cockpitGeometry = new THREE.ConeGeometry(0.3, 1.2, 8);
    const cockpitMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a4d69,
      metalness: 0.7,
      roughness: 0.3,
      emissive: 0x1a3d59,
      emissiveIntensity: 0.2
    });
    const cockpit = new THREE.Mesh(cockpitGeometry, cockpitMaterial);
    cockpit.rotation.x = Math.PI / 2;
    cockpit.position.z = -0.8;
    this.group.add(cockpit);

    // Wings
    const wingGeometry = new THREE.BoxGeometry(2, 0.1, 0.6);
    const wingMaterial = new THREE.MeshStandardMaterial({
      color: 0x40E0D0,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x40E0D0,
      emissiveIntensity: 0.3
    });
    const wings = new THREE.Mesh(wingGeometry, wingMaterial);
    wings.position.z = -0.5;
    wings.position.y = -0.15;
    this.group.add(wings);

    // Engine pods (left and right)
    const engineGeometry = new THREE.CylinderGeometry(0.15, 0.2, 0.8, 8);
    const engineMaterial = new THREE.MeshStandardMaterial({
      color: 0x555555,
      metalness: 0.9,
      roughness: 0.1
    });

    // Left engine
    const leftEngine = new THREE.Mesh(engineGeometry, engineMaterial);
    leftEngine.rotation.x = Math.PI / 2;
    leftEngine.position.set(-0.8, -0.15, -0.8);
    this.group.add(leftEngine);

    // Right engine
    const rightEngine = new THREE.Mesh(engineGeometry, engineMaterial);
    rightEngine.rotation.x = Math.PI / 2;
    rightEngine.position.set(0.8, -0.15, -0.8);
    this.group.add(rightEngine);

    // Engine glow (left)
    const glowGeometry = new THREE.CylinderGeometry(0.18, 0.12, 0.3, 8);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      transparent: true,
      opacity: 0.8
    });
    this.leftGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    this.leftGlow.rotation.x = Math.PI / 2;
    this.leftGlow.position.set(-0.8, -0.15, -1.3);
    this.group.add(this.leftGlow);

    // Engine glow (right)
    this.rightGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    this.rightGlow.rotation.x = Math.PI / 2;
    this.rightGlow.position.set(0.8, -0.15, -1.3);
    this.group.add(this.rightGlow);

    // Cockpit window
    const windowGeometry = new THREE.SphereGeometry(0.2, 16, 16, 0, Math.PI);
    const windowMaterial = new THREE.MeshStandardMaterial({
      color: 0x88ddff,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0.6,
      emissive: 0x4488ff,
      emissiveIntensity: 0.5
    });
    const window = new THREE.Mesh(windowGeometry, windowMaterial);
    window.rotation.x = -Math.PI / 2;
    window.position.set(0, 0, -0.2);
    this.group.add(window);

    // Wing lights (left)
    const lightGeometry = new THREE.SphereGeometry(0.05, 8, 8);
    const leftLightMaterial = new THREE.MeshBasicMaterial({
      color: 0xff0000,
      transparent: true,
      opacity: 0.9
    });
    this.leftLight = new THREE.Mesh(lightGeometry, leftLightMaterial);
    this.leftLight.position.set(-1, -0.15, -0.5);
    this.group.add(this.leftLight);

    // Wing lights (right)
    const rightLightMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff00,
      transparent: true,
      opacity: 0.9
    });
    this.rightLight = new THREE.Mesh(lightGeometry, rightLightMaterial);
    this.rightLight.position.set(1, -0.15, -0.5);
    this.group.add(this.rightLight);

    // Position spaceship below and in front of camera
    this.group.position.set(0.5, -0.3, -2);
    this.group.rotation.y = Math.PI / 8; // Slight angle
  }

  show() {
    this.group.visible = true;
  }

  hide() {
    this.group.visible = false;
  }

  update(isMoving, isBoosting) {
    if (!this.group.visible) return;

    // Pulse engine glow when moving
    const time = Date.now() * 0.005;
    
    if (isMoving) {
      const intensity = isBoosting ? 1.2 : 0.8;
      const pulse = Math.sin(time * (isBoosting ? 8 : 4)) * 0.2 + intensity;
      
      this.leftGlow.material.opacity = pulse;
      this.rightGlow.material.opacity = pulse;
      
      if (isBoosting) {
        this.leftGlow.material.color.setHex(0xff4400);
        this.rightGlow.material.color.setHex(0xff4400);
      } else {
        this.leftGlow.material.color.setHex(0x00ffff);
        this.rightGlow.material.color.setHex(0x00ffff);
      }
    } else {
      this.leftGlow.material.opacity = 0.3;
      this.rightGlow.material.opacity = 0.3;
      this.leftGlow.material.color.setHex(0x00ffff);
      this.rightGlow.material.color.setHex(0x00ffff);
    }

    // Blinking wing lights
    const blink = Math.sin(time * 3) > 0;
    this.leftLight.material.opacity = blink ? 0.9 : 0.3;
    this.rightLight.material.opacity = blink ? 0.9 : 0.3;

    // Slight bobbing animation
    this.group.position.y = -0.3 + Math.sin(time * 2) * 0.02;
  }

  getGroup() {
    return this.group;
  }

  dispose() {
    this.group.children.forEach(child => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    });
  }
}
