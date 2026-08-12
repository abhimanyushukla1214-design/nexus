class Visuals {
  renderEntity(ctx, type, x, y, color, size, state = {}) {
    ctx.fillStyle = color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    
    if (type === 'player') {
      // Procedural player: simple spaceship/pod
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      // Add a simple "eye"
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(x + size/3, y - size/3, size/3, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 'snake-segment') {
      ctx.beginPath();
      ctx.roundRect(x - size/2, y - size/2, size, size, size/4);
      ctx.fill();
    } else {
      ctx.fillRect(x - size/2, y - size/2, size, size);
    }
    ctx.shadowBlur = 0;
  }
}
