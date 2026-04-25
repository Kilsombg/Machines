import { Player } from '../gameObjects/Player.js'
import { Map } from '../gameObjects/Map.js'
import { BuildManager } from '../managers/BuildManager.js';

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

        this.inventoryTexts = {};
        this.inventory = {
            data: {
                yellow: 50,
                blue: 30
            },

            labels: {},

            setResourceValue(key, value) {
                this.data[key] = value;

                if (this.labels[key]) {
                    this.labels[key].setText(`${key}: ${value}`);
                }
            }
        };


        this.buildManager = new BuildManager(this, this.map);
        this.createBuildPanel();

        this.createResourcePanel();

        this.registerInputKeys();
    }

    registerInputKeys() {
        // movement input
        this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        this.keyUP = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
        this.keyDOWN = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);
        this.keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
        this.keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);

        // open building panel
        this.keyB = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.B);

        // stop current builds
        this.keyESC = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);
    }

    update() {
        if (this.keyLEFT.isDown || this.keyA.isDown) {
            this.player.moveLeft();
        }
        else if (this.keyRIGHT.isDown || this.keyD.isDown) {
            this.player.moveRight();
        }
        else {
            this.player.idleHor();
        }

        if (this.keyUP.isDown || this.keyW.isDown) {
            this.player.moveUp();
        }
        else if (this.keyDOWN.isDown || this.keyS.isDown) {
            this.player.moveDown();
        }
        else {
            this.player.idleVer();
        }

        if (Phaser.Input.Keyboard.JustDown(this.keyB)) {
            this.buildPanel.visible = !this.buildPanel.visible;
            this.keyBLock = true;
        }

        if (this.keyESC.isDown) {
            this.buildManager.stopBuildMode();
        }
    }

    createBuildPanel() {
        const panel = this.add.container(0, 0);
        panel.setScrollFactor(0);

        const bg = this.add.graphics();
        bg.fillStyle(0x222222, 0.9);
        bg.fillRect(0, 0, 200, this.scale.height);

        panel.add(bg);

        const buttons = ["miner", "storage"];

        buttons.forEach((type, index) => {
            const btn = this.add.text(20, 20 + index * 50, type, {
                fontSize: "18px",
                backgroundColor: "#555",
                padding: { x: 10, y: 5 }
            });

            btn.setInteractive({ useHandCursor: true });
            btn.setScrollFactor(0);

            btn.on("pointerdown", () => {
                this.buildManager.startBuildMode(type);
            });

            panel.add(btn);
        });

        this.buildPanel = panel;
        this.buildPanel.visible = false;
    }

    createResourcePanel() {
        const panel = this.add.container(0, 0);
        panel.setScrollFactor(0);

        const bg = this.add.graphics();
        bg.fillStyle(0x222222, 0.9);
        bg.fillRect(this.scale.width - 100, 0, 100, this.scale.height);

        panel.add(bg);

        // toggle resource panel
        this.toggleResourcePanelBtn = this.add.text(this.scale.width - 50, 20, '=', {
            fontSize: "40px"
        })
            .setOrigin(0.5)
            .setScrollFactor(0);

        for (const [index, [key, value]] of Object.entries(Object.entries(this.inventory.data))) {
            const resource = this.add.text(this.scale.width - 90, 60 + index * 23, `${key}: ${value}`, {
                fontSize: "14px"
            })
                .setOrigin(0)
                .setScrollFactor(0);

            this.inventory.labels[key] = resource;
            panel.add(this.inventory.labels[key]);
        }
    }
}
