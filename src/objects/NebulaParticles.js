import * as THREE from 'three';

export class NebulaParticles {
  constructor(count = 800) {
    this.particles = this.createParticles(count);
  }

  createParticles(count) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    const color = new THREE.Color();
    
    for (let i = 0; i < count; i++) {
      // Position in a MUCH larger sphere
      const radius = 500 + Math.random() * 3000; // Much more spread out
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      // Mix of cyan, purple, and white particles
      const colorType = Math.random();
      if (colorType > 0.7) {
        color.setHex(0x40E0D0); // Cyan
      } else if (colorType > 0.4) {
        color.setHex(0x8B7FFF); // Purple
      } else {
        color.setHex(0xFFFFFF); // White
      }
      
      color.toArray(colors, i * 3);
      
      // Larger sizes for visibility at distance
      sizes[i] = 3 + Math.random() * 6;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const material = new THREE.PointsMaterial({
      size: 5, // Larger base size
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    return new THREE.Points(geometry, material);
  }

  getMesh() {
    return this.particles;
  }

  dispose() {
    this.particles.geometry.dispose();
    this.particles.material.dispose();
  }
}
