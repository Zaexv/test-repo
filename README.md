# Exoplanet Explorer - 3D Space Application

A modular Three.js application for visualizing exoplanets in 3D space using real astronomical data.

## Architecture

The application follows a clean, modular architecture designed for maintainability and extensibility:

```
src/
├── core/                   # Core Three.js components
│   ├── SceneManager.js     # Scene setup and management
│   ├── CameraManager.js    # Camera configuration
│   └── RendererManager.js  # Renderer setup
├── objects/                # 3D objects and visual elements
│   ├── StarField.js        # Background star field
│   ├── Sun.js              # Central star with glow effect
│   ├── PlanetCollection.js # Instanced planet rendering
│   ├── SelectionCursor.js  # Visual selection indicator
│   └── HoverGlow.js        # Hover effect
├── controls/               # User interaction controls
│   └── CameraControls.js   # Orbit controls wrapper
├── utils/                  # Utility classes
│   ├── InteractionManager.js    # Mouse/raycasting logic
│   ├── UIManager.js            # DOM UI management
│   └── AnimationController.js  # Camera animations
├── services/              # Data and external services
│   ├── DataService.js     # Data loading and filtering
│   └── AIService.js       # AI integrations (OpenAI, Eleven Labs)
├── config/                # Configuration and constants
│   ├── constants.js       # App-wide configuration
│   └── shaders.js         # GLSL shader code
└── ExoplanetExplorer.js   # Main application class
```

## Features

- **3D Visualization**: Real exoplanet data rendered as instanced 3D spheres
- **Procedural Planets**: Custom GLSL shaders with noise-based textures and atmospheric effects
- **Interactive Controls**: Orbit controls with auto-rotate, hover effects, and smooth fly-to animations
- **Search & Filter**: Sidebar with real-time planet filtering
- **Details Panel**: Rich information display for selected planets
- **Modular Design**: Clean separation of concerns for easy maintenance

## Data Integration

The application loads exoplanet data from `exoplanets_unique_cleaned.json` containing:
- Right Ascension (RA) and Declination (Dec) for positioning
- Distance from Earth (in parsecs)
- Physical properties (composition, radius, mass, orbital period)
- Discovery information

## AI Services Integration (Planned)

### OpenAI Integration
- Generate natural language descriptions of planets
- Answer questions about celestial bodies
- Natural language search queries

### Eleven Labs Integration
- Text-to-speech narration
- Audio tours of the galaxy
- Voice-guided exploration

See `src/services/AIService.js` for integration points.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Development

### Adding New Objects

1. Create a new class in `src/objects/`
2. Implement `getMesh()` and `dispose()` methods
3. Import and instantiate in `ExoplanetExplorer.js`

### Modifying Visuals

- Edit colors and sizes in `src/config/constants.js`
- Customize planet shaders in `src/config/shaders.js`
- Update CSS in `style.css`

### Adding AI Features

Implement AI service methods in `src/services/AIService.js`:
- Add API keys via environment variables
- Call AI methods from UI events
- Display results in the details panel

## Code Style

- ES6 modules and classes
- Clear, descriptive naming
- Proper disposal of Three.js resources
- Separation of rendering and business logic
- Configuration over hardcoded values

## Performance

- Instanced rendering for thousands of planets
- Efficient raycasting for interactions
- Optimized shader code
- Filtered sidebar results (max 100 items)

---

Built with Three.js following best practices for modular, maintainable 3D applications.
