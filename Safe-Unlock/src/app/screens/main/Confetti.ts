import { Container, Sprite, Texture } from "pixi.js";
import { randf } from "../../combination/random";
import gsap from "gsap";
import { pointInCircle } from "../../combination/helperFuncs";

export class Confetti extends Container{
    private static particleDist:number = 300;
    private particleCount: number;
    private texture: Texture
    constructor(particleCount:number){
        super();
        this.texture = Texture.from('blink.png')
        this.particleCount = particleCount;
        this.instantiateParticles();

    }

    private instantiateParticles(){
        for(let i = 0; i<this.particleCount; i++){
            this.instantiateParticle()
        }
    }
    
    private instantiateParticle(){
            let particlePos = pointInCircle(20);
            const particle:Sprite = new Sprite({
                texture:this.texture,
                scale:0.1,
                x: particlePos.x,
                y: particlePos.y
            });
            const particleLife = randf({min:0.5,max:2.5});
            const goalX = particle.x + randf({min:-Confetti.particleDist,max:Confetti.particleDist});
            const goalY = particle.y + randf({min:-Confetti.particleDist, max:Confetti.particleDist});
            gsap.to(particle, {pixi:{
                x:goalX,
                y:goalY,
                alpha:0
            },
            duration:particleLife
        })
        this.addChild(particle);

    }
}