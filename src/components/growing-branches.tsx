"use client";

import { useEffect, useRef } from "react";

/*
 * Four branches grow into the screen, one from each edge. The growing ends of a
 * branch are its tips. In each step, every tip draws a short line. Then it stops,
 * goes on in a slightly different direction, or splits into two.
 */

/** Time between two steps. */
const STEP_INTERVAL_MS = 25;
/** Chance that a tip skips a step, so that the tips do not grow all at once. */
const REST_PROBABILITY = 0.5;
/** Longest line that a tip draws in one step. */
const MAX_LINE_LENGTH_PX = 6;
/** Largest turn that a tip makes between two lines. */
const MAX_TURN_RADIANS = Math.PI / 12;

/**
 * Chance that a tip goes on to the left. It is the same for the right. If both
 * happen, the tip splits, and if none does, it stops.
 */
const TURN_PROBABILITY = 0.5;
/** The same chance for the first lines, so that a branch is dense at the edge. */
const EARLY_TURN_PROBABILITY = 0.8;
/** How many lines of a branch count as the first ones. */
const EARLY_LINE_COUNT = 30;
/** A branch with fewer lines must go on. Otherwise some would stay tiny. */
const MIN_LINE_COUNT = 400;
/** A branch with this many lines stops. Otherwise some would fill the page. */
const MAX_LINE_COUNT = 2500;
/** How far outside the screen a tip stops. */
const OFFSCREEN_MARGIN_PX = 100;
/** A half-transparent brown that is visible on the light and the dark page. */
const LINE_COLOR = "rgb(140 123 102 / 0.17)";

const RIGHT = 0;
const DOWN = Math.PI / 2;
const LEFT = Math.PI;
const UP = -Math.PI / 2;

interface Branch {
  lineCount: number;
  tipCount: number;
}

interface Tip {
  x: number;
  y: number;
  angle: number;
  branch: Branch;
}

interface ScreenSize {
  width: number;
  height: number;
}

/**
 * Pick a random number in a range.
 *
 * @param min - The smallest possible number.
 * @param max - The largest possible number.
 * @returns The number.
 */
const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min);

/**
 * Start a new branch.
 *
 * @param x - The place of its first tip, from the left.
 * @param y - The place of its first tip, from the top.
 * @param angle - The direction in which it grows.
 * @returns The first tip.
 */
const startBranch = (x: number, y: number, angle: number): Tip => ({
  x,
  y,
  angle,
  branch: { lineCount: 0, tipCount: 1 },
});

/**
 * Start one branch just outside each edge of the screen.
 *
 * The top and the bottom branch start near opposite corners. This keeps them away
 * from the bio and the copyright line, which are in the middle.
 *
 * @param screen - The size of the screen.
 * @returns The first tip of each branch.
 */
const startBranches = ({ width, height }: ScreenSize) => {
  const topDistanceFromCorner = randomBetween(0.04, 0.15) * width;
  const bottomDistanceFromCorner = randomBetween(0.08, 0.25) * width;
  const isTopOnLeft = Math.random() < 0.5;
  const topX = isTopOnLeft
    ? topDistanceFromCorner
    : width - topDistanceFromCorner;
  const bottomX = isTopOnLeft
    ? width - bottomDistanceFromCorner
    : bottomDistanceFromCorner;
  const leftY = randomBetween(0.2, 0.8) * height;
  const rightY = randomBetween(0.2, 0.8) * height;

  return [
    startBranch(topX, -5, DOWN),
    startBranch(bottomX, height + 5, UP),
    startBranch(-5, leftY, RIGHT),
    startBranch(width + 5, rightY, LEFT),
  ];
};

/**
 * Draw the next line of a tip, and decide how it goes on.
 *
 * @param tip - The tip that grows.
 * @param screen - The size of the screen.
 * @param context - The canvas to draw on.
 * @returns The tips that grow next: none, one, or two when it splits.
 */
const growTip = (
  { x, y, angle, branch }: Tip,
  { width, height }: ScreenSize,
  context: CanvasRenderingContext2D,
): Tip[] => {
  if (branch.lineCount >= MAX_LINE_COUNT) return [];

  const lineLength = randomBetween(0, MAX_LINE_LENGTH_PX);
  const endX = x + Math.cos(angle) * lineLength;
  const endY = y + Math.sin(angle) * lineLength;
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(endX, endY);
  context.stroke();
  branch.lineCount += 1;

  const isOffscreen =
    endX < -OFFSCREEN_MARGIN_PX ||
    endX > width + OFFSCREEN_MARGIN_PX ||
    endY < -OFFSCREEN_MARGIN_PX ||
    endY > height + OFFSCREEN_MARGIN_PX;
  if (isOffscreen) {
    branch.tipCount -= 1;
    return [];
  }

  const turnProbability =
    branch.lineCount <= EARLY_LINE_COUNT
      ? EARLY_TURN_PROBABILITY
      : TURN_PROBABILITY;
  const turns = [-1, 1].filter(() => Math.random() < turnProbability);

  const wouldEndBranch = turns.length === 0 && branch.tipCount === 1;
  if (wouldEndBranch && branch.lineCount < MIN_LINE_COUNT) {
    turns.push(Math.random() < 0.5 ? -1 : 1);
  }
  branch.tipCount += turns.length - 1;

  return turns.map((turn) => ({
    x: endX,
    y: endY,
    angle: angle + turn * randomBetween(0, MAX_TURN_RADIANS),
    branch,
  }));
};

/**
 * Decorative branches that grow from the edges of the screen, behind the page.
 *
 * They look different on every visit, and fade out toward the middle, so the text
 * stays easy to read. Small screens do not show them, because there is no empty
 * space beside the text. People who turn off animations see them fully grown. The
 * idea comes from https://antfu.me.
 *
 * @returns The GrowingBranches component.
 */
export const GrowingBranches = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const screen = { width: window.innerWidth, height: window.innerHeight };
    // More pixels on sharp screens, or the lines would be blurred.
    canvas.width = screen.width * window.devicePixelRatio;
    canvas.height = screen.height * window.devicePixelRatio;
    canvas.style.width = `${screen.width}px`;
    canvas.style.height = `${screen.height}px`;
    context.scale(window.devicePixelRatio, window.devicePixelRatio);
    context.strokeStyle = LINE_COLOR;

    let tips = startBranches(screen);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      while (tips.length > 0) {
        tips = tips.flatMap((tip) => growTip(tip, screen, context));
      }
      return;
    }

    let lastStepAt = performance.now();
    let nextFrame = requestAnimationFrame(function animate(now) {
      if (now - lastStepAt >= STEP_INTERVAL_MS) {
        lastStepAt = now;
        tips = tips.flatMap((tip) =>
          Math.random() < REST_PROBABILITY
            ? [tip]
            : growTip(tip, screen, context),
        );
      }
      if (tips.length > 0) nextFrame = requestAnimationFrame(animate);
    });
    return () => cancelAnimationFrame(nextFrame);
  }, []);

  return (
    <div
      aria-hidden
      className={`
        pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden
        [mask-image:radial-gradient(ellipse,transparent_45%,black_85%)]
        lg:block
        print:hidden
      `}
    >
      <canvas ref={canvasRef} />
    </div>
  );
};
