import { Container, FederatedPointerEvent, Sprite, Texture } from "pixi.js";
import { Door } from "./Door";
import {
  combination,
  combinationLength,
  generateCombination,
  generateCrazySpin,
} from "../../utilities/combination";
import { haveSameSign } from "../../utilities/helperFuncs";
import { Confetti } from "./Confetti";
import { waitFor } from "../../../engine/utils/waitFor";
import { openAnimationLength } from "../../utilities/consts";

export class MainScreen extends Container {
  public static assetBundles = ["safe-unlock"];
  private background: Sprite;
  private door: Door;
  private centerX: number;
  private centerY: number;
  private counter: number = 0;
  private turns: number = 0;
  private crazySpin: number[];
  private doorOffsetX: number = 20;
  private doorOffsetY: number = -20;

  constructor() {
    super();

    this.background = new Sprite({
      texture: Texture.from("bg.png"),
      scale: 0.35,
      interactive: true,
      anchor: 0.5,
    });

    this.centerX = this.background.width / 2;
    this.centerY = this.background.height / 2;
    this.background.position.set(this.centerX, this.centerY);
    this.addChild(this.background);
    this.background.on("pointertap", (e) => this.turnHandle(e));

    this.door = new Door();
    this.door.position.set(
      this.centerX + this.doorOffsetX,
      this.centerY + this.doorOffsetY,
    );
    this.addChild(this.door);
    this.crazySpin = generateCrazySpin();
    this.resetCombination();
  }

  private turnHandle(event: FederatedPointerEvent) {
    const onTheLeft = event.globalX < this.centerX;
    const turnAmount: number = onTheLeft ? -1 : 1;
    if (!this.isCorrectDirection(turnAmount)) {
      this.resetCombination();
      return;
    }
    this.door.turnHandle(turnAmount, 2).then(() => {
      this.turns += turnAmount;
      if (this.turns == combination[this.counter]) {
        this.turns = 0;
        this.counter++;

        if (this.counter >= combinationLength) {
          waitFor(0.25).then(() => this.victory());
        }
      }
    });
  }

  private async resetCombination() {
    console.clear();
    this.counter = 0;
    this.turns = 0;
    for (const turn of this.crazySpin) {
      await this.door.turnHandle(turn, 10);
    }
    generateCombination();
    this.crazySpin = generateCrazySpin();
  }

  private victory() {
    const confetti = new Confetti(150);
    confetti.position.set(this.door.position.x, this.door.position.y);
    this.addChild(confetti);

    this.door
      .open(openAnimationLength)
      .then(() => waitFor(5))
      .then(() => this.door.close(openAnimationLength))
      .then(() => {
        this.resetCombination();
        this.removeChild(confetti);
      });
  }

  private isCorrectDirection(turnAmount: number): boolean {
    return haveSameSign(turnAmount, combination[this.counter]);
  }

  public resize(width: number, height: number) {
    this.centerX = width / 2;
    this.centerY = height / 2;

    this.background.position.set(this.centerX, this.centerY);
    this.door.position.set(
      this.centerX + this.doorOffsetX,
      this.centerY + this.doorOffsetY,
    );
  }

  public async show(): Promise<void> {
    this.alpha = 1;
  }
}
