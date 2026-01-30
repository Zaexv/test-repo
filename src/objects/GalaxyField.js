import * as THREE from 'three';

export class GalaxyField {
  constructor() {
    this.group = new THREE.Group();
    this.createGalaxyLayers();
  }

  createGalaxyLayers() {
    // Create multiple layers of stars at different distances and densities
    
    // Layer 1: Dense local star cluster (close)
    this.createStarLayer(15000, 5000, 15000, 3, 5, 1.0);
    
    // Layer 2: Mid-distance stars
    this.createStarLayer(20000, 15000, 30000, 2, 4, 0.8);
    
    // Layer 3: Distant stars
    this.createStarLayer(25000, 30000, 50000, 1, 3, 0.6);
    
    // Layer 4: Very distant galaxy backdrop
    this.createStarLayer(10000, 50000, 80000, 0.5, 2, 0.3);
    
    // Add spiral galaxy arms effect
    this.createSpiralArms();
  }

  createStarLayer(count, minRadius, maxRadius, minSize, maxSize, opacity) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    const color = new THREE.Color();
    
    for (let i = 0; i < count; i++) {
      // Spherical distribution
      const r = minRadius + Math.random() * (maxRadius - minRadius);
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      
      // Variety of star colors
      const starType = Math.random();
      if (starType > 0.95) {
        color.setHex(0xff6b6b); // Red giants
      } else if (starType > 0.85) {
        color.setHex(0xaaaaff); // Blue stars
      } else if (starType > 0.7) {
        color.setHex(0xffddaa); // Yellow stars
      } else if (starType > 0.5) {
        color.setHex(0xffffff); // White stars
      } else {
        color.setHex(0xffe4b5); // Pale stars
      }
      
      color.toArray(colors, i * 3);
      sizes[i] = minSize + Math.random() * (maxSize - minSize);
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const material = new THREE.PointsMaterial({
      size: 3,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const stars = new THREE.Points(geometry, material);
    this.group.add(stars);
  }

  createSpiralArms() {
    // Create spiral galaxy arms for more realistic look
    const armCount = 3;
    const starsPerArm = 5000;
    
    for (let arm = 0; arm < armCount; arm++) {
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(starsPerArm * 3);
      const colors = new Float32Array(starsPerArm * 3);
      const sizes = new Float32Array(starsPerArm);
      
      const color = new THREE.Color();
      const armAngle = (arm / armCount) * Math.PI * 2;
      
      for (let i = 0; i < starsPerArm; i++) {
        const t = i / starsPerArm;
        const r = 10000 + t * 40000; // Spiral outward
        const angle = armAngle + t * Math.PI * 4; // Spiral twist
        
        // Add some randomness/thickness to arms
        const spread = 2000 + t * 3000;
        const offsetX = (Math.random() - 0.5) * spread;
        const offsetY = (Math.random() - 0.5) * spread * 0.2; // Flatter
        const offsetZ = (Math.random() - 0.5) * spread;
        
        positions[i * 3] = r * Math.cos(angle) + offsetX;
        positions[i * 3 + 1] = offsetY;
        positions[i * 3 + 2] = r * Math.sin(angle) + offsetZ;
        
        // Gradient from center (blue-white) to edges (red-yellow)
        if (t < 0.3) {
          color.setHex(0xaaddff);
        } else if (t < 0.7) {
          color.setHex(0xffffff);
        } else {
          color.setHex(0xffaa88);
        }
        
        color.toArray(colors, i * 3);
        sizes[i] = 2 + Math.random() * 3 + (1 - t) * 2; // Brighter toward center
      }
      
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      
      const material = new THREE.PointsMaterial({
        size: 3,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      
      const armPoints = new THREE.Points(geometry, material);
      this.group.add(armPoints);
    }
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
