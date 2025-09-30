import { Container, Sprite, Texture } from "pixi.js";
import { Door } from "./Door";
import { randi } from "../../combination/random";

export class MainScreen extends Container{
  public static assetBundles = ['safe-unlock'];
  public mainContainer: Container;
  private background:Sprite;
  private door:Door;
  constructor() {
    super();

    this.mainContainer = new Container();
    this.addChild(this.mainContainer);

    this.background = new Sprite({
      texture: Texture.from("bg.png"),
      width:screen.width,
      height:screen.height
    })
    this.addChild(this.background);

    this.door = new Door();
    this.door.position.set(this.background.width/2,this.background.height/2);
    this.addChild(this.door);
    this.door.turnHandle(randi({min:1,max:6}))
  }

  public async show():Promise<void>{
    this.alpha = 1;
  }
}