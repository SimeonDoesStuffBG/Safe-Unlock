import { Texture, Sprite, Container } from "pixi.js";
import { Handle } from "./Handle";
import { turnStep } from "../../combination/consts";
import gsap from "gsap";
import PixiPlugin from "gsap/PixiPlugin";

export class Door extends Container{
  private static closedTexture:string = "door.png";
  private static openedTexture:string = "doorOpen.png";
  private doorSprite:Sprite;
  private handle:Handle;
  constructor(){
    super({
      scale:0.2
    });

    this.doorSprite = new Sprite({
      texture:Texture.from(Door.closedTexture),
      anchor:0.5
    })
    this.addChild(this.doorSprite);
    this.handle = new Handle();
    this.addChild(this.handle);
    gsap.registerPlugin(PixiPlugin)
    PixiPlugin.registerPIXI({Container,Sprite})
  }

  public open(){
    this.doorSprite.texture = Texture.from(Door.openedTexture);
    this.handle.alpha = 0;
    this.doorSprite.position.x = 950;
  }

  public close(){
    this.doorSprite.texture = Texture.from(Door.closedTexture);
    this.doorSprite.position.x =0;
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