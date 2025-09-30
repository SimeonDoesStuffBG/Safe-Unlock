import { Sprite, Texture } from "pixi.js";

export class Handle extends Sprite{
  private turns:number;
  constructor(){
    super({
      texture: Texture.from("handle.png"),
      anchor: 0.5,
      scale:1.5,
      position:{x:-90, y:0}
    })
    this.turns = 0;
  }

  public get Turns(){
    return this.turns;
  }

  public set Turns(turns){
    this.turns = turns;
  }
}