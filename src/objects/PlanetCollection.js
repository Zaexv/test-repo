import * as THREE from 'three';
import { CONFIG } from '../config/constants.js';
import { vertexShader, fragmentShader } from '../config/shaders.js';

export class PlanetCollection {
  constructor(planetsData) {
    this.planetsData = planetsData;
    this.instancedMesh = null;
    this.dummy = new THREE.Object3D();
    this.createInstances();
  }

  createInstances() {
    const count = this.planetsData.length;
    
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        time: { value: 0 }
      },
      vertexColors: true
    });

    this.instancedMesh = new THREE.InstancedMesh(geometry, material, count);
    this.instancedMesh.instanceData = [];

    const colors = new Float32Array(count * 3);
    const colorAttribute = new THREE.InstancedBufferAttribute(colors, 3);
    geometry.setAttribute('instanceColor', colorAttribute);

    this.planetsData.forEach((planet, index) => {
      this.setupPlanetInstance(planet, index, colors);
    });

    this.instancedMesh.instanceMatrix.needsUpdate = true;
    colorAttribute.needsUpdate = true;
    
    console.log(`Created ${count} planet instances`);
  }

  setupPlanetInstance(planet, index, colors) {
    // Calculate position
    const raRad = THREE.MathUtils.degToRad(planet.ra);
    const decRad = THREE.MathUtils.degToRad(planet.dec);
    const dist = Math.max(0.1, planet.sy_dist);
    const r = Math.log(dist + 1) * CONFIG.distanceScaleFactor;

    const x = r * Math.cos(decRad) * Math.cos(raRad);
    const y = r * Math.sin(decRad);
    const z = r * Math.cos(decRad) * Math.sin(raRad);

    this.dummy.position.set(x, y, z);

    // Scale
    const scale = CONFIG.planetBaseScale * (1.5 + Math.random() * 1.0);
    this.dummy.scale.set(scale, scale, scale);

    this.dummy.lookAt(0, 0, 0);
    this.dummy.updateMatrix();
    this.instancedMesh.setMatrixAt(index, this.dummy.matrix);

    // Color based on composition
    const composition = planet.physical_properties?.inferred_composition || "Unknown";
    let color = CONFIG.colors.unknown;

    if (composition.includes("Rocky")) color = CONFIG.colors.rocky;
    else if (composition.includes("Gas Giant")) color = CONFIG.colors.gasGiant;
    else if (composition.includes("Gas") || composition.includes("Liquid")) color = CONFIG.colors.gasLiquid;

    color.toArray(colors, index * 3);

    // Store metadata
    this.instancedMesh.instanceData[index] = {
      name: planet.pl_name,
      distance: planet.sy_dist,
      composition: composition,
      originalMatrix: this.dummy.matrix.clone(),
      scale: scale
    };

    // Log first few planets for debugging
    if (index < 3) {
      console.log(`Planet ${index}: ${planet.pl_name} at (${x.toFixed(1)}, ${y.toFixed(1)}, ${z.toFixed(1)}), scale: ${scale.toFixed(2)}, color:`, color);
    }
  }

  getMesh() {
    return this.instancedMesh;
  }

  getPlanetData(index) {
    return this.planetsData[index];
  }

  getInstanceData(index) {
    return this.instancedMesh.instanceData[index];
  }

  getCount() {
    return this.planetsData.length;
  }

  getMatrixAt(index, matrix) {
    this.instancedMesh.getMatrixAt(index, matrix);
  }

  dispose() {
    this.instancedMesh.geometry.dispose();
    this.instancedMesh.material.dispose();
  }
}
