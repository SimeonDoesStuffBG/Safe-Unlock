import { Sprite, Texture } from "pixi.js";

export class Handle extends Sprite{
  constructor(){
    super({
      texture: Texture.from("handle.png"),
      anchor: 0.5,
      scale:1.5,
      position:{x:-90, y:0}
    })
  }
}