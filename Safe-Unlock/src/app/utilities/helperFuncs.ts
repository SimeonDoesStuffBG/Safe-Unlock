import { randomFloat } from "../../engine/utils/random";
import { maxAngle } from "./consts";

export function haveSameSign(num1: number, num2: number): boolean {
  return Math.sign(num1) == Math.sign(num2);
}

export function pointInCircle(
  radius: number,
  centerX: number = 0,
  centerY: number = 0,
): { x: number; y: number } {
  const distance = randomFloat(0, radius);
  const angle = randomFloat(0, maxAngle);

  const x = centerX + distance * Math.cos(angle);
  const y = centerY + distance * Math.sin(angle);

  return { x, y };
}
