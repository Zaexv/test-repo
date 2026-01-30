export class DataService {
  async loadPlanets(path = './exoplanets_7000.json') {
    try {
      const response = await fetch(path);
      const data = await response.json();
      return this.filterValidPlanets(data);
    } catch (error) {
      console.error('Failed to load planet data:', error);
      return [];
    }
  }

  filterValidPlanets(planets) {
    return planets.filter(p =>
      p.dec != null && p.ra != null && p.sy_dist != null
    );
  }
}
