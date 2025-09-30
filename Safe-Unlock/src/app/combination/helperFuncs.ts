export function isPositive(num:number):boolean{
    return num>=0;
} 

export function haveSameSign(num1:number,num2:number):boolean{
    return isPositive(num1)==isPositive(num2);
}