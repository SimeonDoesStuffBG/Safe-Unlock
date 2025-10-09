import { Container, Sprite, Texture } from "pixi.js";
import { turnStep } from "../../utilities/consts";
import gsap from "gsap";

export class Handle extends Container {
  private turns: number;
  private handleSprite: Sprite;
  private shadowSprite: Sprite;
  constructor() {
    super({
      scale: 1.5,
      position: { x: -90, y: 0 },
    });

    this.shadowSprite = new Sprite({
      texture: Texture.from("handleShadow.png"),
      anchor: 0.5,
      position: {
        x: 0,
        y: 25,
      },
    });

    this.addChild(this.shadowSprite);

    this.handleSprite = new Sprite({
      texture: Texture.from("handle.png"),
      anchor: 0.5,
    });
    this.addChild(this.handleSprite);

    this.turns = 0;
  }

  public async turn(turns: number, duration: number) {
    this.turns += turns;
    const turnsDeg = this.turns * turnStep;
    await gsap.to([this.handleSprite, this.shadowSprite], {
      pixi: { rotation: turnsDeg },
      ease: "none",
      duration: duration,
    });
  }
}
