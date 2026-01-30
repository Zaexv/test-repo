import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CONFIG } from '../config/constants.js';

export class CameraControls {
  constructor(camera, domElement) {
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = CONFIG.controls.dampingFactor;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = CONFIG.controls.autoRotateSpeed;
    this.controls.maxDistance = CONFIG.controls.maxDistance;
  }

  update() {
    this.controls.update();
  }

  enable() {
    this.controls.enabled = true;
  }

  disable() {
    this.controls.enabled = false;
  }

  setTarget(target) {
    this.controls.target.copy(target);
  }

  getControls() {
    return this.controls;
  }
}
