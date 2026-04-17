import { Player } from '../gameObjects/Player.js'
import { Map } from '../gameObjects/Map.js'

const TILE_SIZE = 32;
const MAP_WIDTH_TILES = 100;
const MAP_HEIGHT_TILES = 100;
const MAP_WIDTH = MAP_WIDTH_TILES * TILE_SIZE;
const MAP_HEIGHT = MAP_HEIGHT_TILES * TILE_SIZE;

export class Game extends Phaser.Scene {

    constructor() {
        super('Game');
    }

    preload() {
    }

    create() {
        this.player = new Player(this, MAP_WIDTH / 2, MAP_HEIGHT / 2);

        this.map = new Map(this);
        this.map.generateMap(MAP_WIDTH_TILES, MAP_HEIGHT_TILES, TILE_SIZE);

        this.cameras.main.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT, true, true, true, true);
        this.physics.world.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT, true, true, true, true);
        this.cameras.main.startFollow(this.player, true, 0.5, 0.5);
        this.player.setCollideWorldBounds(true);

        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update() {
        if (this.cursors.left.isDown) {
            this.player.moveLeft();
        }
        else if (this.cursors.right.isDown) {
            this.player.moveRight();
        }
        else {
            this.player.idleHor();
        }

        if (this.cursors.up.isDown) {
            this.player.moveUp();
        }
        else if (this.cursors.down.isDown) {
            this.player.moveDown();
        }
        else {
            this.player.idleVer();
        }
    }

}
