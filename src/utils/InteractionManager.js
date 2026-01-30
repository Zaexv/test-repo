import * as THREE from 'three';

export class InteractionManager {
  constructor(camera, planetCollection) {
    this.camera = camera;
    this.planetCollection = planetCollection;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.hoveredInstanceId = -1;
    
    this.setupEventListeners();
  }

  setupEventListeners() {
    window.addEventListener('mousemove', (event) => this.onMouseMove(event));
  }

  onMouseMove(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  checkHover() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersection = this.raycaster.intersectObject(this.planetCollection.getMesh());

    if (intersection.length > 0) {
      document.body.style.cursor = 'pointer';
      const instanceId = intersection[0].instanceId;
      
      if (this.hoveredInstanceId !== instanceId) {
        this.hoveredInstanceId = instanceId;
        return { hovering: true, instanceId };
      }
      return { hovering: true, instanceId: this.hoveredInstanceId };
    } else {
      document.body.style.cursor = 'default';
      if (this.hoveredInstanceId !== -1) {
        this.hoveredInstanceId = -1;
        return { hovering: false, instanceId: -1 };
      }
    }
    return { hovering: false, instanceId: -1 };
  }

  checkClick(callback) {
    window.addEventListener('click', (event) => {
      if (event.target.closest('#ui-container')) return;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersection = this.raycaster.intersectObject(this.planetCollection.getMesh());

      if (intersection.length > 0) {
        const instanceId = intersection[0].instanceId;
        callback(instanceId);
      }
    });
  }

  getMouse() {
    return this.mouse;
  }
}
