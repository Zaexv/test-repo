import * as THREE from 'three';

export class SpaceshipControls {
  constructor(camera) {
    this.camera = camera;
    this.enabled = false;
    
    // Movement state
    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;
    this.moveUp = false;
    this.moveDown = false;
    this.boost = false;
    
    // Rotation
    this.rotationSpeed = 0.002;
    this.velocity = new THREE.Vector3();
    this.direction = new THREE.Vector3();
    
    // Speed settings - increased for larger scale
    this.baseSpeed = 2.0; // Increased from 0.5
    this.boostMultiplier = 5.0; // Increased from 3.0
    this.damping = 0.92;
    
    // Mouse
    this.mouseX = 0;
    this.mouseY = 0;
    
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.onKeyDown = (event) => this.handleKeyDown(event);
    this.onKeyUp = (event) => this.handleKeyUp(event);
    this.onMouseMove = (event) => this.handleMouseMove(event);
    
    document.addEventListener('keydown', this.onKeyDown);
    document.addEventListener('keyup', this.onKeyUp);
    document.addEventListener('mousemove', this.onMouseMove);
  }

  handleKeyDown(event) {
    if (!this.enabled) return;
    
    switch (event.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.moveForward = true;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.moveBackward = true;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.moveLeft = true;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.moveRight = true;
        break;
      case 'Space':
        this.moveUp = true;
        event.preventDefault();
        break;
      case 'KeyC':
      case 'ControlLeft':
      case 'ControlRight':
        this.moveDown = true;
        break;
      case 'ShiftLeft':
      case 'ShiftRight':
        this.boost = true;
        break;
    }
  }

  handleKeyUp(event) {
    if (!this.enabled) return;
    
    switch (event.code) {
      case 'KeyW':
      case 'ArrowUp':
        this.moveForward = false;
        break;
      case 'KeyS':
      case 'ArrowDown':
        this.moveBackward = false;
        break;
      case 'KeyA':
      case 'ArrowLeft':
        this.moveLeft = false;
        break;
      case 'KeyD':
      case 'ArrowRight':
        this.moveRight = false;
        break;
      case 'Space':
        this.moveUp = false;
        break;
      case 'KeyC':
      case 'ControlLeft':
      case 'ControlRight':
        this.moveDown = false;
        break;
      case 'ShiftLeft':
      case 'ShiftRight':
        this.boost = false;
        break;
    }
  }

  handleMouseMove(event) {
    if (!this.enabled) return;
    
    this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  enable() {
    this.enabled = true;
  }

  disable() {
    this.enabled = false;
    this.velocity.set(0, 0, 0);
    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;
    this.moveUp = false;
    this.moveDown = false;
    this.boost = false;
  }

  update(delta = 0.016) {
    if (!this.enabled) return;

    // Calculate speed with boost
    const speed = this.baseSpeed * (this.boost ? this.boostMultiplier : 1.0);

    // Get camera direction vectors
    this.direction.set(0, 0, 0);
    
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
    const up = new THREE.Vector3(0, 1, 0);

    // Movement
    if (this.moveForward) this.direction.add(forward);
    if (this.moveBackward) this.direction.sub(forward);
    if (this.moveLeft) this.direction.sub(right);
    if (this.moveRight) this.direction.add(right);
    if (this.moveUp) this.direction.add(up);
    if (this.moveDown) this.direction.sub(up);

    // Normalize and apply speed
    if (this.direction.length() > 0) {
      this.direction.normalize();
      this.velocity.add(this.direction.multiplyScalar(speed));
    }

    // Apply damping
    this.velocity.multiplyScalar(this.damping);

    // Update camera position
    this.camera.position.add(this.velocity);

    // Mouse look (subtle)
    const rotationAmount = this.rotationSpeed * 0.3;
    this.camera.rotation.y -= this.mouseX * rotationAmount;
    this.camera.rotation.x -= this.mouseY * rotationAmount;
    
    // Clamp vertical rotation
    this.camera.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.camera.rotation.x));
  }

  dispose() {
    document.removeEventListener('keydown', this.onKeyDown);
    document.removeEventListener('keyup', this.onKeyUp);
    document.removeEventListener('mousemove', this.onMouseMove);
  }
}
