import * as THREE from 'three';
import { SceneManager } from './core/SceneManager.js';
import { CameraManager } from './core/CameraManager.js';
import { RendererManager } from './core/RendererManager.js';
import { CameraControls } from './controls/CameraControls.js';
import { SpaceshipControls } from './controls/SpaceshipControls.js';
import { GalaxyField } from './objects/GalaxyField.js';
import { Sun } from './objects/Sun.js';
import { PlanetCollection } from './objects/PlanetCollection.js';
import { SelectionCursor } from './objects/SelectionCursor.js';
import { HoverGlow } from './objects/HoverGlow.js';
import { Meteorites } from './objects/Meteorites.js';
import { NebulaParticles } from './objects/NebulaParticles.js';
import { Spaceship } from './objects/Spaceship.js';
import { DataService } from './services/DataService.js';
import { AIService } from './services/AIService.js';
import { InteractionManager } from './utils/InteractionManager.js';
import { UIManager } from './utils/UIManager.js';
import { AnimationController } from './utils/AnimationController.js';

export class ExoplanetExplorer {
  constructor() {
    this.selectedPlanetIndex = -1;
    this.cameraMode = 'orbit'; // 'orbit' or 'spaceship'
    this.init();
  }

  async init() {
    // Load data
    this.dataService = new DataService();
    this.aiService = new AIService();
    const planetsData = await this.dataService.loadPlanets();

    if (!planetsData.length) {
      alert("No planets found!");
      return;
    }

    console.log(`Loaded ${planetsData.length} planets.`);

    // Initialize core components
    this.sceneManager = new SceneManager();
    this.cameraManager = new CameraManager();
    const container = document.getElementById('app');
    this.rendererManager = new RendererManager(container);

    // Setup controls
    this.cameraControls = new CameraControls(
      this.cameraManager.getCamera(),
      this.rendererManager.getRenderer().domElement
    );
    
    this.spaceshipControls = new SpaceshipControls(
      this.cameraManager.getCamera()
    );

    // Create galaxy field instead of simple star field
    const galaxyField = new GalaxyField();
    this.sceneManager.add(galaxyField.getGroup());
    console.log('Galaxy field with multiple star layers added');

    const sun = new Sun();
    this.sceneManager.add(sun.getGroup());
    
    // Add meteorites - more spread out
    this.meteorites = new Meteorites(300); // Increased from 200
    this.sceneManager.add(this.meteorites.getGroup());
    
    // Add nebula particles - more spread out
    this.nebulaParticles = new NebulaParticles(800); // Increased from 500
    this.sceneManager.add(this.nebulaParticles.getMesh());

    this.planetCollection = new PlanetCollection(planetsData);
    this.sceneManager.add(this.planetCollection.getMesh());
    console.log('Planet collection added to scene:', this.planetCollection.getMesh());
    console.log('Planet mesh visible:', this.planetCollection.getMesh().visible);
    console.log('Scene children:', this.sceneManager.getScene().children.length);

    this.selectionCursor = new SelectionCursor();
    this.sceneManager.add(this.selectionCursor.getGroup());

    this.hoverGlow = new HoverGlow();
    this.sceneManager.add(this.hoverGlow.getMesh());
    
    // Create spaceship model (attached to camera)
    this.spaceship = new Spaceship();
    this.cameraManager.getCamera().add(this.spaceship.getGroup());
    console.log('Spaceship model created and attached to camera');

    // Setup interactions
    this.interactionManager = new InteractionManager(
      this.cameraManager.getCamera(),
      this.planetCollection
    );

    this.animationController = new AnimationController(
      this.cameraManager.getCamera(),
      this.cameraControls
    );

    // Setup UI
    this.uiManager = new UIManager();
    this.setupUICallbacks(planetsData);

    // Hide loading screen
    setTimeout(() => {
      const loadingScreen = document.getElementById('loading-screen');
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
      }
    }, 500);

    // Start animation loop
    this.animate();
  }

  setupUICallbacks(planetsData) {
    // Sidebar
    this.uiManager.renderSidebar(planetsData, (index) => this.selectPlanet(index));
    this.uiManager.onSidebarSearch((filter) => {
      this.uiManager.renderSidebar(planetsData, (index) => this.selectPlanet(index), filter);
    });

    // Reset button
    this.uiManager.onResetClick(() => this.resetCamera());

    // Close panel
    this.uiManager.onClosePanel(() => this.closePanel());

    // Click handler
    this.interactionManager.checkClick((instanceId) => this.selectPlanet(instanceId));
    
    // Camera mode toggle
    this.uiManager.onCameraModeToggle(() => this.toggleCameraMode());
  }
  
  toggleCameraMode() {
    this.cameraMode = this.cameraMode === 'orbit' ? 'spaceship' : 'orbit';
    
    if (this.cameraMode === 'spaceship') {
      this.cameraControls.disable();
      this.spaceshipControls.enable();
      this.spaceship.show();
      this.uiManager.updateCameraModeButton('orbit');
      this.uiManager.showSpaceshipHUD();
    } else {
      this.spaceshipControls.disable();
      this.cameraControls.enable();
      this.spaceship.hide();
      this.uiManager.updateCameraModeButton('spaceship');
      this.uiManager.hideSpaceshipHUD();
    }
    
    console.log(`Camera mode: ${this.cameraMode}`);
  }

  selectPlanet(index) {
    if (index < 0 || index >= this.planetCollection.getCount()) return;

    this.selectedPlanetIndex = index;
    const planetData = this.planetCollection.getPlanetData(index);
    const instanceData = this.planetCollection.getInstanceData(index);

    // Get planet position
    const dummy = new THREE.Object3D();
    this.planetCollection.getMatrixAt(index, dummy.matrix);
    const position = new THREE.Vector3();
    position.setFromMatrixPosition(dummy.matrix);

    // Show cursor
    this.selectionCursor.show(
      position,
      instanceData.scale,
      this.cameraManager.getCamera()
    );

    // Update UI
    this.uiManager.showDetailsPanel(planetData, instanceData);

    // Fly to planet
    this.animationController.startFlyTo(position);
  }

  resetCamera() {
    this.animationController.resetCamera();
    this.selectionCursor.hide();
    this.selectedPlanetIndex = -1;
    this.uiManager.hideDetailsPanel();
  }

  closePanel() {
    this.uiManager.hideDetailsPanel();
    this.selectionCursor.hide();
    this.selectedPlanetIndex = -1;
    this.animationController.stopFlyTo(new THREE.Vector3(0, 0, 0));
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const now = performance.now();

    // Update animation
    const isFlying = this.animationController.update(this.selectionCursor.getGroup().position);
    
    if (!isFlying) {
      if (this.cameraMode === 'orbit') {
        this.cameraControls.update();
      } else {
        this.spaceshipControls.update();
      }
    }

    // Update cursor
    this.selectionCursor.update(this.cameraManager.getCamera());
    
    // Update meteorites
    this.meteorites.update();
    
    // Update spaceship visual
    const isMoving = this.spaceshipControls.velocity.length() > 0.01;
    const isBoosting = this.spaceshipControls.boost;
    this.spaceship.update(isMoving, isBoosting);

    // Check hover (only in orbit mode)
    if (this.cameraMode === 'orbit') {
      const hoverState = this.interactionManager.checkHover();
      if (hoverState.hovering) {
        const instanceData = this.planetCollection.getInstanceData(hoverState.instanceId);
        this.uiManager.showTooltip(instanceData);

        const dummy = new THREE.Object3D();
        this.planetCollection.getMatrixAt(hoverState.instanceId, dummy.matrix);
        const pos = new THREE.Vector3();
        pos.setFromMatrixPosition(dummy.matrix);

        this.hoverGlow.show(pos, instanceData.scale);
      } else {
        this.uiManager.hideTooltip();
        this.hoverGlow.hide();
      }
    } else {
      this.uiManager.hideTooltip();
      this.hoverGlow.hide();
    }

    // Update glow animation
    this.hoverGlow.update(now);

    // Render
    this.rendererManager.render(
      this.sceneManager.getScene(),
      this.cameraManager.getCamera()
    );
  }
}
