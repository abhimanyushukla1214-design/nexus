class SnakeRuntime extends GameRuntime {
  constructor(config) {
    super(config);
    this.snake = [{x: 10, y: 10}];
    this.food = {x: 5, y: 5};
    this.direction = {x: 1, y: 0};
    this.moveTimer = 0;
    this.moveInterval = 0.2;
    this.score = 0;
    this.cellSize = 20;
    this.entities.player = {type: 'snake', pos: this.snake};
    this.entities.collectibles.push({type: 'food', pos: this.food});
  }

  update(time) {
    const dt = Math.min((time - this.lastTime) / 1000, 0.08);
    this.lastTime = time;

    this.particles.update(dt);
    if (this.state === 'PLAYING') {
      // Input handling
      if (this.input.isDown('ArrowUp') || this.input.isDown('w')) if (this.direction.y !== 1) this.direction = {x: 0, y: -1};
      if (this.input.isDown('ArrowDown') || this.input.isDown('s')) if (this.direction.y !== -1) this.direction = {x: 0, y: 1};
      if (this.input.isDown('ArrowLeft') || this.input.isDown('a')) if (this.direction.x !== 1) this.direction = {x: -1, y: 0};
      if (this.input.isDown('ArrowRight') || this.input.isDown('d')) if (this.direction.x !== -1) this.direction = {x: 1, y: 0};

      this.moveTimer += dt;
      if (this.moveTimer >= this.moveInterval) {
        this.moveTimer = 0;
        this.updateSnake();
      }
    }
  }

  updateSnake() {
    const head = { x: this.snake[0].x + this.direction.x, y: this.snake[0].y + this.direction.y };
    
    // Boundary collision
    if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
      this.state = 'END';
      return;
    }
    
    // Self collision
    for (let part of this.snake) {
      if (part.x === head.x && part.y === head.y) {
        this.state = 'END';
        return;
      }
    }

    this.snake.unshift(head);
    if (head.x === this.food.x && head.y === this.food.y) {
      this.score += 100;
      this.food = { x: Math.floor(Math.random() * 20), y: Math.floor(Math.random() * 20) };
    } else {
      this.snake.pop();
    }
    this.entities.player.pos = this.snake;
    this.entities.collectibles[0].pos = this.food;
  }

  render(ctx) {
    super.render(ctx);
    
    // Draw snake and food using gridToScreen
    ctx.fillStyle = this.config.visuals.palette.player;
    for (let part of this.snake) {
      const pos = this.gridToScreen(part.x, part.y, this.cellSize);
      ctx.fillRect(pos.x, pos.y, this.cellSize - 2, this.cellSize - 2);
    }
    
    ctx.fillStyle = this.config.visuals.palette.enemy;
    const foodPos = this.gridToScreen(this.food.x, this.food.y, this.cellSize);
    ctx.fillRect(foodPos.x, foodPos.y, this.cellSize - 2, this.cellSize - 2);

    if (this.debug) {
        ctx.fillStyle = 'white';
        ctx.fillText(`Score: ${this.score}`, 10, 20);
        ctx.fillText(`State: ${this.state}`, 10, 40);
    }
  }
}
