class GameRuntime {
  constructor(config) {
    this.config = config;
    this.state = 'INTRO';
    this.input = new InputManager();
    this.particles = new ParticleSystem();
    this.visuals = new Visuals();
    this.lastTime = 0;
    this.debug = true; // Enabled for diagnosis
    this.entities = {
        player: null,
        collectibles: [],
        hazards: [],
        environment: []
    };
  }

  gridToScreen(x, y, cellSize) {
    return {
      x: x * cellSize,
      y: y * cellSize
    };
  }

  update(time) {
    const dt = Math.min((time - this.lastTime) / 1000, 0.08);
    this.lastTime = time;

    this.particles.update(dt);
    if (this.state === 'PLAYING') {
      // Gameplay logic here
    }
  }

  render(ctx) {
    // Draw background
    ctx.fillStyle = this.config.visuals.palette.background;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Draw particles
    this.particles.render(ctx);
    // Rendering logic here
  }
}
