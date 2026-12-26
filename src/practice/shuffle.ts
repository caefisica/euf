import { seededRandom } from "./random.ts";

/**
 * The order in which to show `count` options. The papers print the official
 * answer first, so the printed order would give it away. One seed always gives
 * one order.
 */
export function shuffledOrder(count: number, seed: string): number[] {
  const random = seededRandom(seed);
  const order = Array.from({ length: count }, (_, index) => index);
  for (let last = count - 1; last > 0; last--) {
    const other = Math.floor(random() * (last + 1));
    [order[last], order[other]] = [order[other]!, order[last]!];
  }
  return order;
}
