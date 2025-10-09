import { Texture, Sprite, Container } from "pixi.js";
import { Handle } from "./Handle";
import gsap from "gsap";
import { handleScale, shadowOffsetY } from "../../utilities/consts";
import { clamp } from "../../../engine/utils/maths";

export class Door extends Container {
  private static closedTexture: string = "door.png";
  private static openedTexture: string = "doorOpen.png";
  private static openShadowTexture: string = "doorOpenShadow.png";
  private static shrunkScale: number = -0.4;
  private static _scaleAnimationPart: number = 0.9;
  private static get scaleAnimationPart(): number {
    return clamp(Door._scaleAnimationPart, 0, 1);
  }
  private static get fadeAnimationPart(): number {
    return 1 - Door.scaleAnimationPart;
  }

  private openDoorPositionX: number = 755;
  private handlePositionX: number = -90;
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
        y: shadowOffsetY,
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
    this.handle.position.x = this.handlePositionX;
    this.addChild(this.handle);
  }

  public open(animationLength: number = 1) {
    const scaleLength = animationLength * Door.scaleAnimationPart;
    const fadeLength = animationLength * Door.fadeAnimationPart;
    const openPositionX =
      this.openDoorPositionX - (Door.shrunkScale * this.doorSprite.width) / 2;

    const hideClosedDoor = gsap
      .timeline()
      .to([this.doorSprite], {
        pixi: {
          scaleX: Door.shrunkScale,
          positionX: openPositionX,
        },
        duration: scaleLength,
      })
      .to([this.doorSprite, this.handle], {
        pixi: {
          alpha: 0,
        },
        duration: fadeLength,
      });

    const scaleHandle = gsap.to([this.handle], {
      pixi: {
        scaleX: Door.shrunkScale * handleScale,
        positionX: openPositionX,
      },
      duration: scaleLength,
    });

    const showOpenDoor = gsap
      .to([this.openSprite, this.openShadowSprite], {
        pixi: {
          alpha: 1,
        },
        duration: fadeLength,
      })
      .delay(scaleLength);
    return Promise.all([hideClosedDoor, showOpenDoor, scaleHandle]);
  }

  public close(animationLength: number = 1) {
    const scaleLength = animationLength * Door.scaleAnimationPart;
    const fadeLength = animationLength * Door.fadeAnimationPart;

    const showClosedDoor = gsap
      .timeline()
      .to([this.doorSprite, this.handle], {
        pixi: {
          alpha: 1,
        },
        duration: fadeLength,
      })
      .to([this.doorSprite], {
        pixi: {
          scaleX: 1,
          positionX: 0,
        },
        duration: scaleLength,
      });

    const scaleHandle = gsap
      .to([this.handle], {
        pixi: {
          scaleX: handleScale,
          positionX: this.handlePositionX,
        },
        duration: scaleLength,
      })
      .delay(fadeLength);

    const hideOpenDoor = gsap.to([this.openSprite, this.openShadowSprite], {
      pixi: {
        alpha: 0,
      },
      duration: fadeLength,
    });
    return Promise.all([showClosedDoor, hideOpenDoor, scaleHandle]);
  }

  public turnHandle(turns: number = 1, turnSpeed: number = 1) {
    if (turnSpeed === 0) {
      console.error("Turn speed cannot be 0. Turn speed set to 1");
      turnSpeed = 1;
    }
    return this.handle.turn(turns, Math.abs(turns / turnSpeed));
  }
}
