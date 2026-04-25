export class Map {
  constructor(scene) {
    this.scene = scene;
    this.tiles = this.scene.add.group();
  }

  generateMap(width, height, tileSize) {
    this.map = [];
    for (let x = 0; x < width; x++) {
      this.map[x] = [];
      for (let y = 0; y < height; y++) {
        this.map[x][y] = "empty";
      }
    }

    const pds = new PoissonDiskSampling({
      shape: [width, height],
      minDistance: 15,
      maxDistance: 20,
      tries: 15
    });

    const points = pds.fill();

    points.forEach(point => {
      const [cx, cy] = point;

      const type = Phaser.Utils.Array.GetRandom([
        "yellow",
        "blue"
      ]);

      const radius = Phaser.Math.Between(2, 5);

      for (let x = Math.floor(cx - radius); x <= cx + radius; x++) {
        for (let y = Math.floor(cy - radius); y <= cy + radius; y++) {

          if (x < 0 || y < 0 || x >= width || y >= height) continue;

          const dx = x - cx;
          const dy = y - cy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const noise = Phaser.Math.FloatBetween(-2, 2);

          var tile;
          if (dist < radius + noise) {
            tile = new Tile(this.scene, x * tileSize, y * tileSize, type);
            this.map[x][y] = type;
          }

          if (tile != null) {
            this.tiles.add(tile);
          }
        }
      }
    });
  }
}

class Tile extends Phaser.GameObjects.Sprite {
  constructor(scene, x, y, key) {
    super(scene, x, y, key);
    this.scene = scene;
    this.scene.add.existing(this);
    this.setOrigin(0);
  }
}