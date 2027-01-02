import Link from "next/link";

/**
 * The four strokes of the "GK" logo, in the order in which a pen writes them.
 *
 * `shape` is what you see. `penPath` runs through the middle of it and is never
 * visible. The animation moves along it to uncover the shape.
 */
const penStrokes = [
  // Curve of the G.
  {
    shape:
      "M71.7 23.1C70.1 21.2 65.9 13.9 61.7 12.1C57.6 10.2 52.2 9.4 46.7 12.1C41.2 14.7 33.2 21.4 28.7 28.1C24.2 34.7 20.4 44.6 19.7 52.1C19.1 59.6 21.4 68.2 24.7 73.1C28.1 77.9 34.6 81.1 39.7 81.1C44.9 81.1 51.4 78.1 55.7 73.1C60.1 68.1 64.1 54.7 65.7 51.1L58.3 56.9C56.6 60.6 52.6 73.9 48.3 78.9C43.9 83.9 37.4 86.9 32.3 86.9C27.1 86.9 20.6 83.8 17.3 78.9C13.9 74.1 11.6 65.4 12.3 57.9C12.9 50.4 16.8 40.6 21.3 33.9C25.8 27.3 33.8 20.6 39.3 17.9C44.8 15.3 50.1 16.1 54.3 17.9C58.4 19.8 62.6 27.1 64.3 28.9Z",
    penPath:
      "M68 26C66.3 24.2 62.2 16.8 58 15C53.8 13.2 48.5 12.3 43 15C37.5 17.7 29.5 24.3 25 31C20.5 37.7 16.7 47.5 16 55C15.3 62.5 17.7 71.2 21 76C24.3 80.8 30.8 84 36 84C41.2 84 47.7 81 52 76C56.3 71 60.3 57.7 62 54",
    durationSeconds: 0.7,
    delaySeconds: 0.2,
  },
  // Horizontal line of the G, which is also the upper arm of the K.
  {
    shape:
      "M45.7 53.1C49.1 52.4 59.4 50.7 65.7 49.1C72.1 47.4 77.4 46.6 83.7 43.1C90.1 39.6 97.4 33.4 103.7 28.1C110.1 22.7 118.7 13.9 121.7 11.1L114.3 16.9C111.3 19.8 102.6 28.6 96.3 33.9C89.9 39.3 82.6 45.4 76.3 48.9C69.9 52.4 64.6 53.3 58.3 54.9C51.9 56.6 41.6 58.3 38.3 58.9Z",
    penPath:
      "M42 56C45.3 55.3 55.7 53.7 62 52C68.3 50.3 73.7 49.5 80 46C86.3 42.5 93.7 36.3 100 31C106.3 25.7 115 16.8 118 14",
    durationSeconds: 0.35,
    delaySeconds: 0.95,
  },
  // Vertical line of the K.
  {
    shape:
      "M97.7 10.1C96.6 15.9 93.4 33.2 90.7 45.1C88.1 56.9 83.2 75.1 81.7 81.1L74.3 86.9C75.8 80.9 80.6 62.8 83.3 50.9C85.9 39.1 89.1 21.8 90.3 15.9Z",
    penPath: "M94 13C92.8 18.8 89.7 36.2 87 48C84.3 59.8 79.5 78 78 84",
    durationSeconds: 0.25,
    delaySeconds: 1.35,
  },
  // Leg of the K.
  {
    shape:
      "M89.7 40.1C91.6 42.4 97.1 48.6 100.7 54.1C104.4 59.6 108.1 68.6 111.7 73.1C115.4 77.6 119.1 80.4 122.7 81.1C126.4 81.7 131.9 77.7 133.7 77.1L126.3 82.9C124.4 83.6 118.9 87.6 115.3 86.9C111.6 86.3 107.9 83.4 104.3 78.9C100.6 74.4 96.9 65.4 93.3 59.9C89.6 54.4 84.1 48.3 82.3 45.9Z",
    penPath:
      "M86 43C87.8 45.3 93.3 51.5 97 57C100.7 62.5 104.3 71.5 108 76C111.7 80.5 115.3 83.3 119 84C122.7 84.7 128.2 80.7 130 80",
    durationSeconds: 0.25,
    delaySeconds: 1.65,
  },
];

/**
 * The "GK" logo, which links to the home page.
 *
 * @param animated - Whether the logo writes itself when the page opens.
 * @returns The Logo component.
 */
export const Logo = ({ animated = false }: { animated?: boolean }) => (
  <Link
    href="/"
    className={`
      block w-fit transition-colors
      hover:text-accent
    `}
  >
    <span className="sr-only">Gleb Khaykin</span>
    <svg
      aria-hidden
      viewBox="9 6 127 86"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinejoin="round"
      className="h-7"
    >
      {penStrokes.map(
        ({ shape, penPath, durationSeconds, delaySeconds }, index) => (
          <g key={shape}>
            {/* A brush that moves along the path of the pen. The shape shows only
                where the brush has been, so the brush must be wider than the
                shape. The movement is draw-stroke in global.css. */}
            {animated && (
              <mask id={`logo-stroke-${index}`} maskUnits="userSpaceOnUse">
                <path
                  d={penPath}
                  pathLength={1}
                  fill="none"
                  stroke="white"
                  strokeWidth={16}
                  strokeLinecap="round"
                  strokeDasharray="1 2"
                  className="motion-reduce:!animate-none"
                  style={{
                    animation: `draw-stroke ${durationSeconds}s ease-in-out ${delaySeconds}s both`,
                  }}
                />
              </mask>
            )}
            <path
              d={shape}
              mask={animated ? `url(#logo-stroke-${index})` : undefined}
            />
          </g>
        ),
      )}
    </svg>
  </Link>
);
