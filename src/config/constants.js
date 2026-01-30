import * as THREE from 'three';

export const CONFIG = {
  backgroundColor: 0x050510,
  fogDensity: 0.00005,
  sunColor: 0xffaa00,
  colors: {
    rocky: new THREE.Color('#8B4513'),
    gasGiant: new THREE.Color('#E8A66C'),
    gasLiquid: new THREE.Color('#40E0D0'),
    unknown: new THREE.Color('#888888'),
  },
  planetBaseScale: 3.0,
  distanceScaleFactor: 200.0,
  camera: {
    fov: 60,
    near: 0.1,
    far: 100000,
    initialPosition: { x: 0, y: 50, z: 150 }
  },
  controls: {
    dampingFactor: 0.05,
    autoRotateSpeed: 0.5,
    maxDistance: 5000
  },
  starfield: {
    count: 10000,
    minRadius: 4000,
    maxRadius: 8000
  },
  sun: {
    radius: 5,
    glowScale: 40,
    lightIntensity: 2,
    lightDistance: 500
  },
  animation: {
    flyDuration: 800, // ms
    flyDistance: 15
  }
};
