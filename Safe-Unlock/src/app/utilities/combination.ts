import { randi } from "./random";

enum direction {
    clockwise,
    counterclockwise
}
const combinationLength = 3;
let currentDir: direction;
interface combinationItem{
    value: number,
    direction:direction
}

function generateCombinationItem(direction = -1):combinationItem{
    if(direction == -1){
        direction = randi({});
    }

    const value = randi({min:1, max:9});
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

export let combination:number[] = [];
export function generateCombination():void{
    let combinationItems:combinationItem[] = []
    currentDir = randi({});
    for(let i = 0; i < combinationLength; i++){
        combinationItems[i] = generateCombinationItem(currentDir);
        console.log(`${combinationItems[i].value} ${dirStr(currentDir)}`)
        currentDir = (currentDir+1)%2;
    }
    
    combination = combinationItems.map(itemToNum);
}
export let crazySpin:number[] = [];
export function generateCrazySpin(){
    let crazySpinItems:combinationItem[] = [];
    const crazyLength = randi({min:4, max:8});
    for(let i = 0; i<crazyLength; i++){
        crazySpinItems[i] = generateCombinationItem();
    }
    crazySpin = crazySpinItems.map(itemToNum);
}