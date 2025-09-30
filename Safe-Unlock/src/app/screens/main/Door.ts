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
  }

  public turnHandle(turns:number=1){
    console.log(turns);
    const turnsDeg = turns * turnStep;
    gsap.to(this.handle,{
      pixi:{rotation:turnsDeg},
      duration:turns})
  }
}