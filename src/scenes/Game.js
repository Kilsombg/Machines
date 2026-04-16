import { Player } from '../gameObjects/Player.js'

export class Game extends Phaser.Scene {

    constructor() {
        super('Game');
    }

    preload() {
    }

    create() {
        this.player = new Player(this, 100, 500);

        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update() {
        if(this.cursors.left.isDown) {
            this.player.moveLeft();
        }
        else if(this.cursors.right.isDown) {
            this.player.moveRight();
        }
        else {
            this.player.idleHor();
        }

        if(this.cursors.up.isDown) {
            this.player.moveUp();
        }
        else if(this.cursors.down.isDown) {
            this.player.moveDown();
        }
        else {
            this.player.idleVer();
        }
    }

}
