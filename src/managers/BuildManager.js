const TILE_SIZE = 32;

const BUILDINGS = {
  miner: {
    cost: { yellow: 10 },
    texture: "yellow"
  }
};

export class BuildManager {
  constructor(scene, map) {
    this.scene = scene;
    this.map = map;

    this.inventory = scene.inventory;

    this.buildMode = {
      active: false,
      type: null
    };

    this.occupied = {};
    this.buildings = this.scene.add.group();

    this.preview = null;

    this.setupInput();
  }


  setupInput() {
    // Move preview
    this.scene.input.on("pointermove", (pointer) => {
      if (!this.buildMode.active) return;

      const world = pointer.positionToCamera(this.scene.cameras.main);

      const x = Math.floor(world.x / TILE_SIZE);
      const y = Math.floor(world.y / TILE_SIZE);

      this.preview.setPosition(x * TILE_SIZE, y * TILE_SIZE);
    });

    // Place building
    this.scene.input.on("pointerdown", (pointer) => {
      if (pointer.x < 200 && this.scene.buildPanel?.visible) return;

      if (!this.buildMode.active) return;

      const world = pointer.positionToCamera(this.scene.cameras.main);

      const x = Math.floor(world.x / TILE_SIZE);
      const y = Math.floor(world.y / TILE_SIZE);

      const key = `${x},${y}`;

      if (this.occupied[key]) return;

      const building = BUILDINGS[this.buildMode.type];

      if (!this.hasResources(building.cost)) {
        this.stopBuildMode();
        return;
      }

      // Only allow miner on resource
      if (this.buildMode.type === "miner" && this.map.map[x][y] === "empty") {
        return;
      }

      this.placeBuilding(x, y, this.buildMode.type);

      this.spendResources(building.cost);

      this.occupied[key] = true;

      // Keep building if still enough resources
      if (!this.hasResources(building.cost)) {
        this.stopBuildMode();
      }
    });
  }

  startBuildMode(type) {
    const building = BUILDINGS[type];

    if (!this.hasResources(building.cost)) return;

    this.buildMode.active = true;
    this.buildMode.type = type;

    this.createPreview(type);
  }

  stopBuildMode() {
    this.buildMode.active = false;
    this.buildMode.type = null;

    if (this.preview) {
      this.preview.destroy();
      this.preview = null;
    }
  }

  createPreview(type) {
    if (this.preview) this.preview.destroy();

    this.preview = this.scene.add.sprite(0, 0, BUILDINGS[type].texture);
    this.preview.setAlpha(0.5);
    this.preview.setOrigin(0);
  }

  placeBuilding(x, y, type) {
    const sprite = this.scene.add.sprite(
      x * TILE_SIZE,
      y * TILE_SIZE,
      BUILDINGS[type].texture
    );

    sprite.setOrigin(0);
    sprite.type = type;

    this.buildings.add(sprite);
  }

  hasResources(cost) {
    for (let key in cost) {
      if ((this.inventory.data[key] || 0) < cost[key]) {
        return false;
      }
    }
    return true;
  }

  spendResources(cost) {
    for (let key in cost) {
      this.inventory.setResourceValue(key, this.inventory.data[key]-cost[key]);
    }
  }
} 