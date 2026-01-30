export class UIManager {
  constructor() {
    this.initializeElements();
    this.setupEventListeners();
  }

  initializeElements() {
    this.tooltip = document.getElementById('tooltip');
    this.elName = document.getElementById('planet-name');
    this.elDist = document.getElementById('planet-dist');
    this.elType = document.getElementById('planet-type');
    
    this.detailsPanel = document.getElementById('details-panel');
    this.closePanelBtn = document.getElementById('close-panel');
    this.elDetailName = document.getElementById('detail-name');
    this.elDetailDist = document.getElementById('detail-distance');
    this.elDetailType = document.getElementById('detail-type');
    this.elDetailRadius = document.getElementById('detail-radius');
    this.elDetailMass = document.getElementById('detail-mass');
    this.elDetailPeriod = document.getElementById('detail-period');
    this.elDetailYear = document.getElementById('detail-year');
    
    this.sidebarSearch = document.getElementById('sidebar-search');
    this.planetListEl = document.getElementById('planet-list');
    this.btnReset = document.getElementById('btn-reset');
  }

  setupEventListeners() {
    window.addEventListener('mousemove', (event) => {
      const margin = 15;
      let x = event.clientX + margin;
      let y = event.clientY + margin;

      if (x + 200 > window.innerWidth) x = event.clientX - 215;
      if (y + 100 > window.innerHeight) y = event.clientY - 100;

      this.tooltip.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  showTooltip(data) {
    this.tooltip.classList.remove('hidden');
    this.elName.textContent = data.name;
    this.elDist.textContent = data.distance;
    this.elType.textContent = data.composition;
  }

  hideTooltip() {
    this.tooltip.classList.add('hidden');
  }

  showDetailsPanel(planetData, instanceData) {
    this.elDetailName.textContent = planetData.pl_name;
    this.elDetailDist.textContent = planetData.sy_dist || "Unknown";
    const comp = planetData.physical_properties?.inferred_composition || "Unknown";
    this.elDetailType.textContent = comp;
    this.elDetailRadius.textContent = planetData.pl_rade || "?";
    this.elDetailMass.textContent = planetData.pl_bmasse || "?";
    this.elDetailPeriod.textContent = planetData.pl_orbper || "?";
    this.elDetailYear.textContent = planetData.disc_year || "?";
    
    this.detailsPanel.classList.remove('hidden');
    
    // Hide sidebar when details panel is shown
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.add('hidden-by-panel');
    }
    
    // Move reset button
    const controlsUI = document.querySelector('.controls-ui');
    if (controlsUI) {
      controlsUI.classList.add('panel-open');
    }
  }

  hideDetailsPanel() {
    this.detailsPanel.classList.add('hidden');
    
    // Show sidebar again
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.remove('hidden-by-panel');
    }
    
    // Reset button position
    const controlsUI = document.querySelector('.controls-ui');
    if (controlsUI) {
      controlsUI.classList.remove('panel-open');
    }
  }

  renderSidebar(planetsData, onSelectCallback, filter = "") {
    if (!this.planetListEl) return;
    this.planetListEl.innerHTML = "";

    const lowerFilter = filter.toLowerCase();
    const filtered = planetsData
      .map((p, i) => ({ ...p, originalIndex: i }))
      .filter(p => p.pl_name.toLowerCase().includes(lowerFilter));

    const limit = 100;
    const itemsToShow = filtered.slice(0, limit);

    // Update count in header
    const header = document.querySelector('.sidebar-header h2');
    if (header) {
      header.textContent = `Exoplanets (${itemsToShow.length})`;
    }

    itemsToShow.forEach((p, index) => {
      const li = document.createElement('li');
      li.className = 'planet-item';
      li.style.animationDelay = `${index * 0.02}s`;
      li.innerHTML = `
        <span class="name">${p.pl_name}</span>
        <span class="type">${Math.round(p.sy_dist)} pc</span>
      `;
      li.addEventListener('click', () => onSelectCallback(p.originalIndex));
      this.planetListEl.appendChild(li);
    });

    if (filtered.length > limit) {
      const moreItem = document.createElement('li');
      moreItem.className = 'planet-item more-item';
      moreItem.innerHTML = `
        <span class="name">+ ${filtered.length - limit} more planets...</span>
      `;
      moreItem.style.cursor = 'default';
      moreItem.style.opacity = '0.6';
      this.planetListEl.appendChild(moreItem);
    }
  }

  onSidebarSearch(callback) {
    if (this.sidebarSearch) {
      this.sidebarSearch.addEventListener('input', (e) => callback(e.target.value));
    }
  }

  onResetClick(callback) {
    this.btnReset.addEventListener('click', callback);
  }

  onClosePanel(callback) {
    this.closePanelBtn.addEventListener('click', callback);
  }

  onCameraModeToggle(callback) {
    const cameraModeBtn = document.getElementById('btn-camera-mode');
    if (cameraModeBtn) {
      cameraModeBtn.addEventListener('click', callback);
    }
  }
  
  updateCameraModeButton(newMode) {
    const cameraModeBtn = document.getElementById('btn-camera-mode');
    if (cameraModeBtn) {
      if (newMode === 'spaceship') {
        cameraModeBtn.innerHTML = '🚀 Spaceship Mode';
        cameraModeBtn.classList.add('active');
      } else {
        cameraModeBtn.innerHTML = '🔭 Orbit Mode';
        cameraModeBtn.classList.remove('active');
      }
    }
  }

  showSpaceshipHUD() {
    const hud = document.getElementById('spaceship-hud');
    if (hud) {
      hud.classList.add('visible');
    }
  }

  hideSpaceshipHUD() {
    const hud = document.getElementById('spaceship-hud');
    if (hud) {
      hud.classList.remove('visible');
    }
  }
}
