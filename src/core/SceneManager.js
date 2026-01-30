import * as THREE from 'three';
import { CONFIG } from '../config/constants.js';

export class SceneManager {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(CONFIG.backgroundColor);
    this.scene.fog = new THREE.FogExp2(CONFIG.backgroundColor, CONFIG.fogDensity);
  }

  getScene() {
    return this.scene;
  }

  add(object) {
    this.scene.add(object);
  }

  remove(object) {
    this.scene.remove(object);
  }
}
