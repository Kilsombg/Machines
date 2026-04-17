export class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'dude');
        this.x = x;
        this.y = y;

        this.moveSpeed = 400;
        this.setDepth(100);

        scene.add.existing(this);
        scene.physics.add.existing(this);
    }

    moveLeft() {
        this.setVelocityX(-this.moveSpeed);
    }

    moveRight() {
        this.setVelocityX(this.moveSpeed);
    }

    moveUp() {
        this.setVelocityY(-this.moveSpeed);
    }

    moveDown() {
        this.setVelocityY(this.moveSpeed);
    }

    idleHor() {
        this.setVelocityX(0);
    }

    idleVer() {
        this.setVelocityY(0);
    }
}