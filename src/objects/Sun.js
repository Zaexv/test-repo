import * as THREE from 'three';
import { CONFIG } from '../config/constants.js';

export class Sun {
  constructor() {
    this.group = new THREE.Group();
    this.createSun();
  }

  createSun() {
    const { radius, glowScale, lightIntensity, lightDistance } = CONFIG.sun;
    
    // Main sun sphere
    const geometry = new THREE.SphereGeometry(radius, 32, 32);
    const material = new THREE.MeshBasicMaterial({ color: CONFIG.sunColor });
    this.mesh = new THREE.Mesh(geometry, material);
    this.group.add(this.mesh);

    // Sun glow
    const glowMaterial = new THREE.SpriteMaterial({
      map: new THREE.TextureLoader().load('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/sprites/glow.png'),
      color: CONFIG.sunColor,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });
    this.glow = new THREE.Sprite(glowMaterial);
    this.glow.scale.set(glowScale, glowScale, 1.0);
    this.group.add(this.glow);

    // Point light
    this.light = new THREE.PointLight(0xffffff, lightIntensity, lightDistance);
    this.group.add(this.light);
  }

  getGroup() {
    return this.group;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.glow.material.dispose();
  }
}
