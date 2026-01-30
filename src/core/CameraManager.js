import * as THREE from 'three';
import { CONFIG } from '../config/constants.js';

export class CameraManager {
  constructor() {
    const { fov, near, far, initialPosition } = CONFIG.camera;
    
    this.camera = new THREE.PerspectiveCamera(
      fov,
      window.innerWidth / window.innerHeight,
      near,
      far
    );
    
    this.camera.position.set(
      initialPosition.x,
      initialPosition.y,
      initialPosition.z
    );

    window.addEventListener('resize', () => this.onWindowResize());
  }

  getCamera() {
    return this.camera;
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
  }

  setFOV(fov) {
    this.camera.fov = fov;
    this.camera.updateProjectionMatrix();
  }
}
