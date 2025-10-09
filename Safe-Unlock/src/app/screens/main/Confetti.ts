import { Container, Sprite, Texture } from "pixi.js";
import gsap from "gsap";
import { pointInCircle } from "../../utilities/helperFuncs";
import { randomFloat } from "../../../engine/utils/random";

export class Confetti extends Container {
  private static particleDist: number = 300;
  private static minParticleLife: number = 0.5;
  private static maxParticleLife: number = 2.5;
  private static spawnerRadius: number = 20;

  private particleCount: number;
  private texture: Texture;
  constructor(particleCount: number) {
    super();
    this.texture = Texture.from("blink.png");
    this.particleCount = particleCount;
    this.instantiateParticles();
  }

  private instantiateParticles() {
    for (let i = 0; i < this.particleCount; i++) {
      this.instantiateParticle();
    }
  }

  private instantiateParticle() {
    const particlePos = pointInCircle(Confetti.spawnerRadius);
    const particle: Sprite = new Sprite({
      texture: this.texture,
      scale: 0.1,
      x: particlePos.x,
      y: particlePos.y,
    });
    const particleLife = randomFloat(
      Confetti.minParticleLife,
      Confetti.maxParticleLife,
    );
    const goalX =
      particle.x + randomFloat(-Confetti.particleDist, Confetti.particleDist);
    const goalY =
      particle.y + randomFloat(-Confetti.particleDist, Confetti.particleDist);

    gsap.to(particle, {
      pixi: {
        x: goalX,
        y: goalY,
        alpha: 0,
      },
      duration: particleLife,
    });
    this.addChild(particle);
  }
}
