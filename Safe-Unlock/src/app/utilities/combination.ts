import { randomInt } from "../../engine/utils/random";

enum direction {
    clockwise,
    counterclockwise
}
const minSpins = 1;
const maxSpins = 9;
let currentDir: direction;
interface combinationItem{
    value: number,
    direction:direction
}

function randomDirection(){
    return randomInt(0,direction.counterclockwise);
}

function generateCombinationItem(minTurns:number=minSpins,maxTurns:number=maxSpins,direction = -1):combinationItem{
    if(direction == -1){
        direction = randomDirection();
    }

    const value = randomInt(minTurns, maxTurns);
    return {value, direction} as combinationItem
}

function itemToNum(item:combinationItem):number{
        switch(item.direction){
            case direction.clockwise:
                return item.value;
            case direction.counterclockwise:
                return -item.value;
        }
    }

function dirStr(dir:direction):string{
    switch(dir){
        case direction.clockwise:
            return "clockwise";
        case direction.counterclockwise:
            return "counterclockwise"
    }
}

export const combinationLength = 3;
export let combination:number[] = [];
export function generateCombination():void{
    let combinationItems:combinationItem[] = []
    currentDir = randomDirection();
    for(let i = 0; i < combinationLength; i++){
        combinationItems[i] = generateCombinationItem(minSpins, maxSpins, currentDir);
        console.log(`${combinationItems[i].value} ${dirStr(currentDir)}`)
        currentDir = (currentDir+1)%2;
    }
    
    combination = combinationItems.map(itemToNum);
}

export function generateCrazySpin():number[]{
    let crazySpinItems:combinationItem[] = [];
    const crazyLength = randomInt(4, 8);
    for(let i = 0; i<crazyLength; i++){
        crazySpinItems[i] = generateCombinationItem(9,15);
    }
    return crazySpinItems.map(itemToNum);
}