import * as THREE from 'three';
import { CONFIG } from '../config/constants.js';

export class StarField {
  constructor() {
    this.stars = this.createStars();
  }

  createStars() {
    const { count, minRadius, maxRadius } = CONFIG.starfield;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const r = minRadius + Math.random() * (maxRadius - minRadius);
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const starType = Math.random();
      if (starType > 0.9) color.setHex(0xaaaaff);
      else if (starType > 0.7) color.setHex(0xffddaa);
      else color.setHex(0xffffff);

      color.toArray(colors, i * 3);
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      vertexColors: true,
      size: 2,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.8,
      fog: false
    });

    return new THREE.Points(geometry, material);
  }

  getMesh() {
    return this.stars;
  }

  dispose() {
    this.stars.geometry.dispose();
    this.stars.material.dispose();
  }
}
