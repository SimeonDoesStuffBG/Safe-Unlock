export function randi({min=0, max=1}:{min?:number, max?:number}):number{
//generates a random integer between min and max
    if(min > max){
        let helper = min;
        max = min;
        min = helper;
    }

    let diff = max - min + 1
    let number = Math.random();

    return Math.floor(number * diff + min)
}

export function randf({min=0,max=1}:{min?:number,max?:number}):number{
    //generates a random float between min and max 
    if(min > max){
        let helper = min;
        max = min;
        min = helper;
    }

    let diff = max - min + 1
    let number = Math.random();

    return number * diff + min;
}