import { randf } from "./random";

export function isPositive(num:number):boolean{
    return num>=0;
} 

export function haveSameSign(num1:number,num2:number):boolean{
    return isPositive(num1)==isPositive(num2);
}

export function pointInCircle(radius:number,centerX:number=0,centerY:number=0):{x:number,y:number}{
    const distance = randf({max:radius});
    const angle = randf({max:2*Math.PI});//2*PI in radians is 360 degrees
    
    let x = centerX + distance * Math.cos(angle);
    let y = centerY + distance * Math.sin(angle);

    return {x,y};
}