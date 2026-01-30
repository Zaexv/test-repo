import * as THREE from 'three';
import { CONFIG } from '../config/constants.js';

export class AnimationController {
  constructor(camera, cameraControls) {
    this.camera = camera;
    this.cameraControls = cameraControls;
    this.isFlying = false;
    this.flyTarget = new THREE.Vector3();
    this.flyStartPos = new THREE.Vector3();
    this.flyStartTime = 0;
  }

  startFlyTo(targetPos) {
    this.isFlying = true;
    this.flyStartTime = performance.now();
    this.flyStartPos.copy(this.camera.position);

    const vecToCam = this.camera.position.clone().sub(targetPos).normalize();
    const desiredDist = CONFIG.animation.flyDistance;
    this.flyTarget.copy(targetPos).add(vecToCam.multiplyScalar(desiredDist));

    this.cameraControls.disable();
  }

  stopFlyTo(cursorPosition) {
    this.isFlying = false;
    this.cameraControls.enable();
    this.cameraControls.setTarget(cursorPosition);

    this.camera.fov = CONFIG.camera.fov;
    this.camera.updateProjectionMatrix();
  }

  update(cursorPosition) {
    if (!this.isFlying) return false;

    const now = performance.now();
    const progress = (now - this.flyStartTime) / CONFIG.animation.flyDuration;

    // FOV effect
    const fovPulse = Math.sin(progress * Math.PI) * 10;
    this.camera.fov = CONFIG.camera.fov + fovPulse;
    this.camera.updateProjectionMatrix();

    if (progress >= 1) {
      this.camera.position.copy(this.flyTarget);
      this.stopFlyTo(cursorPosition);
      return false;
    } else {
      const t = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      this.camera.position.lerpVectors(this.flyStartPos, this.flyTarget, t);

      const currentLook = new THREE.Vector3().lerpVectors(
        this.cameraControls.getControls().target, 
        cursorPosition, 
        t
      );
      this.camera.lookAt(currentLook);
      this.cameraControls.setTarget(currentLook);
      return true;
    }
  }

  resetCamera() {
    this.isFlying = true;
    this.flyStartTime = performance.now();
    this.flyStartPos.copy(this.camera.position);
    this.flyTarget.set(
      CONFIG.camera.initialPosition.x,
      CONFIG.camera.initialPosition.y,
      CONFIG.camera.initialPosition.z
    );
  }
}
