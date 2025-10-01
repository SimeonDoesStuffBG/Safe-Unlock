import { Texture, Sprite, Container } from "pixi.js";
import { Handle } from "./Handle";
import { turnStep } from "../../utilities/consts";
import gsap from "gsap";

export class Door extends Container{
  private static closedTexture:string = "door.png";
  private static openedTexture:string = "doorOpen.png";
  private doorSprite:Sprite;
  private openSprite:Sprite;
  private handle:Handle;
  constructor(){
    super({
      scale:0.35,
    });

    this.doorSprite = new Sprite({
      texture:Texture.from(Door.closedTexture),
      anchor:0.5
    })
    this.addChild(this.doorSprite);

    this.openSprite = new Sprite({
      texture:Texture.from(Door.openedTexture),
      anchor:{
        x:0,
        y:0.5
      },
      position:{
        x: 775,
        y: 0,
      },
      alpha:0
    })
    this.addChild(this.openSprite);
    
    this.handle = new Handle();
    this.addChild(this.handle);
  }

  public open(){
    this.doorSprite.alpha = 0;
    this.openSprite.alpha = 1;
    this.handle.alpha = 0;
  }

  public close(){
    this.doorSprite.alpha = 1
    this.openSprite.alpha = 0;
    this.handle.alpha = 1;
  }

  public async turnHandle(turns:number=1, turnSpeed:number=1){
    if(turnSpeed === 0){
      console.error("Turn speed cannot be 0. Turn speed set to 1");
      turnSpeed=1;
    }
    this.handle.Turns+=turns;
    const turnsDeg = this.handle.Turns * turnStep;
    await gsap.to(this.handle,{
      pixi:{rotation:turnsDeg},
      ease:"none",
      duration:Math.abs(turns/turnSpeed)})
  }
}