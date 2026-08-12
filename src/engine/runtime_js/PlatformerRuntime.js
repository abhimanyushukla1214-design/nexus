class PlatformerRuntime extends GameRuntime {
  constructor(config) {
    super(config);
    this.player = { x: 100, y: 100, vx: 0, vy: 0, width: 32, height: 32 };
    this.gravity = 0.5;
  }

  update(time) {
    const dt = Math.min((time - this.lastTime) / 1000, 0.08);
    this.lastTime = time;

    this.particles.update(dt);
    if (this.state === 'PLAYING') {
      this.player.vy += this.gravity;
      this.player.y += this.player.vy;
      // Simple floor collision
      if (this.player.y > 500) {
        this.player.y = 500;
        this.player.vy = 0;
      }
    }
  }

  render(ctx) {
    super.render(ctx);
    // Draw player
    this.visuals.renderEntity(ctx, 'player', this.player.x, this.player.y, this.config.visuals.palette.player, 16);
  }
}
