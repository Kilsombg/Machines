export class Preloader extends Phaser.Scene {
    constructor() {
        super('Preloader');
    }

    init() {
        // Initialize scene
    }

    preload() {
        // Load assets
        this.load.setPath('assets');
        this.load.spritesheet('dude', 'dude.png', { frameWidth: 32, frameHeight: 48 });
    }

    create() {
        // Create game objects
        this.scene.start('Game');
    }

}
