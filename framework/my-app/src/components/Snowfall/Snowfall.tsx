import { useMemo } from "react";

const FLAKE_COUNT = 54;

type Flake = {
  fontSize: string;
  animationDuration: string;
  animationDelay: string;
};

function getRandomFloat(min: number, max: number): string {
  return (Math.random() * (max - min) + min).toFixed(1);
}

function getRandomInteger(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

type SnowfallProps = {
  active: boolean;
};

export function Snowfall({ active }: SnowfallProps) {
  const flakes = useMemo<Flake[]>(
    () =>
      Array.from({ length: FLAKE_COUNT }, () => ({
        fontSize: `${getRandomFloat(0.7, 1.5)}em`,
        animationDuration: `${getRandomInteger(20, 30)}s`,
        animationDelay: `${getRandomInteger(-1, FLAKE_COUNT / 2)}s`,
      })),
    [],
  );

  return (
    <div className={active ? "snow" : "snow snow--none"} aria-hidden="true">
      {flakes.map((flake, index) => (
        <div
          key={index}
          className="snow__flake"
          style={{
            fontSize: flake.fontSize,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
          }}
        >
          *
        </div>
      ))}
    </div>
  );
}
