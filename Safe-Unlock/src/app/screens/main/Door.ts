import { Texture, Sprite, Container } from "pixi.js";
import { Handle } from "./Handle";
import gsap from "gsap";

export class Door extends Container {
  private static closedTexture: string = "door.png";
  private static openedTexture: string = "doorOpen.png";
  private static openShadowTexture: string = "doorOpenShadow.png";

  private openDoorPositionX: number = 755;
  private doorSprite: Sprite;
  private openSprite: Sprite;
  private openShadowSprite: Sprite;
  private handle: Handle;

  constructor() {
    super({
      scale: 0.35,
    });

    this.doorSprite = new Sprite({
      texture: Texture.from(Door.closedTexture),
      anchor: 0.5,
    });
    this.addChild(this.doorSprite);

    this.openShadowSprite = new Sprite({
      texture: Texture.from(Door.openShadowTexture),
      anchor: {
        x: 0,
        y: 0.5,
      },
      position: {
        x: this.openDoorPositionX,
        y: 25,
      },
      alpha: 0,
    });
    this.addChild(this.openShadowSprite);

    this.openSprite = new Sprite({
      texture: Texture.from(Door.openedTexture),
      anchor: {
        x: 0,
        y: 0.5,
      },
      position: {
        x: this.openDoorPositionX,
        y: 0,
      },
      alpha: 0,
    });
    this.addChild(this.openSprite);

    this.handle = new Handle();
    this.addChild(this.handle);
  }

  public open(animationLength: number = 1) {
    const hideClosedDoor = gsap.to([this.doorSprite, this.handle], {
      pixi: {
        alpha: 0,
      },
      duration: animationLength,
    });

    const showOpenDoor = gsap.to([this.openSprite, this.openShadowSprite], {
      pixi: {
        alpha: 1,
      },
      duration: animationLength,
    });
    return Promise.all([hideClosedDoor, showOpenDoor]);
  }

  public close(animationLength: number = 1) {
    const showClosedDoor = gsap.to([this.doorSprite, this.handle], {
      pixi: {
        alpha: 1,
      },
      duration: animationLength,
    });

    const hideOpenDoor = gsap.to([this.openSprite, this.openShadowSprite], {
      pixi: {
        alpha: 0,
      },
      duration: animationLength,
    });
    return Promise.all([showClosedDoor, hideOpenDoor]);
  }

  public async turnHandle(turns: number = 1, turnSpeed: number = 1) {
    if (turnSpeed === 0) {
      console.error("Turn speed cannot be 0. Turn speed set to 1");
      turnSpeed = 1;
    }
    await this.handle.turn(turns, Math.abs(turns / turnSpeed));
  }
}
