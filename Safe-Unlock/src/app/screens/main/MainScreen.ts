import { Container, FederatedPointerEvent, Sprite, Texture } from "pixi.js";
import { Door } from "./Door";
import { combination, crazySpin, generateCombination, generateCrazySpin } from "../../combination/combination";
import { haveSameSign } from "../../combination/helperFuncs";
import gsap from "gsap";
import { Confetti } from "./Confetti";

export class MainScreen extends Container{
  public static assetBundles = ['safe-unlock'];
  private background:Sprite;
  private door:Door;
  private bgCenterX:number;
  private bgCenterY:number;
  private counter:number = 0;
  private turns:number = 0;

  constructor() {
    super();

    this.background = new Sprite({
      texture: Texture.from("bg.png"),
      width:screen.width,
      height:screen.height,
      interactive:true
    })
    this.addChild(this.background);
    this.background.on('pointertap', e=>this.turnHandle(e))
    this.bgCenterX = this.background.width/2;
    this.bgCenterY = this.background.height/2;

    this.door = new Door();
    this.door.position.set(this.bgCenterX, this.bgCenterY);
    this.addChild(this.door);

    this.resetCombination();
  }

  private turnHandle(event:FederatedPointerEvent){
    let onTheLeft = event.globalX<this.bgCenterX;
    let turnAmount:number = onTheLeft?-1:1;
    if(!this.isCorrectDirection(turnAmount)){
      this.resetCombination();
      return;
    }
    this.door.turnHandle(turnAmount, 2);
    this.turns+=turnAmount;
    if(this.turns == combination[this.counter]){
      this.turns = 0;
      this.counter++;
      
      if(this.counter>=combination.length){
        this.victory();
      }
    }
  }

  private async resetCombination(){
    console.clear();
    this.counter = 0;
    this.turns = 0;
    for(let turn of crazySpin){
      await this.door.turnHandle(turn,10);
    }
    generateCombination();
    generateCrazySpin();
  }

  private async victory(){
    const confetti = new Confetti(100);
    confetti.position.set(this.bgCenterX, this.bgCenterY);
    this.addChild(confetti);

    this.door.open();
    await gsap.to('#app',{duration:5});
    this.door.close();
    this.resetCombination();
    this.removeChild(confetti);
  }

  private isCorrectDirection(turnAmount:number):boolean{
    return haveSameSign(turnAmount, combination[this.counter])
  }
  public async show():Promise<void>{
    this.alpha = 1;
  }
}